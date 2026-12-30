import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { getCurrentUserForPage } from "@/lib/currentUser";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import RouteFallback from "../Components/RouteFallback";
import ForgotClient from "./ForgotClient";
import { guestNavbarAuth } from "../Components/navbarAuth";

export const dynamic = "force-dynamic";

export default async function Page() {
  const currentUser = await getCurrentUserForPage();

  if (currentUser) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.05)_0%,_transparent_60%),linear-gradient(to_bottom_right,_#18181b,_#09090b)] text-white flex flex-col">
      <Navbar initialAuth={guestNavbarAuth} />

      <section className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-10 sm:px-6 sm:pt-12">
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-col gap-1 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-200/60">
              Account Recovery
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              Reset your{" "}
              <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                password
              </span>
            </h1>
            <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
              Enter the email tied to your Philosopher AI account and we&apos;ll
              send a 6-digit reset code.
            </p>
          </div>

          <div className="mt-6 h-px w-full bg-gradient-to-r from-amber-400/20 via-white/5 to-transparent" />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.14),_transparent_35%),linear-gradient(145deg,rgba(24,24,27,0.96),rgba(9,9,11,1))] p-6 shadow-2xl shadow-black/20 sm:p-8">
              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.3em] text-amber-200/70">
                  Secure Access
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Send reset code
                </h2>
                <p className="mt-3 text-sm leading-6 text-zinc-300">
                  We&apos;ll send a one-time code to your inbox so you can set a
                  new password without exposing the old one.
                </p>
              </div>

              <Suspense fallback={<RouteFallback label="Opening account recovery..." />}>
                <ForgotClient />
              </Suspense>
            </div>

            <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-amber-200/70">
                What Happens
              </p>
              <div className="mt-5 space-y-3">
                {[
                  "We verify the email against your existing account.",
                  "A 6-digit code is sent so the reset stays time-limited.",
                  "You will set the new password on the next screen.",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm leading-6 text-zinc-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
