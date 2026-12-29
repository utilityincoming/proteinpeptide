import type { Claim, Compound } from "./compound";

export const registryLabels = {
  uniprot: "UniProtKB",
  cid: "PubChem CID",
  unii: "GSRS UNII",
  pdb: "PDB",
} as const;
export type RegistryKind = keyof typeof registryLabels;
export type RegistryIdentifier = { kind: RegistryKind; value: string; claimId: string; checkedOn: string; scope: string };
type IdentityKey = Pick<RegistryIdentifier, "kind" | "value">;

function checkedIdentifier(claim: Claim): IdentityKey | undefined {
  if (claim.tier !== "reference" || claim.placeholder || !claim.checkedOn || !claim.source.trim() || !claim.url) return;
  let url: URL;
  try { url = new URL(claim.url); } catch { return; }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return;
  const { hostname, pathname } = url;
  const named = (kind: RegistryKind, value: string, pattern: RegExp): IdentityKey | undefined =>
    claim.source.match(pattern)?.[1]?.toUpperCase() === value.toUpperCase() ? {kind, value: value.toUpperCase()} : undefined;
  if (hostname === "pubchem.ncbi.nlm.nih.gov") {
    const id = pathname.match(/^\/compound\/([1-9]\d*)\/?$/)?.[1];
    if (id) return named("cid", id, /\bPubChem CID\s+([1-9]\d*)\b/i);
  }
  if (hostname === "www.uniprot.org" || hostname === "rest.uniprot.org") {
    const id = pathname.match(/^\/uniprotkb\/([A-Z0-9]{6,10}(?:-\d+)?)(?:\/entry|\.(?:txt|tsv|json|fasta))?\/?$/i)?.[1];
    if (id) return named("uniprot", id, /\bUniProtKB\s+([A-Z0-9]{6,10}(?:-\d+)?)\b/i);
  }
  if (hostname === "www.rcsb.org" || hostname === "files.rcsb.org") {
    const id = pathname.match(/^\/(?:structure\/|fasta\/entry\/|download\/)([1-9][A-Z0-9]{3})(?:\/display|\.pdb)?\/?$/i)?.[1];
    if (id) return named("pdb", id, /\bPDB\s+([1-9][A-Z0-9]{3})\b/i);
  }
  if (hostname === "precision.fda.gov" || hostname === "gsrs.ncats.nih.gov") {
    const id = pathname.match(/^\/(?:ginas\/app\/ui|api\/v1)\/substances\/([A-Z0-9]{10}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?$/i)?.[1];
    const unii = claim.source.match(/\bUNII\s+([A-Z0-9]{10})\b/i)?.[1]?.toUpperCase();
    if (id && unii && (id.length !== 10 || id.toUpperCase() === unii)) return {kind:"unii", value:unii};
  }
}

const scopeLabels: Record<RegistryKind, string> = {
  uniprot: "Protein entry (may include precursor)",
  cid: "Filed compound record",
  unii: "Filed substance record",
  pdb: "Structure deposition",
};
const parentProteinRecords = new Set(["palifermin", "becaplermin", "filgrastim", "hgh-fragment-176-191"]);

/** Project only identifiers explicitly named in checked reference sources and supported by their filed URLs. */
export function registryIdentifiers(record: Compound): RegistryIdentifier[] {
  const result = new Map<string, RegistryIdentifier>();
  for (const claim of record.claims) {
    const id = checkedIdentifier(claim);
    if (!id || !claim.checkedOn) continue;
    const key = id.kind + ":" + id.value;
    if (result.has(key)) continue;
    const scope = id.kind === "uniprot" && parentProteinRecords.has(record.slug) ? "Parent protein reference"
      : id.kind === "uniprot" && record.slug === "epo" ? "Native protein reference" : scopeLabels[id.kind];
    result.set(key, {...id, claimId:claim.id, checkedOn:claim.checkedOn, scope});
  }
  return [...result.values()].sort((a,b) => a.kind.localeCompare(b.kind, "en") || a.value.localeCompare(b.value, "en"));
}

/** Explicit prefix requests are exact, including misses; bare identifiers can be resolved when present. */
export function explicitRegistryQuery(query: string): IdentityKey | undefined {
  const match = query.trim().match(/^(uniprot(?:kb)?|(?:pubchem\s+)?cid|(?:gsrs\s+)?unii|(?:rcsb\s+)?pdb)(?:\s*:\s*|\s+)(\S+)$/i);
  if (!match) return;
  const prefix = match[1].toLowerCase();
  const kind = prefix.startsWith("uniprot") ? "uniprot" : prefix.endsWith("cid") ? "cid" : prefix.endsWith("unii") ? "unii" : "pdb";
  return {kind, value:match[2].toUpperCase()};
}
export function matchesRegistryIdentifier(ids: readonly IdentityKey[], query: IdentityKey) {
  return ids.some(id => id.kind === query.kind && id.value === query.value);
}

/** Return a matcher for exact registry lookups; ordinary text retains its existing search behavior. */
export function registryMatcher(entries: readonly { registryIdentifiers?: readonly IdentityKey[] }[], query: string) {
  const explicit = explicitRegistryQuery(query);
  if (explicit) return (entry: { registryIdentifiers?: readonly IdentityKey[] }) =>
    matchesRegistryIdentifier(entry.registryIdentifiers ?? [], explicit);
  const bare = query.trim().toUpperCase();
  if (bare && entries.some(entry => entry.registryIdentifiers?.some(id => id.value === bare))) {
    return (entry: { registryIdentifiers?: readonly IdentityKey[] }) => Boolean(entry.registryIdentifiers?.some(id => id.value === bare));
  }
}
