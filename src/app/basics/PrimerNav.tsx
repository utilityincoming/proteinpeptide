"use client";

import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

export function PrimerNav({ links }: { links: { id: string; label: string }[] }) {
  const hash = useSyncExternalStore(subscribe, () => location.hash, () => "");
  return (
    <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-x-1 border-y border-rule py-2 text-sm font-semibold">
      {links.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={hash === `#${id}` ? "location" : undefined}
          className="inline-flex min-h-11 items-center rounded-lg px-3 text-nitrogen underline-offset-4 hover:bg-nitrogen-wash hover:underline aria-current:bg-nitrogen-wash aria-current:underline">
          {label}
        </a>
      ))}
    </nav>
  );
}
