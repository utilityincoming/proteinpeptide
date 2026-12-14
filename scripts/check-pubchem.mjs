// Optional network check. Never changes review dates or catalog data.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { compounds } from "../src/lib/catalog.ts";

const rows = compounds.flatMap(record => record.claims
  .filter(claim => claim.id.endsWith("-pubchem") && !claim.placeholder)
  .map(claim => {
    const cid = claim.url?.match(/^https:\/\/pubchem\.ncbi\.nlm\.nih\.gov\/compound\/(\d+)$/)?.[1];
    assert.ok(cid, claim.id);
    return { record, claim, cid };
  }));
assert.ok(rows.length);
const ids = [...new Set(rows.map(r => r.cid))].join(",");
function query(path) {
  const url = "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/" + ids + "/" + path + "/JSON";
  return JSON.parse(execFileSync("curl", ["-fsSL", "--max-time", "60", url], { encoding: "utf8" }));
}

const properties = query("property/Title,MolecularFormula,MolecularWeight").PropertyTable.Properties;
const synonyms = query("synonyms").InformationList.Information;
const normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const names = {
  calcitonin: "Calcitonin Salmon",
  "hgh-fragment-176-191": "Somatotropin (176-191)",
};
let sequences = 0;
for (const { record, claim, cid } of rows) {
  const item = properties.find(p => String(p.CID) === cid);
  const terms = synonyms.find(p => String(p.CID) === cid)?.Synonym;
  assert.ok(item && terms, claim.id);
  const name = names[record.slug] ?? record.name;
  assert.ok([item.Title, ...terms].some(s => normalize(s) === normalize(name)), claim.id + " name");
  const fields = claim.text.match(/CID (\d+), molecular formula (\w+), molecular weight ([\d.]+) g\/mol\.(?: The sequence recorded there is (.+)\.)?$/);
  assert.ok(fields, claim.id);
  assert.equal(fields[1], cid, claim.id);
  assert.ok(claim.source.includes("CID " + cid + "."), claim.id);
  assert.equal(fields[2], item.MolecularFormula, claim.id);
  assert.equal(Number(fields[3]), Number(item.MolecularWeight), claim.id);
  if (fields[4]) {
    assert.ok(terms.some(s => s.toLowerCase() === fields[4].toLowerCase()), claim.id + " notation");
    sequences++;
  }
}
console.log("Matched", rows.length, "PubChem property claims and", sequences, "residue notations.");
