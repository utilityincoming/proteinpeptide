import { createHash } from "node:crypto";
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parse } from "node-html-parser";

const phrases = /\b(?:cutting[-‐‑]edge|powerful|clinically proven|may help|revolutionary|state[-‐‑]of[-‐‑]the[-‐‑]art|game[-‐‑]changer)\b/giu;
const sentences = new Intl.Segmenter("en", { granularity: "sentence" });
const blocks = new Set(("address article aside blockquote br button dd div dl dt fieldset figcaption figure footer form " +
  "h1 h2 h3 h4 h5 h6 header hr li main nav ol option p section summary table td th tr ul text title desc").split(" "));
const skip = new Set(["head", "script", "style", "template", "pre", "code"]);
const normalize = text => text.replace(/\s+/gu, " ").trim();

// Keep inline emphasis and links in their sentence, but never join adjacent list items.
export function scan(html) {
  const hits = [];
  let text = "";
  let start = 0;
  let diagramDescription = false;
  function flush() {
    const body = normalize(text);
    text = "";
    if (!body) return;
    const report = (rule, excerpt) => hits.push({ rule, excerpt, body, start });
    for (const m of body.matchAll(phrases)) report("phrase", m[0]);
    for (const m of body.matchAll(/!/g)) report("exclamation", m[0]);
    for (const { segment } of sentences.segment(body)) {
      // An accessible residue list is data. Still check its surrounding prose.
      const prose = diagramDescription ? segment.replace(/^(?:[A-Zα][A-Za-z0-9-]*, ){2,}[A-Zα][A-Za-z0-9-]* in sequence order\./u, "") : segment;
      const words = prose.split(/\s+/u).filter(w => /[\p{L}\p{N}]/u.test(w));
      if (words.length > 40) report(`${words.length} words`, segment.trim());
    }
  }
  function walk(node) {
    if (node.nodeType === 3) {
      if (!text.trim()) start = node.range[0];
      text += node.text;
      return;
    }
    const tag = node.rawTagName?.toLowerCase();
    if (skip.has(tag)) return;
    if (blocks.has(tag)) flush();
    if (tag === "desc") diagramDescription = true;
    for (const child of node.childNodes) walk(child);
    if (blocks.has(tag)) flush();
    if (tag === "desc") diagramDescription = false;
  }
  const root = parse(html);
  walk(root.querySelector("body") ?? root);
  flush();
  return hits;
}

const lineAt = (text, offset) => text.slice(0, offset).split("\n").length;

// Generated values can span templates and data files. Attribute only an unambiguous
// literal and always provide the rendered location for inspection.
export function locate(hit, sources) {
  // Allow JSX inline markup and line wraps between the words of a match.
  for (const needle of [hit.body, hit.excerpt]) {
    if (needle.length < 2) continue;
    const words = needle.split(" ").map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const pattern = new RegExp(words.join("(?:\\s|<[^>\\n]+>)+"), "gu");
    const matches = [];
    for (const [file, source] of sources) {
      for (const m of source.matchAll(pattern)) {
        matches.push(file + ":" + lineAt(source, m.index));
      }
    }
    if (matches.length === 1) return matches[0];
  }
}

function main() {
  const files = globSync(".next/server/app/**/*.html").sort();
  const sources = globSync("src/**/*.{ts,tsx,mdx}").filter(f => !f.endsWith(".test.ts"));
  const index = sources.sort().map(file => [file, readFileSync(file, "utf8")]);
  // Preview checkouts can have timestamps from a different clock. Compare the
  // actual input files across the build when the verifier runs both steps.
  const digest = createHash("sha256").update(JSON.stringify(index)).digest("hex");
  if (process.argv[2] === "--source-hash") {
    console.log(digest);
    return;
  }
  if (!files.length || !existsSync(".next/BUILD_ID")) {
    throw new Error(`Missing production build in ${process.cwd()} (${files.length} HTML files). Run npm run build first.`);
  }
  const built = statSync(".next/BUILD_ID").mtimeMs;
  const expected = process.env.VOICE_SOURCE_HASH;
  if (expected ? expected !== digest : sources.some(f => statSync(f).mtimeMs > built)) {
    throw new Error("Sources changed since the build. Run npm run build before check:voice.");
  }
  let count = 0;
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    for (const hit of scan(html)) {
      const source = locate(hit, index);
      const rendered = file + ":" + lineAt(html, hit.start);
      console.error(`${source ? source + " (" + rendered + ")" : rendered} [${hit.rule}] ${hit.body}`);
      count++;
    }
  }
  console.log(`Checked ${files.length} rendered pages. ${count} voice flags.`);
  if (count) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
