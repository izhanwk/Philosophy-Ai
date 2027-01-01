-- Store the hexadecimal HMAC-SHA256 digest instead of a six-digit code.
ALTER TABLE "otps" ALTER COLUMN "otp" TYPE VARCHAR(64);
