export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const {
      getDefaultAutoSelectFamilyAttemptTimeout,
      setDefaultAutoSelectFamilyAttemptTimeout,
    } = await import("node:net");

    // Node 22's 250 ms default can abandon a working IPv4 connection before
    // it completes, then fail on unavailable IPv6 (including Google OAuth).
    // Keep both address families enabled and preserve a larger operator setting.
    if (getDefaultAutoSelectFamilyAttemptTimeout() < 3000) {
      setDefaultAutoSelectFamilyAttemptTimeout(3000);
    }
  }
}
