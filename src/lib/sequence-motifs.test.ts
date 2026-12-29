import assert from "node:assert/strict";
import { test } from "node:test";
import { molecularAtlas } from "./molecular-atlas";
import { motifMatches } from "./atlas-filter";
import { motifOccurrences, sharedMotifs, type MotifRecord } from "./sequence-motifs";

const entries = molecularAtlas().map(item => item.index);
test("catalog motif discovery matches the existing exact atlas search and includes HGH's filed fragment", () => {
  assert.equal(entries.length, 125);
  const hgh = entries.find(entry => entry.slug === "hgh")!;
  const motifs = sharedMotifs(entries, hgh.slug, 0, 6);
  assert.ok(motifs.length > 0);
  assert.equal(new Set(motifs.map(motif => motif.query)).size, motifs.length);
  let sharedFragment = false;
  for (const motif of motifs) {
    assert.equal(motif.query.split(" ").length, 6);
    assert.deepEqual(motif.positions, motifMatches(hgh, motif.query));
    const hits = motifOccurrences(entries, motif.query, hgh.slug);
    assert.equal(hits.length, motif.otherRecords);
    assert.ok(hits.every(hit => hit.entry.slug !== hgh.slug && hit.positions.length > 0));
    if (hits.some(hit => hit.entry.slug === "hgh-fragment-176-191")) sharedFragment = true;
  }
  assert.ok(sharedFragment);
  assert.ok(motifs.every((motif, i) => !i || motifs[i - 1].otherRecords >= motif.otherRecords));
  const insulin = entries.find(entry => entry.slug === "insulin")!;
  for (const motif of sharedMotifs(entries, insulin.slug, 1, 8)) {
    assert.equal(motif.otherRecords, motifOccurrences(entries, motif.query, insulin.slug).length);
    assert.ok(motif.positions.every(position => position.track === insulin.tracks[1].name));
  }
});

function record(slug: string, tracks: string[][], circular = false): MotifRecord {
  return { slug, tracks: tracks.map((residues, i) => ({ name: "Chain " + i, residues })), topologies: circular ? ["head_to_tail"] : ["unannotated"] };
}

test("whole tokens, repeated occurrences, chain boundaries and filed ring closure", () => {
  const source = record("source", [["A", "D-2-Nal", "L", "G"]], true);
  const target = record("target", [["G", "A", "D-2-Nal", "L", "G", "A", "D-2-Nal"]]);
  const split = record("split", [["G", "A"], ["D-2-Nal", "L"]]);
  const analog = record("analog", [["G", "A", "2-Nal", "L"]]);
  const catalog = [source, target, split, analog];
  const wrap = sharedMotifs(catalog, "source", 0, 3).find(motif => motif.query === "G A D-2-NAL")!;
  assert.equal(wrap.otherRecords, 1);
  assert.deepEqual(wrap.positions, [{ track: "Chain 0", start: 4, end: 2, wraps: true }]);
  const matches = motifOccurrences(catalog, wrap.query, "source");
  assert.equal(matches.length, 1);
  assert.equal(matches[0].entry.slug, "target");
  assert.deepEqual(matches[0].positions.map(position => position.start), [1, 5]);
  assert.ok(!sharedMotifs([record("source", [["A", "D-2-Nal", "L", "G"]]), target], "source", 0, 3).some(motif => motif.query === wrap.query));
  assert.deepEqual(sharedMotifs(catalog, "source", 0, 5), []);
  assert.deepEqual(sharedMotifs(catalog, "source", 1, 3), []);
  assert.deepEqual(sharedMotifs(catalog, "missing", 0, 3), []);
  assert.deepEqual(sharedMotifs(catalog, "source", 0, 2), []);
  assert.deepEqual(sharedMotifs(catalog, "source", 0, 9), []);
});
