import type { JumpEntry } from "@/app/quick-jump/route";

const comparisonSeparator = / (?:vs|versus) /;

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[‐‑–—-]/g, "").replace(/[?.,]/g, " ").trim().replace(/\s+/g, " ");
}

export function jumpResults(entries: JumpEntry[], query: string, guidesOnly: boolean) {
  const normalized = normalize(query);
  const terms = normalized.split(" ");
  const sides = normalized.split(comparisonSeparator);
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
    if (name === normalized || entry.aliases?.some(alias => normalize(alias) === normalized)) return 0;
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

function category(entry: JumpEntry) {
  if (entry.question) return "Evidence guides";
  if (entry.href.startsWith("/compare/")) return "Comparisons";
  if (entry.href.startsWith("/compounds/")) return "Compounds";
  return "Molecular classes";
}

function sharedCompound(entries: JumpEntry[], sides: string[]) {
  if (sides.length !== 2) return;
  const [left, right] = sides.map(side => entries.filter(entry =>
    entry.href.startsWith("/compounds/") &&
    [entry.name, ...(entry.aliases ?? [])].some(name => normalize(name) === side)
  ));
  // An ambiguous or partial alias cannot establish a shared identity.
  if (left.length === 1 && right.length === 1 && left[0] === right[0]) return left[0];
}

export function paletteResults(entries: JumpEntry[], query: string, guidesOnly: boolean,
  { filter = "", limit = 8 } = {}) {
  const normalized = normalize(query);
  const sides = normalized.split(comparisonSeparator);
  const shared = guidesOnly ? undefined : sharedCompound(entries, sides);
  const results = shared ? [shared] : jumpResults(entries, query, guidesOnly);
  const buckets = new Map<string, JumpEntry[]>();
  for (const entry of results) {
    const title = category(entry);
    if (!buckets.has(title)) buckets.set(title, []);
    buckets.get(title)!.push(entry);
  }

  const categories = Array.from(buckets, ([title, items]) => ({ title, count: items.length }));
  const filtered = buckets.get(filter) ?? results;
  const exact = filtered.filter(entry => normalize(entry.name) === normalized ||
    entry.aliases?.some(alias => normalize(alias) === normalized));
  const destination = filtered.length === 1 ? filtered[0] : exact.length === 1 ? exact[0] : undefined;

  // Reserve a row per matching category before filling the remaining slots by rank.
  const selected = new Set(normalized && !filter ? [...buckets.values()].map(items => items[0]) : []);
  for (const entry of filtered) {
    if (!guidesOnly && selected.size >= limit) break;
    selected.add(entry);
  }
  const groups = Array.from(buckets, ([title, items]) => ({
    title,
    items: items.filter(entry => selected.has(entry)).map(entry => ({
      ...entry,
      matchedAliases: entry.aliases?.filter(alias => normalized &&
        sides.some(side => normalize(alias).includes(side))),
    })),
  })).filter(group => group.items.length);
  return { groups, shared, total: filtered.length, categories, destination };
}
