"use client";

import { signIn } from "next-auth/react";
import GoogleLogo from "./Components/Google";

const handleScroll = (id: string): void => {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: "smooth" });
};

export default function HomeClient() {
  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      <button
        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white px-5 py-3 text-sm font-semibold text-black shadow-md transition hover:bg-gray-100 active:scale-95"
        onClick={() =>
          signIn("google", { callbackUrl: "/api/auth/bridge" })
        }
      >
        <GoogleLogo />
        Continue with Google
      </button>
      <button
        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm text-zinc-300 transition hover:bg-white/8 hover:text-white"
        onClick={() => handleScroll("aboutus")}
      >
        Learn more
      </button>
    </div>
  );
}
