import type { JumpEntry } from "@/app/quick-jump/route";

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[‐‑–—-]/g, "").replace(/[?.,]/g, " ").trim().replace(/\s+/g, " ");
}

export function jumpResults(entries: JumpEntry[], query: string, guidesOnly: boolean) {
  const normalized = normalize(query);
  const terms = normalized.split(" ");
  const sides = normalized.split(" vs ");
  const matches = entries.filter(entry => {
    if (guidesOnly && !entry.question) return false;
    if (!normalized) return true;
    if (sides.length === 2 && entry.href.startsWith("/compare/")) {
      const [left, right] = normalize(entry.name).split(" vs ");
      return (left.includes(sides[0]) && right.includes(sides[1])) ||
        (left.includes(sides[1]) && right.includes(sides[0]));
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
      if (sides.length === 2 && name.split(" vs ").some(side => sides.includes(side))) return 1;
      return name.startsWith(normalized) ? 4 : 5;
    }
    if (name.startsWith(normalized)) return 1;
    return entry.question ? 3 : 2;
  }
  return matches.sort((a, b) => rank(a) - rank(b));
}
