/** @jest-environment node */

const db = {
  otps: { create: jest.fn(), deleteMany: jest.fn() },
  otphistory: { count: jest.fn() },
  otptries: { create: jest.fn(), count: jest.fn() },
  $transaction: jest.fn(),
};
jest.mock("@/lib/prisma", () => ({ Prisma: db }));

const email = "user@example.com";

beforeEach(() => {
  process.env.OTP_SECRET = "test-only-otp-key";
  db.otphistory.count.mockResolvedValue(0);
  db.otptries.count.mockResolvedValue(1);
  jest.useFakeTimers().setSystemTime(new Date("2026-01-01T12:00:00Z"));
});

afterEach(() => { jest.useRealTimers(); });

it("requires a code strictly newer than five minutes and consumes it once", async () => {
  const { issueOtp, consumeOtp } = await import("../otp");
  const code = await issueOtp(email, "registration");
  expect(code).toMatch(/^\d{6}$/);
  const { data } = db.otps.create.mock.calls[0][0];
  expect(data.otp).toMatch(/^[a-f0-9]{64}$/);
  expect(data.otphistory.create.email).toBe(email);
  db.otps.deleteMany.mockResolvedValueOnce({ count: 1 }).mockResolvedValue({ count: 0 });
  expect(await consumeOtp(email, "registration", code!)).toBe("valid");
  expect(db.otps.deleteMany).toHaveBeenLastCalledWith({
    where: {
      email, password_purpose: false, otp: data.otp,
      created_at: {
        gt: new Date("2026-01-01T11:55:00Z"),
        lte: new Date("2026-01-01T12:00:00Z"),
      },
    },
  });
  expect(await consumeOtp(email, "registration", code!)).toBe("invalid");
});

it("binds the digest to the account and purpose", async () => {
  const { consumeOtp } = await import("../otp");
  db.otps.deleteMany.mockResolvedValue({ count: 0 });
  await consumeOtp(email, "registration", "123456");
  await consumeOtp(email, "password-reset", "123456");
  await consumeOtp("other@example.com", "registration", "123456");
  const digests = db.otps.deleteMany.mock.calls.map(([query]) => query.where.otp);
  expect(new Set(digests).size).toBe(3);
});

it("enforces the verification attempt limit before consuming a code", async () => {
  const { consumeOtp } = await import("../otp");
  db.otptries.count.mockResolvedValue(11);
  expect(await consumeOtp(email, "password-reset", "123456")).toBe("limited");
  expect(db.otps.deleteMany).not.toHaveBeenCalled();
});
