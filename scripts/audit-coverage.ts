import { compounds } from "../src/lib/catalog";
import { citedClaims } from "../src/lib/compound";
import { provenance } from "../src/lib/provenance";

const rows = compounds.map(record => {
  const claims = citedClaims(record).filter(c => !c.placeholder);
  return {
    slug: record.slug,
    claims: claims.length,
    sources: new Set(claims.map(c => provenance(c).key)).size,
    tiers: new Set(claims.map(c => c.tier)).size,
    checked: claims.filter(c => c.checkedOn).length,
  };
}).sort((a, b) => a.sources - b.sources || a.claims - b.claims || a.slug.localeCompare(b.slug));
console.log(JSON.stringify({
  records: rows.length,
  claims: rows.reduce((sum, r) => sum + r.claims, 0),
  uncheckedClaims: rows.reduce((sum, r) => sum + r.claims - r.checked, 0),
  fullyCheckedRecords: rows.filter(r => r.claims > 0 && r.checked === r.claims).length,
  singleSource: rows.filter(r => r.sources === 1).length,
  singleTier: rows.filter(r => r.tiers === 1).length,
  noPassageChecks: rows.filter(r => !r.checked).length,
  rows,
}, null, 2));
