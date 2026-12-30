import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AppLink from "../Components/AppLink";
import { ArrowLeft } from "lucide-react";
import { getCurrentUserForPage } from "@/lib/currentUser";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import RouteFallback from "../Components/RouteFallback";
import ChatClient from "./ChatClient";

export const dynamic = "force-dynamic";

export default async function Page() {
  const currentUser = await getCurrentUserForPage();

  if (!currentUser) {
    redirect("/");
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.05)_0%,_transparent_60%),linear-gradient(to_bottom_right,_#18181b,_#09090b)] text-white flex flex-col">
      <Navbar initialAuth={{ authed: true, email: currentUser.email }} />
      <section className="flex-1">
        <div className="mx-auto w-full max-w-6xl flex flex-col gap-4 px-3 py-4 sm:px-4 sm:py-6 lg:px-8 lg:py-10">
          <Suspense fallback={<RouteFallback label="Opening the dialogue room..." />}>
            <ChatClient
              desktopHeader={
                <header className="hidden lg:flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-amber-200/70">
                        Dialogue Room
                      </p>
                      <h1 className="text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                        Philosophy{" "}
                        <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                          Chat
                        </span>
                      </h1>
                    </div>
                    <AppLink
                      href="/dashboard"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-amber-400/30 hover:bg-white/10 hover:text-white"
                    >
                      <ArrowLeft size={16} />
                      Back to dashboard
                    </AppLink>
                  </div>
                  <p className="max-w-2xl text-sm text-zinc-300 sm:text-base">
                    Explore timeless questions in a modern chat format. Each voice is
                    grounded in a different tradition, so the conversation stays rich
                    and multi-perspective.
                  </p>
                  <div className="h-px w-full bg-gradient-to-r from-amber-400/20 via-white/5 to-transparent" />
                </header>
              }
            />
          </Suspense>
        </div>
      </section>
      <Footer />
    </main>
  );
}
