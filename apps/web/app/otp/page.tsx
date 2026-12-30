import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AppLink from "../Components/AppLink";
import { getCurrentUserForPage } from "@/lib/currentUser";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import RouteFallback from "../Components/RouteFallback";
import OtpClient from "./OtpClient";
import { guestNavbarAuth } from "../Components/navbarAuth";

export const dynamic = "force-dynamic";

export default async function Page() {
  const currentUser = await getCurrentUserForPage();

  if (currentUser) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.05)_0%,_transparent_55%),linear-gradient(to_bottom_right,#18181b,#09090b)] text-white">
      <Navbar initialAuth={guestNavbarAuth} />

      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-sm sm:max-w-md">

          {/* Header */}
          <div className="mb-6 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200/60">Verification</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">Check your email</h1>
            <p className="mt-1.5 text-sm text-zinc-500">
              Enter the 6-digit code we sent to your inbox
            </p>
          </div>

          <Suspense fallback={<RouteFallback label="Preparing verification..." />}>
            <OtpClient />
          </Suspense>

          <div className="mt-4 space-y-1 text-center">
            <p className="text-xs text-zinc-600">Didn&apos;t receive it? Check your spam folder.</p>
            <p className="text-xs text-zinc-600">
              Wrong email?{" "}
              <AppLink href="/signup" className="text-amber-300/80 transition hover:text-amber-300">Go back</AppLink>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
