import assert from "node:assert/strict";
import { test } from "node:test";
import { compounds } from "./catalog";
import { EVIDENCE_TIERS, type Compound } from "./compound";
import { evidenceCoverage } from "./evidence-coverage";

test("public evidence coverage reconciles the catalog, without exposing editorial diagnostics", () => {
  const coverage = evidenceCoverage(compounds);
  const { catalog, classes, rows } = coverage;
  assert.equal(catalog.recordCount, 125);
  assert.equal(catalog.illustrated, 125);
  assert.equal(classes.length, 15);
  assert.equal(rows.length, 125);
  assert.equal(classes.reduce((n, row) => n + row.recordCount, 0), catalog.recordCount);
  for (const field of ["claimCount", "checkedCount", "recordsWithClaims", "illustrated"] as const) {
    assert.equal(classes.reduce((n, row) => n + row[field], 0), catalog[field]);
  }
  assert.equal(catalog.tiers.length, EVIDENCE_TIERS.length);
  assert.equal(catalog.tiers.find(row => row.tier === "reference")?.claims, 262);
  assert.equal(catalog.tiers.reduce((n, row) => n + row.claims, 0), catalog.claimCount);
  assert.equal(catalog.provenance.reduce((n, row) => n + row.records, 0), catalog.illustrated);
  for (const row of rows) {
    assert.equal(Object.values(row.tiers).reduce((n, count) => n + count, 0), row.claimCount);
    assert.ok(row.checkedCount <= row.claimCount);
    assert.ok(!row.oldestCheck || !row.latestCheck || row.oldestCheck <= row.latestCheck);
  }
  for (const scope of [catalog, ...classes]) {
    for (const tier of scope.tiers) assert.ok(tier.records <= scope.recordCount);
    assert.equal(scope.tiers.reduce((n, tier) => n + tier.claims, 0), scope.claimCount);
  }
  assert.deepEqual(Object.keys(coverage).sort(), ["catalog", "classes", "rows"]);
  assert.deepEqual(Object.keys(rows[0]).sort(), ["checkedCount","claimCount","latestCheck","molecularClass","name","oldestCheck","provenance","slug","tiers"]);
  assert.deepEqual(evidenceCoverage([...compounds].reverse()), coverage);
});

test("placeholders, unnamed and unlinked claims are excluded; a date is not fabricated", () => {
  const base = compounds.find(record => record.slug === "hgh")!;
  const record: Compound = {
    ...base,
    claims: [
      { id: "linked", text: "Test", source: "Test source", url: "https://example.org/test", date: "2026", tier: "clinical", checkedOn: "2026-01-01" },
      { id: "bad-date", text: "Test", source: "Test source", url: "https://example.org/test", date: "2026", tier: "clinical", checkedOn: "2026-02-30" },
      { id: "after", text: "Test", source: "Test source", url: "https://example.org/test", date: "2026", tier: "preclinical", checkedOn: "2027-01-01" },
      { id: "missing", text: "Test", source: "Test source", url: "https://example.org/test", date: "2026", tier: "preclinical" },
      { id: "placeholder", text: "Test", source: "Test source", url: "https://example.org/test", date: "2026", tier: "reference", placeholder: true },
      { id: "unlinked", text: "Test", source: "Test source", date: "2026", tier: "reference" },
      { id: "unnamed", text: "Test", source: " ", url: "https://example.org/test", date: "2026", tier: "reference" },
    ],
    lastReviewed: "2026-12-29",
  };
  const { catalog, rows } = evidenceCoverage([record]);
  assert.equal(catalog.claimCount, 4);
  assert.equal(catalog.checkedCount, 1);
  assert.equal(catalog.oldestCheck, "2026-01-01");
  assert.equal(catalog.latestCheck, "2026-01-01");
  assert.equal(rows[0].tiers.reference, 0);
  assert.equal(rows[0].tiers.clinical, 2);
  assert.equal(rows[0].tiers.preclinical, 2);
  const empty = evidenceCoverage([]);
  assert.equal(empty.catalog.recordCount, 0);
  assert.equal(empty.catalog.oldestCheck, null);
});
