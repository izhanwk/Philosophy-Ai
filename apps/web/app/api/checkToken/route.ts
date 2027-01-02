import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { readAccessToken } from "@/lib/authCookies";

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const bearerToken =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;
  const token = bearerToken || readAccessToken(req);

  const jwtSecret = process.env.JWT_SECRET;
  if (token && jwtSecret) {
    try {
      const decoded = jwt.verify(token, jwtSecret);
      const email = typeof decoded === "string" ? undefined : decoded.email;
      if (typeof email === "string" && email) {
        return NextResponse.json({ message: email }, { status: 200 });
      }
    } catch {
      // Invalid or expired access token.
    }
  }

  return NextResponse.json({ message: "Token missing" }, { status: 401 });
}
