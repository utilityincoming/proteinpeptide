import type { JumpEntry } from "@/app/quick-jump/route";

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[‐‑–—-]/g, "").replace(/[?.,]/g, " ").trim().replace(/\s+/g, " ");
}

export function jumpResults(entries: JumpEntry[], query: string, guidesOnly: boolean) {
  const normalized = normalize(query);
  const terms = normalized.split(" ");
  const sides = normalized.split(/ (?:vs|versus) /);
  // Reuse each compound's aliases across pairs without indexing class or status as names.
  const aliases = new Map<string, string[]>();
  const pairRanks = new Map<JumpEntry, number>();
  if (!guidesOnly && sides.length === 2) {
    for (const entry of entries) {
      if (entry.aliases?.length && entry.href.startsWith("/compounds/")) {
        aliases.set(normalize(entry.name), entry.aliases.map(normalize));
      }
    }
  }

  function matchRank(name: string, term: string) {
    if (name === term || aliases.get(name)?.includes(term)) return 0;
    if (name.includes(term)) return 1;
    return Infinity;
  }

  const matches = entries.filter(entry => {
    if (guidesOnly && !entry.question) return false;
    if (!normalized) return true;
    if (sides.length === 2 && entry.href.startsWith("/compare/")) {
      const [left, right] = normalize(entry.name).split(" vs ");
      const score = Math.min(
        matchRank(left, sides[0]) + matchRank(right, sides[1]),
        matchRank(left, sides[1]) + matchRank(right, sides[0]),
      );
      if (!Number.isFinite(score)) return false;
      pairRanks.set(entry, score);
      return true;
    }
    const text = normalize([entry.name, entry.label, entry.question, entry.terms].join(" "));
    return terms.every(term => text.includes(term));
  });
  if (!normalized) return matches;

  // Keep exact destinations first and surface guides before long lists of pair matches.
  function rank(entry: JumpEntry) {
    const name = normalize(entry.name);
    if (name === normalized) return 0;
    if (entry.href.startsWith("/compare/")) {
      const score = pairRanks.get(entry);
      if (score !== undefined) return score;
      return name.startsWith(normalized) ? 4 : 5;
    }
    if (name.startsWith(normalized)) return 1;
    return entry.question ? 3 : 2;
  }
  return matches.sort((a, b) => rank(a) - rank(b));
}
