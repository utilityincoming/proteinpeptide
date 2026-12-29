import assert from "node:assert/strict";
import { test } from "node:test";
import { molecularAtlas } from "./molecular-atlas";
import { chemistryDataset } from "./molecular-chemistry";
import { chemistryCategories, filterChemistry } from "./chemistry-model";

const atlas = molecularAtlas();
const dataset = chemistryDataset(atlas);
const record = (slug: string) => dataset.records.find(item => item.slug === slug)!;
const observations = (slug: string, category: keyof typeof chemistryCategories) => record(slug).observations.filter(item => item.category === category);

test("chemistry projection resolves every position and source from filed atlas records", () => {
  assert.equal(dataset.schemaVersion, 1);
  assert.equal(dataset.recordCount, 125);
  assert.equal(dataset.categories.length, Object.keys(chemistryCategories).length);
  assert.deepEqual(chemistryDataset([...atlas].reverse()), dataset);
  for (const row of dataset.records) {
    const entry = atlas.find(item => item.record.slug === row.slug)!;
    const sourceIds = new Set(row.sources.map(source => source.id));
    assert.equal(sourceIds.size, row.sources.length);
    for (const source of row.sources) {
      const claim = entry.record.claims.find(claim => claim.id === source.id)!;
      assert.equal(claim.tier, "reference");
      assert.equal(claim.url, source.url);
      assert.equal(claim.checkedOn, source.checkedOn);
      assert.ok(!claim.placeholder);
    }
    for (const item of row.observations) {
      assert.ok(sourceIds.has(item.claimId));
      for (const position of item.positions) {
        const track = entry.architecture.tracks.find(track => track.name === position.chain)!;
        assert.ok(position.position >= 1 && position.position <= track.residues.length);
        if (item.format === "token") assert.equal(track.residues[position.position - 1], item.token);
      }
    }
    assert.ok(row.notes.every(note => sourceIds.has(note.claimId)));
  }
  for (const {category, records} of dataset.categories) {
    assert.equal(filterChemistry(dataset.records, category, "", "").length, records);
  }
});

test("distinguish explicit chemistry, topology, annotation scope and the separately attached group", () => {
  assert.equal(observations("insulin", "intra_disulfide").length, 1);
  assert.equal(observations("insulin", "inter_disulfide").length, 2);
  assert.equal(observations("pasireotide", "head_to_tail").length, 1);
  assert.equal(observations("pasireotide", "side_chain").length, 0);
  assert.equal(observations("bremelanotide", "side_chain").length, 1);
  assert.ok(observations("bremelanotide", "terminal").some(item => item.format === "notation" && item.token === "-OH"));
  assert.ok(observations("melanotan-ii", "terminal").some(item => item.format === "notation" && item.token === "-NH2"));
  assert.ok(observations("etelcalcetide", "conjugation").length === 1);
  assert.ok(observations("etelcalcetide", "terminal").some(item => item.token === "-NH2"));
  assert.ok(!observations("etelcalcetide", "terminal").some(item => item.token === "-OH"));
  assert.equal(record("etelcalcetide").residueCount, 7);
  assert.ok(observations("ghrp-2", "nonstandard").some(item => item.token === "D-2-Nal"));
  assert.ok(observations("pegfilgrastim", "conjugation").some(item => item.claimId === "pegfilgrastim-attachment"));
  assert.ok(observations("semaglutide", "conjugation").some(item => item.label.includes("C18 fatty diacid")));
  assert.ok(observations("follistatin", "glycosylation").every(item => item.label.includes("Predicted")));
  assert.equal(observations("adiponectin", "glycosylation").length, 6);
  assert.ok(observations("relaxin-1", "inter_disulfide").every(item => item.label.includes("by similarity")));
  assert.equal(observations("palifermin", "intra_disulfide").length, 0);
  assert.equal(observations("palifermin", "inter_disulfide").length, 0);
  assert.ok(record("palifermin").notes.some(note => note.label.includes("no bond is inferred")));
  assert.ok(filterChemistry(dataset.records, "nonstandard", "", "D-2-Nal").some(item => item.slug === "ghrp-2"));
  assert.deepEqual(filterChemistry(dataset.records, "head_to_tail", "", "insulin"), []);
});
