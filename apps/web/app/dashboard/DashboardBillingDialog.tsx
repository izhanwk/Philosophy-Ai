"use client";

import { useState } from "react";
import { X } from "lucide-react";
import BillingCard from "../Components/BillingCard";

type DashboardBillingDialogProps = {
  hasActiveSubscription: boolean;
  currentPeriodEnd: string | null;
};

export default function DashboardBillingDialog({
  hasActiveSubscription,
  currentPeriodEnd,
}: DashboardBillingDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="cursor-pointer inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200 active:scale-95"
      >
        {hasActiveSubscription ? "Open Pro details" : "Get Pro"}
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Dialog */}
          <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] ring-1 ring-white/10 shadow-2xl shadow-black/60">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/80 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              aria-label="Close billing popup"
            >
              <X size={16} />
            </button>

            <BillingCard
              hasActiveSubscription={hasActiveSubscription}
              currentPeriodEnd={currentPeriodEnd}
            />
          </div>
        </div>
      )}
    </>
  );
}
