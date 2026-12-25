import assert from "node:assert/strict";
import test from "node:test";
import { correctionNotice } from "./correction-notices";
import { nullResultClaim, nullResultSections } from "./null-results";

const entries = nullResultSections.flatMap(section => section.entries);

test("null results cite checked clinical claims with stated limits", () => {
  assert.equal(new Set(entries.map(e => e.id)).size, entries.length);
  for (const entry of entries) for (const study of entry.studies) {
    const { claim } = nullResultClaim(entry.compound, study.claim);
    assert.equal(claim.tier, "clinical", claim.id);
    assert.ok(claim.checkedOn && claim.limitation && !claim.placeholder, claim.id);
    assert.ok(study.rows.length);
  }
  assert.throws(() => nullResultClaim("ll-37", "missing"));
});

test("null result figures agree with the filed claims and corrections", () => {
  const shown = (id: string) => {
    const entry = entries.find(e => e.studies.some(s => s.claim === id))!;
    const study = entry.studies.find(s => s.claim === id)!;
    return { text: nullResultClaim(entry.compound, id).claim.text, rows: JSON.stringify(study.rows) + study.name };
  };
  for (const [id, figures] of Object.entries({
    "pmid-23327199": ["26.0%", "35.0%", "0.74"],
    "pmid-39814420": ["23.4%", "24.1%", "1,089"],
    "pmid-19880844": ["4,038", "101", "53", "1.92", "1.38 to 2.68"],
    "pmid-28910237": ["11.4%", "12.2%"],
    "pmid-31397969": ["190 women", "0.0975", "0.0257"],
    "pmid-25331030": ["0.15"],
  })) {
    const { text, rows } = shown(id);
    for (const figure of figures) assert.ok(text.includes(figure) && rows.includes(figure), id + " " + figure);
  }
  assert.match(correctionNotice("39814420")!.detail!, /0\.97 .*0\.76 to 1\.24/);
  assert.match(shown("pmid-39814420").rows, /0\.97 .*0\.76 to 1\.24/);
});
