"use client";

import { useEffect, useState } from "react";
import type { SearchEntry } from "@/lib/catalog-search";

import type { JumpEntry } from "@/app/quick-jump/route";

const catalogs: { request?: Promise<SearchEntry[]> } = {};
const jumps: { request?: Promise<JumpEntry[]> } = {};

export function useCatalogSearch(enabled: boolean) {
  return useSearchData(enabled, "/catalog-search", catalogs);
}

export function useQuickJump(enabled: boolean) {
  return useSearchData(enabled, "/quick-jump", jumps);
}

function useSearchData<T>(enabled: boolean, path: string, cache: {request?: Promise<T[]>}) {
  const [entries, setEntries] = useState<T[]>();
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled || entries) return;
    let active = true;
    cache.request ??= fetch(path).then((response) => {
      if (!response.ok) throw new Error("Catalog search unavailable");
      return response.json() as Promise<T[]>;
    }).catch((reason) => {
      cache.request = undefined;
      throw reason;
    });
    cache.request.then((result) => {
      if (active) setEntries(result);
    }, () => {
      if (active) setError(true);
    });
    return () => { active = false; };
  }, [enabled, entries, attempt, cache, path]);

  function retry() {
    setError(false);
    setAttempt((value) => value + 1);
  }

  return { entries, error, retry };
}

// Keep each input mounted while its suggestion code and index load in parallel.
export function usePaletteTools(enabled: boolean) {
  const [tools, setTools] = useState<typeof import("./palette-tools")>();
  const [loadFailed, setLoadFailed] = useState(false);
  useEffect(() => {
    if (!enabled || tools) return;
    import("./palette-tools").then(setTools, () => setLoadFailed(true));
  }, [enabled, tools]);
  return { tools, loadFailed };
}
