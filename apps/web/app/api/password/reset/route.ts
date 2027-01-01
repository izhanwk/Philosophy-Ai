import { Prisma } from "@/lib/prisma";
import { consumeOtp } from "@/lib/otp";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, otp, password } = await req.json();
    const normalizedEmail = (email ?? "").toLowerCase().trim();
    const trimmedOtp = (otp ?? "").toString().trim();
    const newPassword = (password ?? "").toString();

    if (!normalizedEmail || !trimmedOtp || !newPassword) {
      return Response.json(
        { error: "Email, OTP, and new password are required." },
        { status: 400 }
      );
    }

    const result = await consumeOtp(normalizedEmail, "password-reset", trimmedOtp);
    if (result === "limited") {
      return Response.json(
        { error: "Too many OTP requests. Please try again later." },
        { status: 429 },
      );
    }
    if (result !== "valid") {
      return Response.json(
        { error: "Invalid or expired OTP." },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await Prisma.users.update({
      where: { email: normalizedEmail },
      data: { password: hashedPassword },
    });

    return Response.json({ message: "Password updated successfully." });
  } catch (err) {
    console.error("Password reset failed:", err);
    return Response.json(
      { error: "Unable to reset password." },
      { status: 500 }
    );
  }
}
