// Offline-only inspection of the remaining-catalog archive. Never import in a page or bundle.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
const manifest = JSON.parse(readFileSync(new URL("../docs/architecture-review/remaining.json", import.meta.url),"utf8"));
const rows = manifest.records;
assert.equal(new Set(rows.map(r=>r.slug)).size,rows.length);
assert.equal(manifest.published + rows.length,manifest.catalog);
const esc = s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function seq(s) { assert.match(s,/^[ACDEFGHIKLMNPQRSTVWY]+$/); return esc(s.match(/.{1,10}/g).join(" ")); }
for(const r of rows){
  assert.equal(r.publicArchitecture,false);
  assert.ok(r.blocker && r.source);
  for(const c of r.chains??[]){seq(c.sequence); if(c.start!==undefined)assert.equal(c.sequence.length,c.end-c.start+1);}
  for(const b of r.candidateLinks??[]){const s=r.chains[0].sequence;assert.equal(s[b.matureStart-1],"C");assert.equal(s[b.matureEnd-1],"C");}
}
const cards=rows.map(r=>`<article><small>${esc(r.stage)}</small><h2>${esc(r.name)}</h2><p>${esc(r.blocker)}</p><a href="${esc(r.source)}">Source lead</a>${(r.chains??[]).map((c,i)=>`<h3>Chain ${i+1} · ${c.sequence.length} residues${c.start!==undefined?` · source positions ${c.start}–${c.end}`:""}</h3><pre>${seq(c.sequence)}</pre>`).join("")}${r.notation?`<pre>${esc(r.notation)}</pre>`:""}${r.referencePrecursor?`<h3>Reference precursor, not mature form</h3><pre>${seq(r.referencePrecursor)}</pre>`:""}${r.candidateLinks?.length?`<p>Candidate links: ${esc(r.candidateLinks.map(b=>`${b.matureStart}–${b.matureEnd}`).join(", "))}</p>`:""}</article>`).join("");
const dest=join(mkdtempSync(join(tmpdir(),"proteinpeptide-review-")),"index.html");
writeFileSync(dest,`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Remaining architecture review</title><style>body{font:16px/1.55 system-ui;color:#142735;background:#edf3f6;margin:0}main{max-width:1100px;margin:auto;padding:24px}h1,h2{font-family:Georgia,serif}article{border-top:1px solid #a6b7c4;padding:18px 0}small{color:#426474;font-weight:600}pre{font:14px/1.7 monospace;white-space:pre-wrap;overflow-wrap:anywhere;background:white;padding:12px}a{color:#125870}h3{font-size:15px}</style><main><h1>Remaining architecture review</h1><p>${rows.length} development records; none are public architecture. Reference sequences and candidate links need editorial review.</p>${cards}</main></html>`);
console.log("Validated",rows.length,"offline review records:",dest);
