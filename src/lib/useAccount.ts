"use client";

import { useMemo, useSyncExternalStore } from "react";

import { ACCOUNT_COOKIE, ACCOUNT_EVENT, getCookie, parseAccount, type Account } from "@/lib/account";

function subscribe(onChange: () => void): () => void {
  // The app can sign in or out in another tab; re-read the cookie when this one comes back.
  window.addEventListener(ACCOUNT_EVENT, onChange);
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.removeEventListener(ACCOUNT_EVENT, onChange);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/** The account signed in on conduence.xyz or app.conduence.xyz, or null. */
export function useAccount(): Account | null {
  const raw = useSyncExternalStore(
    subscribe,
    () => getCookie(ACCOUNT_COOKIE) ?? "",
    () => "",
  );
  return useMemo(() => parseAccount(raw), [raw]);
}
