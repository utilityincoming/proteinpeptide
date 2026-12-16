"use client";
import { useSyncExternalStore } from "react";
const modes = ["system", "light", "dark"];
function subscribe(update: () => void) {
  window.addEventListener("pp-change", update);
  return () => window.removeEventListener("pp-change", update);
}
export default function Theme() {
  const mode = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme || "system",
    () => "system",
  );
  const next = modes[(modes.indexOf(mode) + 1) % 3];
  const label = "Theme: " + mode + ". Switch to " + next;
  return (
    <button
      className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-nitrogen-wash"
      title={label}
      aria-label={label}
      onClick={() => {
        if (next === "system") delete document.documentElement.dataset.theme;
        else document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("pp-theme", next);
        } catch {}
        window.dispatchEvent(new Event("pp-change"));
      }}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {mode === "system" ? (
          <>
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M12 17v4m-4 0h8" />
          </>
        ) : mode === "light" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
          </>
        ) : (
          <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />
        )}
      </svg>
    </button>
  );
}
