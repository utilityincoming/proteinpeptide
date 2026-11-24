"use client";

import { useState } from "react";

export function CopyCitation({
  citation,
  claimPath,
  describedBy,
}: {
  citation: string;
  claimPath: string;
  describedBy: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const [manualText, setManualText] = useState("");

  async function copyCitation() {
    const claimUrl = new URL(claimPath, window.location.origin);
    const text = `${citation}\nClaim link: ${claimUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setManualText(text);
      setStatus("manual");
    }
  }

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 font-sans text-sm">
      <button
        type="button"
        onClick={copyCitation}
        aria-describedby={describedBy}
        className="inline-flex min-h-11 items-center rounded-sm text-nitrogen underline decoration-nitrogen/40 underline-offset-4 hover:decoration-nitrogen"
      >
        Copy citation
      </button>
      <span role="status" className="text-muted">
        {status === "copied" && "Citation copied."}
        {status === "manual" && "Select and copy the citation below."}
      </span>
      {status === "manual" && (
        <textarea
          readOnly
          aria-label="Citation text"
          value={manualText}
          onFocus={(event) => event.currentTarget.select()}
          rows={5}
          className="mb-2 w-full rounded-md border border-rule bg-paper-raised p-2 text-base text-ink"
        />
      )}
    </div>
  );
}
