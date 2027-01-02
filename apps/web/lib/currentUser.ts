import { readAccessToken } from "@/lib/authCookies";
import { Prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";

type AppUser = {
  idusers: number;
  email: string;
  name: string | null;
  lemon_customer_id: string | null;
  lemon_subscription_id: string | null;
  subscription_status: string | null;
  subscription_price_id: string | null;
  subscription_current_period_end: Date | null;
};

const appUserSelect = {
  idusers: true,
  email: true,
  name: true,
  lemon_customer_id: true,
  lemon_subscription_id: true,
  subscription_status: true,
  subscription_price_id: true,
  subscription_current_period_end: true,
} as const;

async function findUserByAccessToken(
  token: string | undefined,
): Promise<AppUser | null> {
  const secret = process.env.JWT_SECRET;
  if (!token || !secret) {
    return null;
  }

  let payload;
  try {
    payload = jwt.verify(token, secret);
  } catch {
    return null;
  }

  const userId = typeof payload === "string" ? undefined : payload.userId;
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return null;
  }

  try {
    return await Prisma.users.findUnique({
      where: { idusers: userId },
      select: appUserSelect,
    });
  } catch (error) {
    console.error("Current user lookup failed via custom access token", error);
    return null;
  }
}

export async function getCurrentUserFromRequest(
  req: NextRequest,
): Promise<AppUser | null> {
  return findUserByAccessToken(readAccessToken(req));
}

export async function getCurrentUserForPage(): Promise<AppUser | null> {
  return findUserByAccessToken((await cookies()).get("accessToken")?.value);
}
