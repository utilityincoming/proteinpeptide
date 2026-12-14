import test from "node:test";
import assert from "node:assert/strict";
import { scan, locate } from "./check-voice.mjs";

test("all prohibited phrases, including mixed case and inline markup", () => {
  const html = "<p>Cutting-edge, POWERFUL, clinically <em>proven</em>, may&nbsp;help, revolutionary, state-of-the-art, game-changer&#33;</p>";
  const hits = scan(html);
  assert.deepEqual(hits.map(h => h.excerpt), [
    "Cutting-edge", "POWERFUL", "clinically proven", "may help",
    "revolutionary", "state-of-the-art", "game-changer", "!",
  ]);
  assert.deepEqual(scan("<p>Powerfully</p><p>May</p><p>help</p>"), []);
});

test("ignore non-copy markup but report quoted titles for editorial review", () => {
  const html = '<!DOCTYPE html><html><head><title>Powerful</title></head><body><script>if (!ok) {}</script><style>p{color:red!important}</style><a href="/powerful">Study</a><p><cite>Unexpected result!</cite></p></body></html>';
  assert.deepEqual(scan(html).map(h => h.body), ["Unexpected result!"]);
});

test("forty words are allowed per sentence, independently of inline links", () => {
  const forty = "Evidence ".repeat(39) + "matters.";
  assert.deepEqual(scan(`<p>${forty} ${forty}</p>`), []);
  assert.equal(scan(`<p><a>New</a> ${forty}</p>`)[0].rule, "41 words");
});

test("identify unique source lines without guessing between duplicate passages", () => {
  const [hit] = scan("<p>Clinically <em>proven</em> result.</p>");
  const source = ["src/example.tsx", "return (\n<p>Clinically\n<em>proven</em> result.</p>)"];
  assert.equal(locate(hit, [source]), "src/example.tsx:2");
  assert.equal(locate(hit, [source, source]), undefined);
});

test("residue lists remain accessible and adjacent prose stays in scope", () => {
  const list = "A, Aib, ".repeat(25) + "αMeLeu in sequence order.";
  const hits = scan(`<svg><desc>${list} ${"Word ".repeat(41)}!</desc></svg>`);
  assert.deepEqual(hits.map(h => h.rule), ["exclamation", "41 words"]);
});
