/** @jest-environment node */

export {};

const prismaMock = {
  users: {
    findUnique: jest.fn(),
  },
  otps: {
    deleteMany: jest.fn(),
    create: jest.fn(),
  },
  otphistory: { count: jest.fn() },
  $transaction: jest.fn(),
};

const sendGmailMock = jest.fn();

jest.mock("@/lib/prisma", () => ({
  Prisma: prismaMock,
}));

jest.mock("@/lib/sendGmail", () => ({
  sendGmail: (...args: unknown[]) => sendGmailMock(...args),
}));

describe("POST /api/register", () => {
  beforeEach(() => {
    process.env.OTP_SECRET = "test-only-otp-secret";
    prismaMock.users.findUnique.mockReset();
    prismaMock.otps.create.mockReset();
    prismaMock.otphistory.count.mockReset();
    sendGmailMock.mockReset();
  });

  it("returns 409 when the email already exists", async () => {
    prismaMock.users.findUnique.mockResolvedValue({ idusers: 1 });

    const { POST } = await import("../route");
    const req = new Request("http://localhost/api/register", {
      method: "POST",
      body: JSON.stringify({ email: "existing@example.com" }),
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(409);
    expect(body.error).toMatch(/already exists/i);
  });

  it("returns 429 when the OTP request limit is exceeded", async () => {
    prismaMock.users.findUnique.mockResolvedValue(null);
    prismaMock.otphistory.count.mockResolvedValue(10);

    const { POST } = await import("../route");
    const req = new Request("http://localhost/api/register", {
      method: "POST",
      body: JSON.stringify({ email: "user@example.com" }),
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(429);
    expect(body.error).toMatch(/too many otp requests/i);
    expect(prismaMock.otps.create).not.toHaveBeenCalled();
  });

  it("creates an OTP record and sends the registration email", async () => {
    prismaMock.users.findUnique.mockResolvedValue(null);
    prismaMock.otphistory.count.mockResolvedValue(0);
    prismaMock.otps.create.mockResolvedValue({});
    sendGmailMock.mockResolvedValue({});

    const { POST } = await import("../route");
    const req = new Request("http://localhost/api/register", {
      method: "POST",
      body: JSON.stringify({ email: "USER@example.com " }),
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body).toEqual({ message: "user@example.com" });
    expect(prismaMock.otps.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        email: "user@example.com",
        password_purpose: false,
        otp: expect.stringMatching(/^[a-f0-9]{64}$/),
      }),
    });
    expect(sendGmailMock).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "user@example.com",
        text: expect.stringMatching(/\b\d{6}\b/),
        subject: "PhilosophyAI OTP verification",
      }),
    );
  });
});
