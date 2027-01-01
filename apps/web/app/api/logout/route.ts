import { NextResponse } from "next/server";
import { clearAuthCookies, readRefreshToken } from "@/lib/authCookies";
import { NextRequest } from "next/dist/api/server";
import { createHash } from "crypto";
import { Prisma } from "@philosophy/database";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  const refresh = readRefreshToken(req);
  if (refresh) {
    const secret = process.env.REFRESH_JWT_SECRET;
    if (!secret) {
      return NextResponse.json(
        { error: "Missing refresh secret" },
        { status: 500 },
      );
    }
    let decoded;
    try {
      decoded = jwt.verify(refresh, secret);
    } catch {}

    if (decoded && typeof decoded !== "string" && decoded.exp) {
      const tokenHash = createHash("sha256").update(refresh).digest("hex");

      // Revoke the refresh token
      await Prisma.revokedToken.upsert({
        where: { tokenHash },
        update: {},
        create: {
          tokenHash,
          expiresAt: new Date(decoded.exp * 1000),
        },
      });
    }
  }

  const res = NextResponse.json({ message: "Logged out" });
  clearAuthCookies(res);
  return res;
}
