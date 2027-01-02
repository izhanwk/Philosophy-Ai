/** @jest-environment node */

import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import { POST as history } from "@/app/api/chat/history/route";
import { GET as billing } from "@/app/api/billing/status/route";
import { getCurrentUserForPage } from "@/lib/currentUser";
import { proxy } from "@/proxy";

const findUser = jest.fn();
const findChat = jest.fn();
const countMessages = jest.fn();
const session = jest.fn();
const pageCookies = jest.fn();

jest.mock("next/headers", () => ({ cookies: () => pageCookies() }));

jest.mock("@/auth", () => ({ auth: () => session() }));
jest.mock("@/lib/prisma", () => ({
  Prisma: {
    users: { findUnique: (query: unknown) => findUser(query) },
    chats: { findFirst: (query: unknown) => findChat(query) },
    chatmessages: { count: (query: unknown) => countMessages(query) },
  },
}));

const secret = "local-test-secret";
function request(token?: string) {
  const req = new NextRequest("http://localhost/api/chat/history", {
    method: "POST",
    headers: { "x-user-id": "99", "x-user-email": "other@example.com" },
    body: JSON.stringify({ philosopherId: 3, userId: 99 }),
  });
  if (token) req.cookies.set("accessToken", token);
  return req;
}

beforeEach(() => {
  process.env.JWT_SECRET = secret;
  session.mockReset().mockResolvedValue(null);
  findUser.mockResolvedValue({ idusers: 7 });
  findChat.mockResolvedValue(null);
  countMessages.mockResolvedValue(0);
});

it.each([undefined, "invalid", jwt.sign({ userId: 99 }, "wrong-key")])(
  "rejects spoofed identity without a valid session or token (case %#)",
  async (token) => {
    expect((await history(request(token))).status).toBe(401);
    expect((await billing(request(token))).status).toBe(401);
    expect(findUser).not.toHaveBeenCalled();
    expect(findChat).not.toHaveBeenCalled();
    expect(countMessages).not.toHaveBeenCalled();
  },
);

it("scopes chat history to the verified access token even without Proxy", async () => {
  const res = await history(request(jwt.sign({ userId: 7 }, secret)));
  expect(res.status).toBe(200);
  expect(findUser).toHaveBeenCalledTimes(1);
  expect(findUser).toHaveBeenCalledWith(expect.objectContaining({
    where: { idusers: 7 },
  }));
  expect(findChat).toHaveBeenCalledWith({
    where: { user_id: 7, philosopher_id: 3 },
  });
});

it("rejects a NextAuth session alone for API requests", async () => {
  session.mockResolvedValue({ user: { email: "owner@example.com" } });
  expect((await billing(request())).status).toBe(401);
  expect(findUser).not.toHaveBeenCalled();
});

it("scopes billing to the access token even with a NextAuth session", async () => {
  session.mockResolvedValue({ user: { email: "owner@example.com" } });
  const res = await billing(request(jwt.sign({ userId: 7 }, secret)));
  expect(res.status).toBe(200);
  expect(session).not.toHaveBeenCalled();
  expect(findUser).toHaveBeenCalledWith(expect.objectContaining({
    where: { idusers: 7 },
  }));
  expect(countMessages).toHaveBeenCalledWith({
    where: expect.objectContaining({ chat: { user_id: 7 } }),
  });
});

it("rejects tokens without an ID and strips identity headers at the Proxy", async () => {
  expect((await proxy(request(jwt.sign({}, secret)))).status).toBe(403);
  const res = await proxy(request(jwt.sign({ userId: 7 }, secret)));
  expect(res.headers.get("x-middleware-next")).toBe("1");
  expect(res.headers.has("x-middleware-request-x-user-id")).toBe(false);
  expect(res.headers.has("x-middleware-request-x-user-email")).toBe(false);
});

it("uses the custom access token for pages even with a NextAuth session", async () => {
  session.mockResolvedValue({ user: { email: "other@example.com" } });
  pageCookies.mockResolvedValue(request(jwt.sign({ userId: 7 }, secret)).cookies);

  expect(await getCurrentUserForPage()).toEqual({ idusers: 7 });
  expect(session).not.toHaveBeenCalled();
  expect(findUser).toHaveBeenCalledWith(
    expect.objectContaining({ where: { idusers: 7 } }),
  );
});

it.each([
  undefined,
  "invalid",
  jwt.sign({ userId: 7 }, "wrong-key"),
  jwt.sign({ userId: 7 }, secret, { expiresIn: -1 }),
  jwt.sign({ userId: "7" }, secret),
  jwt.sign({ userId: 0 }, secret),
])("rejects invalid page credentials without a NextAuth fallback (case %#)", async (token) => {
  session.mockResolvedValue({ user: { email: "owner@example.com" } });
  pageCookies.mockResolvedValue(request(token).cookies);

  expect(await getCurrentUserForPage()).toBeNull();
  expect(session).not.toHaveBeenCalled();
  expect(findUser).not.toHaveBeenCalled();
});
