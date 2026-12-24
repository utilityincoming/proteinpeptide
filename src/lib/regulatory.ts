import { citedClaims, type Compound } from "./compound";

export function regulatoryRecord(record: Compound) {
  const { name, slug, aliases, market, lastReviewed } = record;
  const documents = citedClaims(record).flatMap(claim => {
    if (claim.placeholder) return [];
    const url = claim.locator?.url ?? claim.url;
    if (!url) return [];
    const host = new URL(url).hostname;
    const kind = ["www.accessdata.fda.gov", "www.federalregister.gov"].includes(host) ? "FDA"
      : host === "dailymed.nlm.nih.gov" ? "DailyMed" : null;
    if (!kind) return [];
    return [{ kind, url, source: claim.source, id: claim.id, date: claim.date }];
  });
  return { name, slug, aliases, market, lastReviewed, documents };
}

export type RegulatoryRecord = ReturnType<typeof regulatoryRecord>;

export function filterRegulatory(records: RegulatoryRecord[], query: string, market: string, source: string) {
  const term = query.trim().toLowerCase();
  return records.filter(r =>
    (!market || r.market === market) &&
    (!source || (source === "none" ? !r.documents.length : r.documents.some(d => d.kind === source))) &&
    [r.name, r.slug, ...r.aliases, ...r.documents.map(d => d.source)].some(s => s.toLowerCase().includes(term))
  );
}
