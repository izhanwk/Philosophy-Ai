import { NextRequest } from "next/server";
import { Prisma } from "@/lib/prisma";
import { consumeOtp } from "@/lib/otp";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  const { otp, data } = await req.json();
  const email = typeof data?.email === "string" ? data.email.trim().toLowerCase() : "";
  if (typeof otp !== "string" || !otp || !email ||
      typeof data.password !== "string" || !data.password) {
    return Response.json({ message: "Bad request" }, { status: 400 });
  }

  const result = await consumeOtp(email, "registration", otp.trim());
  if (result === "limited") {
    return Response.json(
      { error: "Too many OTP requests. Please try again later." },
      { status: 429 },
    );
  }

  if (result !== "valid") {
    return Response.json(
      { message: "Invalid or expired OTP" },
      { status: 404 },
    );
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const existingUser = await Prisma.users.findUnique({
    where: { email },
  });

  if (existingUser) {
    return Response.json(
      { message: "Email already registered. Please login instead." },
      { status: 409 },
    );
  }

  try {
    await Prisma.users.create({
      data: {
        email,
        name: data.name,
        password: hashedPassword,
        createdAt: new Date(),
      },
    });

    return Response.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("Registration verification failed", error);

    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return Response.json(
        { message: "This email is already in use." },
        { status: 409 },
      );
    }

    return Response.json(
      { message: "Server error during registration." },
      { status: 500 },
    );
  }
}
