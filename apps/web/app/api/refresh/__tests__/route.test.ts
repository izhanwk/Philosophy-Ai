/** @jest-environment node */

import { createHash } from "node:crypto";
import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import { Prisma } from "@/lib/prisma";
import { POST as logout } from "../../logout/route";
import { POST as refresh } from "../route";

jest.mock("@philosophy/database", () => ({
  Prisma: { revokedToken: { upsert: jest.fn(), createMany: jest.fn() } },
}));

const consume = jest.mocked(Prisma.revokedToken.createMany);
const claims = { userId: 7, email: "user@example.com" };
const token = jwt.sign(claims, "refresh-secret", { expiresIn: "45d" });

function request(route: string, cookie = token) {
  return new NextRequest(`http://localhost/api/${route}`, {
    method: "POST",
    headers: { cookie: `refreshToken=${cookie}` },
  });
}

describe("POST /api/refresh", () => {
  beforeEach(() => {
    process.env.REFRESH_JWT_SECRET = "refresh-secret";
    process.env.JWT_SECRET = "access-secret";
  });

  it("records the original hash and expiry and issues a fresh pair", async () => {
    consume.mockResolvedValueOnce({ count: 1 });
    const res = await refresh(request("refresh"));
    const original = jwt.decode(token) as jwt.JwtPayload;
    expect(consume).toHaveBeenCalledWith({
      data: [
        {
          tokenHash: createHash("sha256").update(token).digest("hex"),
          expiresAt: new Date(original.exp! * 1000),
        },
      ],
      skipDuplicates: true,
    });
    expect(res.status).toBe(200);
    const access = (await res.json()).token;
    expect(res.cookies.get("accessToken")?.value).toBe(access);
    expect(jwt.verify(access, "access-secret")).toMatchObject(claims);
    const next = res.cookies.get("refreshToken")!.value;
    expect(next).not.toBe(token);
    expect(jwt.verify(next, "refresh-secret")).toMatchObject({
      ...claims,
      jti: expect.any(String),
    });
  });

  it("rejects reuse without overwriting a concurrent refresh's cookies", async () => {
    consume.mockResolvedValueOnce({ count: 1 }).mockResolvedValueOnce({ count: 0 });
    const [first, second] = await Promise.all([
      refresh(request("refresh")),
      refresh(request("refresh")),
    ]);
    expect(first.status).toBe(200);
    expect(second.status).toBe(401);
    expect(second.cookies.getAll()).toHaveLength(0);
    expect(await second.json()).not.toHaveProperty("token");
  });

  it("rejects a token whose hash was saved by logout", async () => {
    await logout(request("logout"));
    const { create } = jest.mocked(Prisma.revokedToken.upsert).mock.calls[0][0];
    consume.mockResolvedValueOnce({ count: 0 });
    const res = await refresh(request("refresh"));
    expect(consume).toHaveBeenCalledWith({ data: [create], skipDuplicates: true });
    expect(res.status).toBe(401);
  });

  it("does not issue tokens if the revocation write fails", async () => {
    consume.mockRejectedValueOnce(new Error("Database unavailable"));
    const res = await refresh(request("refresh"));
    expect(res.status).toBe(503);
    expect(res.cookies.getAll()).toHaveLength(0);
    expect(await res.json()).not.toHaveProperty("token");
  });

  it.each([
    { reason: "invalid signature", cookie: jwt.sign(claims, "wrong"), status: 403 },
    { reason: "missing expiry", cookie: jwt.sign(claims, "refresh-secret"), status: 401 },
  ])("rejects a token with $reason before writing", async ({ cookie, status }) => {
    const res = await refresh(request("refresh", cookie));
    expect(res.status).toBe(status);
    expect(consume).not.toHaveBeenCalled();
  });
});
