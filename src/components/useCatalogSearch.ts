"use client";

import { useEffect, useState } from "react";
import type { SearchEntry } from "@/lib/catalog-search";

let request: Promise<SearchEntry[]> | undefined;

export function useCatalogSearch(enabled: boolean) {
  const [entries, setEntries] = useState<SearchEntry[]>();
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled || entries) return;
    let active = true;
    request ??= fetch("/catalog-search").then((response) => {
      if (!response.ok) throw new Error("Catalog search unavailable");
      return response.json() as Promise<SearchEntry[]>;
    }).catch((reason) => {
      request = undefined;
      throw reason;
    });
    request.then((result) => {
      if (active) setEntries(result);
    }, () => {
      if (active) setError(true);
    });
    return () => { active = false; };
  }, [enabled, entries, attempt]);

  function retry() {
    setError(false);
    setAttempt((value) => value + 1);
  }

  return { entries, error, retry };
}
