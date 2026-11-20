import assert from "node:assert/strict";
import test from "node:test";
import { getCompound } from "./catalog";
import { groupClaimsByTier, isStub, tiersPresent } from "./compound";

test("a compound with no sourced claims is a stub", () => {
  const empty = {
    slug: "empty",
    name: "Empty",
    aliases: [],
    kind: "protein" as const,
    molecularClass: "metabolic" as const,
    overview: "No claims.",
    claims: [],
  };
  assert.equal(isStub(empty), true);
  assert.deepEqual(tiersPresent(empty), []);
});

test("insulin balances a registry identity with a placeholder clinical line", () => {
  const insulin = getCompound("insulin");
  assert.ok(insulin);
  assert.equal(isStub(insulin), false);
  assert.deepEqual(tiersPresent(insulin), ["reference", "clinical"]);
  const registry = insulin.claims.find((claim) => claim.id === "insulin-uniprot");
  assert.ok(registry);
  assert.equal(registry.placeholder, undefined);
  assert.equal(registry.url, "https://www.uniprot.org/uniprotkb/P01308/entry");
  assert.equal(
    insulin.claims.find((claim) => claim.tier === "clinical")?.placeholder,
    true,
  );
});

test("growth factor and interferon pages are reference monographs, not stubs", () => {
  for (const slug of ["egf", "follistatin", "interferon-alfa"]) {
    const compound = getCompound(slug);
    assert.ok(compound);
    assert.equal(isStub(compound), false);
    assert.deepEqual(tiersPresent(compound), ["reference"]);
  }
});

test("semaglutide cites STEP 1 without a placeholder on that claim", () => {
  const semaglutide = getCompound("semaglutide");
  assert.ok(semaglutide);
  assert.equal(semaglutide.kind, "peptide");
  const step = semaglutide.claims.find((claim) => claim.id === "semaglutide-step1");
  assert.ok(step);
  assert.equal(step.tier, "clinical");
  assert.equal(step.placeholder, undefined);
  assert.equal(step.url, "https://pubmed.ncbi.nlm.nih.gov/33567185/");
});

test("filgrastim is a protein monograph with a UniProt identity line", () => {
  const filgrastim = getCompound("filgrastim");
  assert.ok(filgrastim);
  assert.equal(filgrastim.kind, "protein");
  assert.equal(filgrastim.molecularClass, "hematopoietic");
  const identity = filgrastim.claims.find((claim) => claim.id === "gcsf-uniprot");
  assert.ok(identity);
  assert.equal(identity.url, "https://www.uniprot.org/uniprotkb/P09919/entry");
});

test("octreotide is a peptide in the growth hormone family", () => {
  const octreotide = getCompound("octreotide");
  assert.ok(octreotide);
  assert.equal(octreotide.kind, "peptide");
  assert.equal(octreotide.molecularClass, "growth_hormone_family");
  assert.equal(isStub(octreotide), false);
});

test("HGH is a monograph limited to reference and clinical", () => {
  const hgh = getCompound("hgh");
  assert.ok(hgh);
  assert.equal(isStub(hgh), false);
  assert.deepEqual(tiersPresent(hgh), ["reference", "clinical"]);
  assert.ok(hgh.claims.every((claim) => claim.placeholder === true));
  assert.ok(hgh.claims.every((claim) => claim.source.includes("Placeholder")));
});

test("claims group by tier and sort by source date inside the tier", () => {
  const groups = groupClaimsByTier([
    {
      id: "new-community",
      text: "A 2024 anecdote.",
      tier: "community",
      source: "Forum compilation",
      date: "2024-11-01",
    },
    {
      id: "old-clinical",
      text: "A 2019 trial.",
      tier: "clinical",
      source: "Trial report",
      date: "2019-04-02",
    },
    {
      id: "later-clinical",
      text: "A later trial.",
      tier: "clinical",
      source: "Follow-up report",
      date: "2021-01-15",
    },
    {
      id: "unsourced",
      text: "Dropped.",
      tier: "reference",
      source: "   ",
      date: "2020-01-01",
    },
  ]);

  assert.deepEqual(
    groups.map((group) => group.tier),
    ["clinical", "community"],
  );
  assert.deepEqual(
    groups[0].claims.map((claim) => claim.id),
    ["old-clinical", "later-clinical"],
  );
});
