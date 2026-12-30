import { getCurrentUserForPage } from "@/lib/currentUser";
import { redirect } from "next/navigation";
import LoginClient from "./LoginClient";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AppLink from "../Components/AppLink";
import { guestNavbarAuth } from "../Components/navbarAuth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const currentUser = await getCurrentUserForPage();

  if (currentUser) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.05)_0%,_transparent_55%),linear-gradient(to_bottom_right,#18181b,#09090b)] text-white">
      <Navbar initialAuth={guestNavbarAuth} />

      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md sm:max-w-lg">
          <div className="mb-6 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200/60">
              Welcome back
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Sign in to your account
            </h1>
            <p className="mt-1.5 text-sm text-zinc-500">
              Continue your philosophical journey
            </p>
          </div>

          <LoginClient />

          <p className="mt-5 text-center text-xs text-zinc-600">
            By signing in, you agree to our{" "}
            <AppLink href="#" className="text-zinc-500 transition hover:text-zinc-300">
              Terms
            </AppLink>{" "}
            and{" "}
            <AppLink href="#" className="text-zinc-500 transition hover:text-zinc-300">
              Privacy Policy
            </AppLink>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
