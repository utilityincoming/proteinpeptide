import { normalizeSearch as normalize } from "./search-text";
import type { JumpEntry } from "@/app/quick-jump/route";

const comparisonSeparator = / (?:vs|versus) /;

function studyMatches(entry: JumpEntry, query: string) {
  if (!entry.study) return false;
  const { compound, endpoint, publicationId } = entry.study;
  // An ID is a lookup key. Never match trial numbers against digits in a PMID.
  const id = query.match(/^(?:pmid:? *)?(\d+)$/);
  if (id) return id[1] === publicationId;
  if (publicationId.startsWith("10.") && query.replace(/^(?:doi: *|https?:\/\/doi org\/)/, "") === normalize(publicationId)) return true;
  // Keep a numbered trial together so “STEP 68” cannot match the 68-week endpoint of STEP 1.
  const numbered = normalize(entry.name).match(/^([a-z]+) *(\d+)$/);
  if (numbered) {
    const requested = query.match(/(?:^| )([a-z]+) *(\d+)(?: |$)/);
    if (requested?.[1] === numbered[1] && requested[2] !== numbered[2]) return false;
  }
  const text = normalize([entry.name, compound, entry.terms, endpoint, entry.label].join(" "));
  const words = text.replace(/([a-z])(\d)/g, "$1 $2").split(" ");
  return query.replace(/([a-z])(\d)/g, "$1 $2").split(" ").every(term =>
    /^\d+$/.test(term) ? words.includes(term) : text.includes(term));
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
    if (name.startsWith(term) || (term.length >= 3 && aliases.get(name)?.some(alias => alias.startsWith(term)))) return 1;
    if (name.includes(term)) return 2;
    return Infinity;
  }

  const matches = entries.filter(entry => {
    if (guidesOnly && !entry.question) return false;
    if (!normalized) return true;
    if (entry.study) return sides.length === 1 && studyMatches(entry, normalized);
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
    if (entry.study) return name.startsWith(normalized) ? 1 : 2;
    if (entry.href.startsWith("/compare/")) {
      const score = pairRanks.get(entry);
      if (score !== undefined) return score;
      return name.startsWith(normalized) ? 4 : 5;
    }
    if (name.startsWith(normalized) || entry.aliases?.some(alias => normalize(alias).startsWith(normalized))) return 1;
    return entry.question ? 3 : 2;
  }
  return matches.sort((a, b) => rank(a) - rank(b));
}

function category(entry: JumpEntry) {
  if (entry.label === "Reference page") return "Reference pages";
  if (entry.study) return "Clinical charts";
  if (entry.question) return "Evidence guides";
  if (entry.href.startsWith("/compare/")) return "Comparisons";
  if (entry.href.startsWith("/compounds/")) return "Compounds";
  return "Molecular classes";
}

function exactComparison(entries: JumpEntry[], sides: string[]) {
  if (sides.length !== 2) return;
  const [left, right] = sides.map(side => entries.filter(entry =>
    !entry.study && entry.href.startsWith("/compounds/") &&
    [entry.name, ...(entry.aliases ?? [])].some(name => normalize(name) === side)
  ));
  if (left.length !== 1 || right.length !== 1) return;
  if (left[0] === right[0]) return { shared: left[0] };
  const slugs = [left[0], right[0]].map(entry => entry.href.slice("/compounds/".length)).sort();
  return { href: "/compare/" + slugs.join("-vs-") };
}

// Allow one missing, extra, substituted or transposed letter. Keep identifiers
// and multi-word queries out of spelling suggestions.
function oneEditApart(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  if (a.length !== b.length) {
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
  }
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function spellingSuggestions(entries: JumpEntry[], query: string) {
  const word = /^[a-z]{6,32}$/;
  if (!word.test(query)) return [];
  const close = (name: string) => word.test(name.toLowerCase()) && oneEditApart(query, name.toLowerCase());
  return entries.flatMap(entry => {
    if (entry.study || !entry.href.startsWith("/compounds/")) return [];
    const matchedAliases = entry.aliases?.filter(close);
    return close(entry.name) || matchedAliases?.length ? [{ ...entry, matchedAliases }] : [];
  }).slice(0, 3);
}

export function paletteResults(entries: JumpEntry[], query: string, guidesOnly: boolean,
  { filter = "", limit = 8 } = {}) {
  const normalized = normalize(query);
  const sides = normalized.split(comparisonSeparator);
  const comparison = guidesOnly ? undefined : exactComparison(entries, sides);
  const shared = comparison?.shared;
  const results = shared ? [shared] : jumpResults(entries, query, guidesOnly);
  const buckets = new Map<string, JumpEntry[]>();
  for (const entry of results) {
    const title = category(entry);
    if (!buckets.has(title)) buckets.set(title, []);
    buckets.get(title)!.push(entry);
  }

  const categories = Array.from(buckets, ([title, items]) => ({ title, count: items.length }));
  const filtered = buckets.get(filter) ?? results;
  const exact = filtered.filter(entry => entry.href === comparison?.href || normalize(entry.name) === normalized ||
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
  const suggestions = !results.length && !guidesOnly && !filter
    ? spellingSuggestions(entries, query.trim().toLowerCase()) : [];
  if (suggestions.length) groups.push({ title: "Did you mean?", items: suggestions });
  return { groups, shared, total: filtered.length, categories, destination, suggested: suggestions.length > 0 };
}
