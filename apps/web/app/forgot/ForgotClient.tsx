"use client";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { getApiErrorResponse, requestPasswordReset } from "@philosophy/api-client";
import { useRouter } from "next/navigation";
import { Alert } from "../Components/Alert";
import { useSearchParams } from "next/navigation";
import AppLink from "../Components/AppLink";
import { useRouteTransition } from "../Components/RouteTransitionProvider";

type ForgotForm = {
  email: string;
};

export default function ForgotClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { push } = useRouteTransition();

  useEffect(() => {
    const guardFromUrl = searchParams.get("guard");
    const guardFromSession =
      typeof window !== "undefined" ? sessionStorage.getItem("OTPGuard") : null;

    if (
      !guardFromUrl ||
      !guardFromSession ||
      guardFromUrl !== guardFromSession
    ) {
      push(router, "/login");
      return;
    }
  }, [push, router, searchParams]);

  const [alertInfo, setAlertInfo] = useState<{
    message: string;
    variant?: "success" | "error" | "warning" | "info";
  } | null>(null);
  const [isSending, setIsSending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotForm>();

  const onSubmit = async (data: ForgotForm) => {
    try {
      setAlertInfo(null);
      setIsSending(true);
      await requestPasswordReset(data.email);
      const guard = crypto.randomUUID();
      sessionStorage.setItem("resetGuard", guard);
      sessionStorage.setItem("resetEmail", data.email.toLowerCase().trim());
      push(router, `/reset?guard=${guard}`);
    } catch (err) {
      const response = getApiErrorResponse(err);
      const status = response?.status;
      if (status === 404) {
        setAlertInfo({
          variant: "error",
          message: "We couldn't find an account with that email.",
        });
        return;
      }
      if (status === 429) {
        setAlertInfo({
          variant: "error",
          message: "Too many otp requests. Try again later",
        });
        return;
      }
      const apiMessage =
        response?.data?.error || "Failed to send reset code. Try again.";
      setAlertInfo({ variant: "error", message: apiMessage });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {alertInfo && (
        <div className="mb-4">
          <Alert
            variant={alertInfo.variant ?? "error"}
            message={alertInfo.message}
          />
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-zinc-200">
            Email
          </label>

          <input
            type="email"
            className={`w-full rounded-2xl border bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-zinc-500 sm:px-5 sm:py-4 sm:text-base ${
              errors.email || alertInfo?.variant === "error"
                ? "border-red-500/80 focus:border-red-400 focus:ring-2 focus:ring-red-400/15"
                : "border-zinc-700/80 focus:border-amber-400/50 focus:ring-2 focus:ring-amber-300/15"
            }`}
            placeholder="you@example.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /[^@\s]+@[^@\s]+\.[^@\s]+/,
                message: "Please enter a valid email address",
              },
            })}
          />

          {errors.email && (
            <p className="flex items-center gap-2 text-xs font-medium text-red-400 sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              {String(errors.email.message)}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSending}
          className="w-full rounded-2xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200 disabled:opacity-50 sm:py-4 sm:text-base"
        >
          {isSending ? "Sending code..." : "Send reset code"}
        </button>

        <div className="text-center text-sm text-zinc-400">
          Remembered it?{" "}
          <AppLink
            href="/login"
            className="font-semibold text-amber-300 transition-colors hover:text-amber-200"
          >
            Back to login
          </AppLink>
        </div>
      </form>
    </>
  );
}
