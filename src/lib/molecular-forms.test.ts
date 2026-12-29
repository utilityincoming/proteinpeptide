import assert from "node:assert/strict";
import { test } from "node:test";
import { molecularAtlas } from "./molecular-atlas";
import { molecularFormDataset } from "./molecular-forms";
import { filterForms, formRelationship } from "./form-model";
import { atlasComparisonPairs } from "./comparison-architecture";

const atlas = molecularAtlas();
const dataset = molecularFormDataset(atlas);
const row = (slug: string) => dataset.records.find(record => record.slug === slug)!;

test("all displayed forms reconcile checked sources, mapped positions, distinct mass claims and catalog counts", () => {
  assert.equal(dataset.recordCount, 125);
  assert.equal(dataset.bases.reduce((sum, basis) => sum + basis.records, 0), 125);
  assert.equal(dataset.records.filter(record => record.mapping).length, 50);
  assert.equal(dataset.records.filter(record => record.mass).length, 54);
  const comparePaths = atlasComparisonPairs().map(pair => "/compare/" + pair.slugs + "#comparative-architecture");
  for (const record of dataset.records) {
    const { record: compound, architecture } = atlas.find(entry => entry.record.slug === record.slug)!;
    const refs = [record.sequenceSource, record.precursor?.source, record.mapping?.source, record.mass?.source, ...record.notes.map(note => note.source)].filter(source => source !== undefined);
    for (const source of refs) {
      const claim = compound.claims.find(claim => claim.id === source.claimId)!;
      assert.equal(claim.tier, "reference");
      assert.equal(source.url, claim.url);
      assert.equal(source.checkedOn, claim.checkedOn);
      assert.ok(!claim.placeholder);
    }
    assert.equal(record.residueCount, record.chains.reduce((sum, chain) => sum + chain.residues, 0));
    if (record.mapping) {
      assert.equal(record.mapping.end - record.mapping.start + 1, record.residueCount);
      assert.equal(record.mapping.precursorCount, record.precursor?.count);
      assert.equal(record.precursor?.kind, "mapped_precursor");
    }
    if (record.mass) {
      assert.equal(record.mass.value, architecture.molecular.weight);
      assert.equal(record.mass.source.claimId, architecture.massClaim?.id);
    }
  }
  assert.equal(dataset.relationships.length, 19);
  for (const relation of dataset.relationships) {
    if (relation.comparisonPath) assert.ok(comparePaths.includes(relation.comparisonPath));
    for (const ref of relation.sources) {
      const claim = atlas.find(entry => entry.record.slug === ref.slug)!.record.claims.find(claim => claim.id === ref.source.claimId)!;
      assert.equal(claim.checkedOn, ref.source.checkedOn);
      assert.equal(claim.url, ref.source.url);
    }
  }
  assert.deepEqual(molecularFormDataset([...atlas].reverse()), dataset);
});

test("do not conflate parent proteins, fragments, attached moieties or independent form records", () => {
  assert.equal(row("hgh").residueCount, 191);
  assert.equal(row("hgh-fragment-176-191").residueCount, 16);
  const fragment = formRelationship(dataset.relationships, "hgh-fragment-176-191", "hgh");
  assert.equal(fragment?.label, "Sequence fragment");
  assert.ok(fragment?.summary.includes("176–191"));
  assert.equal(row("palifermin").precursor?.kind, "parent_protein");
  assert.equal(row("palifermin").precursor?.count, 194);
  assert.equal(row("palifermin").residueCount, 140);
  assert.equal(row("palifermin").mapping, undefined);
  assert.equal(row("becaplermin").precursor?.kind, "parent_protein");
  assert.equal(row("becaplermin").mapping, undefined);
  assert.equal(row("etelcalcetide").residueCount, 7);
  assert.equal(row("etelcalcetide").attachedGroup, "H-Cys-OH");
  assert.ok(row("insulin-detemir").insulinEdits?.some(edit => edit.position === 30 && edit.to === ""));
  assert.notEqual(row("insulin-detemir").mass?.value, row("insulin").mass?.value);
  assert.equal(row("pegfilgrastim").residueCount, row("filgrastim").residueCount);
  assert.equal(row("pegfilgrastim").mass, undefined);
  assert.equal(formRelationship(dataset.relationships, "pegfilgrastim", "filgrastim")?.label, "Conjugated backbone");
  assert.equal(formRelationship(dataset.relationships, "ghk-cu", "insulin"), undefined);
  assert.equal(filterForms(dataset.records, "mature_chain", "", "").length, 50);
  assert.ok(filterForms(dataset.records, "", "", "Parent FGF7 precursor").some(item => item.slug === "palifermin"));
});
