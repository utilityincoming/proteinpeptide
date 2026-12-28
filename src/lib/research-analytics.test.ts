import assert from "node:assert/strict";
import test from "node:test";
import { architectureReference, discoveryClick, disclosureOpen, sectionJump } from "./research-analytics";

const origin = "https://proteinpeptide.com";
const compound = "/compounds/semaglutide";
const trial = "/trials/surpass-2";
const pair = "/compare/semaglutide-vs-tirzepatide";
const guide = "/topics/glp-1-agonists";

test("discovery activations classify the curated pathways without sending URLs or slugs", () => {
  for (const [path, href, placement, from, to] of [
    [compound, trial, "preview", "compound", "trial"],
    [compound, guide, "expanded", "compound", "guide"],
    [compound, pair, "preview", "compound", "pair"],
    [trial, guide, "preview", "trial", "guide"],
    [trial, pair, "expanded", "trial", "pair"],
    [pair, trial, "preview", "pair", "trial"],
    [trial, compound + "#claim-private", "trial_record", "trial", "compound"],
    [guide, compound + "#clinical-chart", "guide_chart", "guide", "compound"],
    [guide, trial, "guide_trial", "guide", "trial"],
    [guide, pair, "guide_comparison", "guide", "pair"],
    [compound, "/topics", "guide_index", "compound", "guide_index"],
  ]) {
    assert.deepEqual(discoveryClick(path, origin, origin + href, placement), {
      name: "research_discovery_click", properties: { from_type: from, to_type: to, placement },
    });
  }
  assert.deepEqual(discoveryClick(compound, origin, trial + "?q=private#secret", "preview"), {
    name: "research_discovery_click", properties: { from_type: "compound", to_type: "trial", placement: "preview" },
  });
});

test("unknown, external, unrelated, and invalid discovery activations are excluded", () => {
  for (const [path, href, placement] of [
    [compound, "https://elsewhere.test/trials/surpass-2", "preview"],
    [compound, "javascript:alert(1)", "preview"],
    [compound, "//", "preview"],
    [compound, compound, "preview"],
    [compound, "/compounds/private", "preview"],
    [compound, trial, "unapproved"],
    [guide, trial, "preview"],
    [guide, compound + "#private", "guide_chart"],
    [trial, compound, "trial_record"],
    ["/search", trial, "preview"],
    [compound, "/trials/search/extra", "preview"],
  ]) assert.equal(discoveryClick(path, origin, href, placement), undefined);
});

test("architecture and navigation activations use approved section and reference categories only", () => {
  assert.deepEqual(sectionJump(compound, origin, compound + "#architecture"), {
    name: "research_section_jump", properties: { page_type: "compound", section: "structure" },
  });
  assert.deepEqual(sectionJump(compound, origin, compound + "#clinical-chart")?.properties.section, "study_chart");
  assert.equal(sectionJump(compound, origin, compound + "#private"), undefined);
  assert.equal(sectionJump(compound, origin, "/compounds/tirzepatide#architecture"), undefined);
  assert.equal(sectionJump(trial, origin, trial + "#architecture"), undefined);
  assert.deepEqual(architectureReference(compound, origin, compound + "#claim-sensitive", "feature"), {
    name: "research_architecture_reference", properties: { page_type: "compound", reference_type: "feature" },
  });
  assert.equal(architectureReference(compound, origin, compound + "#claim-sensitive", "private"), undefined);
  assert.equal(architectureReference(compound, origin, "https://elsewhere.test" + compound + "#claim-x", "mass"), undefined);
});

test("only opened research disclosures increment the event", () => {
  assert.deepEqual(disclosureOpen(compound, "architecture_sequence", true), {
    name: "research_disclosure_open", properties: { page_type: "compound", disclosure: "architecture_sequence" },
  });
  assert.deepEqual(disclosureOpen(pair, "discovery_more", true)?.properties.disclosure, "discovery_more");
  assert.equal(disclosureOpen(compound, "architecture_sequence", false), undefined);
  assert.equal(disclosureOpen(trial, "architecture_sequence", true), undefined);
  assert.equal(disclosureOpen(guide, "discovery_more", true), undefined);
  assert.equal(disclosureOpen(compound, "private", true), undefined);
});
