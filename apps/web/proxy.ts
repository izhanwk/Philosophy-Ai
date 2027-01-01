import { NextResponse, NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";
import { readAccessToken } from "@/lib/authCookies";

export async function proxy(req: NextRequest) {
  const token = readAccessToken(req);
  const secret = process.env.JWT_SECRET;
  if (token && secret) {
    try {
      const decoded = jwt.verify(token, secret) as JwtPayload;
      if (Number.isSafeInteger(decoded.userId) && decoded.userId > 0) {
        const headers = new Headers(req.headers);
        headers.delete("x-user-id");
        headers.delete("x-user-email");
        return NextResponse.next({ request: { headers } });
      }
    } catch {
      // Invalid or expired token.
    }
  }

  return NextResponse.json({ message: "Token failed" }, { status: 403 });
}

export const config = {
  matcher: [
    "/api/token",
    "/api/chat",
    "/api/chat/history",
    "/api/billing/status",
    "/api/billing/checkout",
    "/api/billing/portal",
  ],
};
