"use client";

import { useSyncExternalStore } from "react";

function currentYear() {
  return new Date().getUTCFullYear();
}

// Refresh cached pages on hydration and tabs left open over New Year's Eve.
function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  return () => window.clearInterval(timer);
}

export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => buildYear);
}
