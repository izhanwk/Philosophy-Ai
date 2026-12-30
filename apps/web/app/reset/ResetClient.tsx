"use client";
import React, { useEffect, useRef, useState } from "react";
import { resetPassword } from "@philosophy/api-client";
import { useRouter, useSearchParams } from "next/navigation";
import { Alert } from "../Components/Alert";
import { useRouteTransition } from "../Components/RouteTransitionProvider";

type AlertInfo = {
  message: string;
  variant?: "success" | "error" | "warning" | "info";
};

export default function ResetClient() {
  const router = useRouter();
  const { push } = useRouteTransition();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState<string | null>(null);
  const [alertInfo, setAlertInfo] = useState<AlertInfo | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpValues, setOtpValues] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const guardFromUrl = searchParams.get("guard");
    const guardFromSession =
      typeof window !== "undefined"
        ? sessionStorage.getItem("resetGuard")
        : null;

    if (
      !guardFromUrl ||
      !guardFromSession ||
      guardFromUrl !== guardFromSession
    ) {
      push(router, "/login");
      return;
    }

    const storedEmail =
      typeof window !== "undefined"
        ? sessionStorage.getItem("resetEmail")
        : null;

    if (!storedEmail) {
      push(router, "/login");
      return;
    }

    setEmail(storedEmail);
  }, [push, router, searchParams]);

  const handleChange = (index: number, value: string): void => {
    const numericValue = value.replace(/[^0-9]/g, "");

    if (!numericValue) {
      const newOtp = [...otpValues];
      newOtp[index] = "";
      setOtpValues(newOtp);
      return;
    }

    const lastDigit = numericValue.slice(-1);
    const newOtp = [...otpValues];
    newOtp[index] = lastDigit;
    setOtpValues(newOtp);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ): void => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newOtp = [...otpValues];

      if (otpValues[index]) {
        newOtp[index] = "";
        setOtpValues(newOtp);
      } else if (index > 0) {
        newOtp[index - 1] = "";
        setOtpValues(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }

    if (e.key === "Delete") {
      e.preventDefault();
      const newOtp = [...otpValues];
      newOtp[index] = "";
      setOtpValues(newOtp);
      return;
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
      return;
    }

    if (e.key === "ArrowRight" && index < 5) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
      return;
    }

    if (!/^[0-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>): void => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/[^0-9]/g, "")
      .slice(0, 6);

    if (pastedData.length > 0) {
      const newOtp = [...otpValues];
      pastedData.split("").forEach((char, index) => {
        if (index < 6) {
          newOtp[index] = char;
        }
      });
      setOtpValues(newOtp);

      const nextEmptyIndex = newOtp.findIndex((val) => !val);
      const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
      inputRefs.current[focusIndex]?.focus();
    }
  };

  const onSubmit = async (): Promise<void> => {
    if (isSubmitting || !email) return;

    const otp = otpValues.join("");
    if (otp.length !== 6) {
      setAlertInfo({
        variant: "error",
        message: "Please enter the 6-digit OTP.",
      });
      return;
    }

    if (!password || password.length < 6) {
      setAlertInfo({
        variant: "error",
        message: "Password must be at least 6 characters.",
      });
      return;
    }

    if (password !== confirmPassword) {
      setAlertInfo({
        variant: "error",
        message: "Passwords do not match.",
      });
      return;
    }

    setIsSubmitting(true);
    setAlertInfo(null);

    try {
      await resetPassword({
        email,
        otp,
        password,
      });
      setAlertInfo({
        variant: "success",
        message: "Password updated. Redirecting to login...",
      });
      sessionStorage.removeItem("resetGuard");
      sessionStorage.removeItem("resetEmail");
      setTimeout(() => push(router, "/login"), 1200);
    } catch (err: any) {
      if (err.response.status === 429) {
        setAlertInfo({
          variant: "error",
          message: "Too many tries. Try again later",
        });
        return;
      }
      const apiMessage =
        err?.response?.data?.error || "Invalid or expired OTP.";
      setAlertInfo({ variant: "error", message: apiMessage });
      setOtpValues(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!email) {
    return null;
  }

  return (
    <>
      {alertInfo && (
        <div className="mb-4">
          <Alert
            variant={alertInfo.variant ?? "info"}
            message={alertInfo.message}
          />
        </div>
      )}

      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-200/70">
          Verification
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Enter the code
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-300">
          We sent a 6-digit code to{" "}
          <span className="font-semibold text-white">{email}</span>
        </p>
      </div>

      <div
        className="flex justify-between gap-2 sm:gap-3"
        onPaste={handlePaste}
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            value={otpValues[index]}
            ref={(el: HTMLInputElement | null) => {
              inputRefs.current[index] = el;
            }}
            inputMode="numeric"
            className="h-12 w-10 rounded-2xl border border-zinc-700/80 bg-zinc-950/75 text-center text-lg text-white outline-none transition focus:border-amber-400/50 focus:ring-2 focus:ring-amber-300/15 sm:h-14 sm:w-12 sm:text-xl"
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onFocus={(e) => e.target.select()}
            autoComplete="one-time-code"
          />
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <label className="text-sm font-semibold text-zinc-200">
          New password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-2xl border border-zinc-700/80 bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-amber-400/50 focus:ring-2 focus:ring-amber-300/15 sm:px-5 sm:py-4 sm:text-base"
          placeholder="Create a new password"
        />
      </div>

      <div className="mt-4 space-y-3">
        <label className="text-sm font-semibold text-zinc-200">
          Confirm password
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full rounded-2xl border border-zinc-700/80 bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-amber-400/50 focus:ring-2 focus:ring-amber-300/15 sm:px-5 sm:py-4 sm:text-base"
          placeholder="Re-enter your new password"
        />
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={isSubmitting}
        className="mt-6 w-full rounded-2xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200 disabled:opacity-50 sm:py-4 sm:text-base"
      >
        {isSubmitting ? "Updating..." : "Update password"}
      </button>

      <button
        type="button"
        onClick={() => push(router, "/login")}
        className="mx-auto mt-4 block text-sm font-medium text-amber-300 transition-colors hover:text-amber-200"
      >
        Back to login
      </button>
    </>
  );
}
