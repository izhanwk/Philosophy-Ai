import { createHash, randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";
import { Prisma } from "@/lib/prisma";
import {
  clearAuthCookies,
  readRefreshToken,
  setAuthCookies,
} from "@/lib/authCookies";

export async function POST(req: NextRequest) {
  const refresh = readRefreshToken(req);

  if (!refresh) {
    const res = NextResponse.json(
      { message: "Refresh token missing" },
      { status: 400 },
    );
    clearAuthCookies(res);
    return res;
  }

  const refreshSecret = process.env.REFRESH_JWT_SECRET;
  const accessSecret = process.env.JWT_SECRET;

  if (!refreshSecret || !accessSecret) {
    return NextResponse.json(
      { message: "Server misconfiguration: missing secrets" },
      { status: 500 },
    );
  }

  let decoded: JwtPayload | string;
  try {
    decoded = jwt.verify(refresh, refreshSecret);
  } catch {
    const res = NextResponse.json(
      { message: "Expired or invalid refresh token" },
      { status: 403 },
    );
    clearAuthCookies(res);
    return res;
  }

  if (
    typeof decoded === "string" ||
    !decoded.userId ||
    !decoded.email ||
    typeof decoded.exp !== "number"
  ) {
    const res = NextResponse.json(
      { message: "Invalid refresh token" },
      { status: 401 },
    );
    clearAuthCookies(res);
    return res;
  }

  const tokenHash = createHash("sha256").update(refresh).digest("hex");
  try {
    // The unique hash lets only one request consume this refresh token.
    const { count } = await Prisma.revokedToken.createMany({
      data: [{ tokenHash, expiresAt: new Date(decoded.exp * 1000) }],
      skipDuplicates: true,
    });

    if (count === 0) {
      // A concurrent refresh may already have set replacement cookies.
      return NextResponse.json(
        { message: "Refresh token revoked" },
        { status: 401 },
      );
    }
  } catch {
    return NextResponse.json(
      { message: "Unable to revoke refresh token" },
      { status: 503 },
    );
  }

  const { userId, email } = decoded;
  const newRefreshToken = jwt.sign({ userId, email }, refreshSecret, {
    expiresIn: "45d",
    jwtid: randomUUID(),
  });

  const newAccessToken = jwt.sign({ userId, email }, accessSecret, {
    expiresIn: "5m",
  });

  const res = NextResponse.json({ token: newAccessToken }, { status: 200 });
  setAuthCookies(res, newAccessToken, newRefreshToken);
  return res;
}
