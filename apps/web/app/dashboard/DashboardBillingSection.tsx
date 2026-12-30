import { Sparkles } from "lucide-react";
import DashboardBillingDialog from "./DashboardBillingDialog";

type DashboardBillingSectionProps = {
  hasActiveSubscription: boolean;
  currentPeriodEnd: string | null;
};

export default function DashboardBillingSection({
  hasActiveSubscription,
  currentPeriodEnd,
}: DashboardBillingSectionProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-amber-400/15 bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.12),_transparent_50%),linear-gradient(145deg,rgba(24,24,27,0.95),rgba(9,9,11,1))] shadow-lg shadow-black/30">
      <div className="flex flex-col gap-5 px-6 py-5 sm:px-7 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: text */}
        <div className="flex items-start gap-4">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-300/10 text-amber-300">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200/60">
              {hasActiveSubscription ? "Pro Membership" : "Philosophy Pro"}
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-white sm:text-xl">
              {hasActiveSubscription
                ? "Your Pro membership is active"
                : "Unlock more daily conversations"}
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              {hasActiveSubscription
                ? "View renewal details or manage your subscription anytime."
                : "Upgrade to Pro and get higher daily message limits."}
            </p>
          </div>
        </div>

        {/* Right: CTA */}
        <DashboardBillingDialog
          hasActiveSubscription={hasActiveSubscription}
          currentPeriodEnd={currentPeriodEnd}
        />
      </div>
    </section>
  );
}
