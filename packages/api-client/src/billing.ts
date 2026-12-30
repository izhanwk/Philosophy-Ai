import type { RefreshRequest } from "./client";

export type BillingAction = "checkout" | "portal";
export type BillingStatus = {
  plan: string;
  hasActiveSubscription: boolean;
  dailyLimit: number;
  usedMessagesLast24Hours: number;
  remainingMessages: number;
  proMonthlyPriceUsd: number;
  freeDailyLimit: number;
  proDailyLimit: number;
  currentPeriodEnd: string | null;
};

export function createBillingApi(request: RefreshRequest) {
  return {
    async getBillingStatus() {
      const { data } = await request<BillingStatus>({
        url: "/api/billing/status",
        method: "GET",
      });
      return data;
    },
    async getBillingUrl(action: BillingAction) {
      const { data } = await request<{ url?: string; message?: string }>({
        url: `/api/billing/${action}`,
        method: "POST",
      });
      if (!data?.url) {
        throw new Error(data?.message || "Billing request failed");
      }
      return data.url;
    },
  };
}
