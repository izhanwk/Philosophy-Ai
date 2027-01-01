/** @jest-environment node */

export {};

const prismaMock = {
  otptries: {
    count: jest.fn(),
    create: jest.fn(),
  },
  otps: {
    deleteMany: jest.fn(),
  },
  users: {
    update: jest.fn(),
  },
};

const hashMock = jest.fn();

jest.mock("@/lib/prisma", () => ({
  Prisma: prismaMock,
}));

jest.mock("bcryptjs", () => ({
  hash: (...args: unknown[]) => hashMock(...args),
}));

describe("POST /api/password/reset", () => {
  beforeEach(() => {
    process.env.OTP_SECRET = "test-only-otp-secret";
    prismaMock.otptries.create.mockReset();
    prismaMock.otps.deleteMany.mockReset().mockResolvedValue({ count: 0 });
    prismaMock.users.update.mockReset();
    prismaMock.otptries.count.mockReset();
    hashMock.mockReset();
  });

  it("returns 400 when required fields are missing", async () => {
    const { POST } = await import("../route");
    const req = new Request("http://localhost/api/password/reset", {
      method: "POST",
      body: JSON.stringify({ email: "", otp: "", password: "" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      error: "Email, OTP, and new password are required.",
    });
  });

  it("returns 400 when the OTP is invalid or expired", async () => {
    prismaMock.otptries.count.mockResolvedValue(1);

    const { POST } = await import("../route");
    const req = new Request("http://localhost/api/password/reset", {
      method: "POST",
      body: JSON.stringify({
        email: "user@example.com",
        otp: "123456",
        password: "new-password",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Invalid or expired OTP." });
  });

  it("updates the password and clears OTPs after a valid reset", async () => {
    prismaMock.otptries.count.mockResolvedValue(1);
    prismaMock.users.update.mockResolvedValue({});
    prismaMock.otps.deleteMany.mockResolvedValue({ count: 1 });
    hashMock.mockResolvedValue("hashed-password");

    const { POST } = await import("../route");
    const req = new Request("http://localhost/api/password/reset", {
      method: "POST",
      body: JSON.stringify({
        email: "USER@example.com ",
        otp: "123456",
        password: "new-password",
      }),
    });

    const res = await POST(req);
    expect(prismaMock.otps.deleteMany).toHaveBeenCalledWith({
      where: {
        email: "user@example.com",
        password_purpose: true,
        otp: expect.stringMatching(/^[a-f0-9]{64}$/),
        created_at: { gt: expect.any(Date), lte: expect.any(Date) },
      },
    });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      message: "Password updated successfully.",
    });
    expect(prismaMock.users.update).toHaveBeenCalledWith({
      where: { email: "user@example.com" },
      data: { password: "hashed-password" },
    });
  });
});
