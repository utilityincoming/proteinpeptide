"use client";

import { useState } from "react";

export function CopySearchLink({ suffix }: { suffix: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [manual, setManual] = useState("");
  async function copy() {
    const link = location.origin + location.pathname + suffix;
    try {
      await navigator.clipboard.writeText(link);
      setStatus("copied");
    } catch {
      setManual(link);
      setStatus("manual");
    }
  }
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2">
      <button type="button" className="min-h-11 text-nitrogen underline" onClick={copy}>
        Copy search link
      </button>
      <span role="status">{status === "copied" ? "Link copied" : status === "manual" ? "Copy manually" : ""}</span>
      {status === "manual" && (
        <input readOnly aria-label="Search link" value={manual} onFocus={event => event.target.select()}
          className="mt-1 block min-h-11 w-full rounded-lg border border-rule bg-paper-raised px-2 font-normal sm:px-3" />
      )}
    </div>
  );
}
