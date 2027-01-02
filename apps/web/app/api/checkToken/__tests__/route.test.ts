/** @jest-environment node */

import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { POST } from "../route";

jest.mock("next-auth/jwt", () => ({
  getToken: jest.fn(async () => ({ email: "nextauth@example.com" })),
}));

const secret = "test-access-secret";
const claims = { userId: 7, email: "owner@example.com" };

beforeEach(() => {
  jest.replaceProperty(process, "env", {
    ...process.env,
    JWT_SECRET: secret,
    AUTH_SECRET: "test-nextauth-secret",
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

function request() {
  return new NextRequest("http://localhost/api/checkToken", { method: "POST" });
}

it.each(["cookie", "bearer"])("accepts a valid %s access token", async (source) => {
  const req = request();
  const token = jwt.sign(claims, secret, { expiresIn: "5m" });
  if (source === "cookie") req.cookies.set("accessToken", token);
  else req.headers.set("authorization", `Bearer ${token}`);

  const res = await POST(req);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ message: claims.email });
});

it.each([
  undefined,
  "invalid",
  jwt.sign(claims, "wrong-key"),
  jwt.sign(claims, secret, { expiresIn: -1 }),
  jwt.sign({ userId: 7 }, secret),
])("rejects unusable credentials without consulting NextAuth (case %#)", async (token) => {
  const req = request();
  if (token) req.cookies.set("accessToken", token);
  expect((await POST(req)).status).toBe(401);
  expect(getToken).not.toHaveBeenCalled();
});
