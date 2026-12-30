"use client";
import { useHydrated } from "@/lib/useHydrated";
import React, { useEffect, useRef, useState } from "react";
import { getApiErrorResponse, requestRegistrationCode, verifyOtp, type RegistrationData } from "@philosophy/api-client";
import { Alert } from "../Components/Alert";
import { useRouter, useSearchParams } from "next/navigation";
import { useRouteTransition } from "../Components/RouteTransitionProvider";

export default function OtpClient() {
  const guard = useSearchParams().get("guard");
  return useHydrated() ? <OtpForm key={guard} guard={guard} /> : null;
}

function OtpForm({ guard }: { guard: string | null }) {
  const router = useRouter();
  const { push, replace } = useRouteTransition();
  const [isAuthorized] = useState(
    () => Boolean(guard && guard === sessionStorage.getItem("otpAccessGuard")),
  );
  const [registrationData] = useState<RegistrationData | null>(() => {
    if (!isAuthorized) return null;
    try {
      const stored = localStorage.getItem("Register");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [isResending, setIsResending] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [message, setmessage] = useState<string>("");
  const [errorBox, seterrorBox] = useState<boolean>(false);
  const [otpValues, setOtpValues] = useState<string[]>(["", "", "", "", "", ""]);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (!isAuthorized) push(router, "/signup");
  }, [isAuthorized, push, router]);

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
    } else {
      const completeOtp = newOtp.join("");
      if (completeOtp.length === 6) onSubmit(completeOtp);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>): void => {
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
    if (e.key === "ArrowLeft" && index > 0) { e.preventDefault(); inputRefs.current[index - 1]?.focus(); return; }
    if (e.key === "ArrowRight" && index < 5) { e.preventDefault(); inputRefs.current[index + 1]?.focus(); return; }
    if (e.key === "Tab" && !e.shiftKey && index < 5) { e.preventDefault(); inputRefs.current[index + 1]?.focus(); return; }
    if (e.key === "Tab" && e.shiftKey && index > 0) { e.preventDefault(); inputRefs.current[index - 1]?.focus(); return; }
    if (e.key === "Enter") {
      e.preventDefault();
      const completeOtp = otpValues.join("");
      if (completeOtp.length === 6) onSubmit(completeOtp);
      return;
    }
    if (!/^[0-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey) e.preventDefault();
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>): void => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, 6);
    if (pastedData.length > 0) {
      const newOtp = [...otpValues];
      pastedData.split("").forEach((char, index) => { if (index < 6) newOtp[index] = char; });
      setOtpValues(newOtp);
      const nextEmptyIndex = newOtp.findIndex((val) => !val);
      inputRefs.current[nextEmptyIndex === -1 ? 5 : nextEmptyIndex]?.focus();
      if (pastedData.length === 6) setTimeout(() => onSubmit(pastedData), 100);
    }
  };

  const onSubmit = async (otpValue: string): Promise<void> => {
    if (isVerifying) return;
    setIsVerifying(true);
    setError("");
    setSuccess("");
    try {
      if (otpValue.length !== 6) { setError("Please enter a complete 6-digit code"); setIsVerifying(false); return; }
      if (!registrationData) { setError("Signup data missing. Please sign up again."); replace(router, "/signup"); setIsVerifying(false); return; }
      await verifyOtp(otpValue, registrationData);
      seterrorBox(false);
      setSuccess("Verified! Redirecting to login...");
      push(router, "/login");
    } catch (err) {
      const response = getApiErrorResponse(err);
      setOtpValues(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
      if (response?.status === 429) { setmessage("Too many tries. Try again later"); seterrorBox(true); return; }
      seterrorBox(true);
      setmessage("Invalid or expired code");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendOTP = async (): Promise<void> => {
    if (!registrationData) { setError("Signup data missing. Please sign up again."); replace(router, "/signup"); return; }
    try {
      setError("");
      setSuccess("Resending code...");
      setIsResending(true);
      await requestRegistrationCode(registrationData.email);
      setSuccess("A new code has been sent!");
      setOtpValues(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (err) {
      const response = getApiErrorResponse(err);
      if (response?.status === 429) { seterrorBox(true); setmessage("Too many OTP requests. Please try again later."); }
      if (response?.status === 409) { seterrorBox(true); setmessage("Email already registered. Please login instead."); }
    } finally {
      setIsResending(false);
      setSuccess("");
    }
  };

  if (!isAuthorized) return null;

  return (
    <>
      {errorBox && <div className="mb-4"><Alert variant="error" title="Verification failed" message={message} /></div>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const completeOtp = otpValues.join("");
          if (completeOtp.length === 6) onSubmit(completeOtp);
        }}
        className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 shadow-xl backdrop-blur-md sm:p-8 space-y-6"
      >
        {/* OTP Inputs */}
        <div className="flex justify-center gap-2 sm:gap-3" onPaste={handlePaste}>
          {Array.from({ length: 6 }).map((_, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              value={otpValues[index]}
              ref={(el: HTMLInputElement | null) => { inputRefs.current[index] = el; }}
              inputMode="numeric"
              className="h-12 w-10 rounded-xl border border-zinc-800 bg-zinc-900/70 text-center text-xl font-semibold text-white transition focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-400/15 sm:h-14 sm:w-12"
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={(e) => e.target.select()}
              autoComplete="off"
            />
          ))}
        </div>

        {error && (
          <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-center text-sm text-red-400">
            {error}
          </p>
        )}
        {success && (
          <p className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5 text-center text-sm text-emerald-400">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={isVerifying || isResending}
          className="w-full rounded-xl bg-amber-300 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200 active:scale-95 disabled:opacity-50"
        >
          {isVerifying ? "Verifying..." : "Verify Code"}
        </button>

        <button
          type="button"
          onClick={handleResendOTP}
          disabled={isVerifying || isResending}
          className="mx-auto block text-sm text-amber-300/80 transition hover:text-amber-300 disabled:opacity-50"
        >
          {isResending ? "Resending..." : "Resend code"}
        </button>
      </form>
    </>
  );
}
