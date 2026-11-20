import assert from "node:assert/strict";
import test from "node:test";
import { getCompound } from "./catalog";
import { groupClaimsByTier, isStub, tiersPresent } from "./compound";

test("a compound with no sourced claims is a stub", () => {
  const insulin = getCompound("insulin");
  assert.ok(insulin);
  assert.equal(isStub(insulin), true);
  assert.deepEqual(tiersPresent(insulin), []);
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
