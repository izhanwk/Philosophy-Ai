import { createHmac, randomInt } from "node:crypto";
import { Prisma } from "@/lib/prisma";

type Purpose = "registration" | "password-reset";

const OTP_TTL_MS = 5 * 60 * 1000;
const LIMIT_WINDOW_MS = 6 * 60 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function scope(email: string, purpose: Purpose) {
  return { email, password_purpose: purpose === "password-reset" };
}

function digest(email: string, purpose: Purpose, code: string) {
  const secret = process.env.OTP_SECRET || process.env.JWT_SECRET;
  if (!secret) throw new Error("Missing OTP signing secret");

  // Bind this short code to its intended account and operation.
  return createHmac("sha256", secret)
    .update(JSON.stringify(["otp-v1", email, purpose, code]))
    .digest("hex");
}

export async function issueOtp(email: string, purpose: Purpose) {
  const account = scope(email, purpose);
  const recent = await Prisma.otphistory.count({
    where: {
      ...account,
      created_at: { gte: new Date(Date.now() - LIMIT_WINDOW_MS) },
    },
  });
  if (recent >= MAX_ATTEMPTS) return null;

  const code = randomInt(100000, 1000000).toString();
  // PostgreSQL timestamp(0) rounds fractional seconds. Never round expiry up.
  const created_at = new Date(Math.floor(Date.now() / 1000) * 1000);
  await Prisma.$transaction([
    Prisma.otps.deleteMany({ where: account }),
    Prisma.otps.create({
      data: {
        ...account,
        created_at,
        otp: digest(email, purpose, code),
        otphistory: { create: { ...account, created_at } },
      },
    }),
  ]);
  return code;
}

export async function consumeOtp(email: string, purpose: Purpose, code: string) {
  if (!/^\d{6}$/.test(code)) return "invalid";

  const account = scope(email, purpose);
  await Prisma.otptries.create({ data: { ...account, created_at: new Date() } });
  const recent = await Prisma.otptries.count({
    where: {
      ...account,
      created_at: { gte: new Date(Date.now() - LIMIT_WINDOW_MS) },
    },
  });
  if (recent > MAX_ATTEMPTS) return "limited";

  // Check and consume in one statement so concurrent requests cannot reuse a code.
  const now = Date.now();
  const { count } = await Prisma.otps.deleteMany({
    where: {
      ...account,
      otp: digest(email, purpose, code),
      created_at: { gt: new Date(now - OTP_TTL_MS), lte: new Date(now) },
    },
  });
  return count > 0 ? "valid" : "invalid";
}
