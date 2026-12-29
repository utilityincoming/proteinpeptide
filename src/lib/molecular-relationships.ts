import type { Compound } from "./compound";
import { architectureFor } from "./molecular-architecture";

export const relationshipKinds = {
  fragment: "Sequence fragment",
  variant: "Compared backbone variant",
  conjugate: "Conjugated backbone",
  terminal: "Terminal chemistry",
  assembly: "Assembly subunits",
  shared: "Shared molecular reference",
} as const;
type Kind = keyof typeof relationshipKinds;
type Tracks = readonly (readonly string[])[];
type Check = (a: Tracks, b: Tracks) => boolean;
type Evidence = readonly [slug: string, claimId: string, excerpt: string];
type Spec = { from: string; to: string; kind: Kind; summary: string; evidence: readonly Evidence[]; check?: Check };
const same = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((v,i) => v === b[i]);
const single = (check: (a: readonly string[], b: readonly string[]) => boolean): Check =>
  (a,b) => a.length === 1 && b.length === 1 && check(a[0],b[0]);
const differences = (a: readonly string[], b: readonly string[]) => a.flatMap((v,i) => v !== b[i] ? [i+1] : []);
const changes = (a: readonly string[], b: readonly string[], positions: readonly number[]) =>
  a.length === b.length && differences(a,b).join(",") === positions.join(",");
const replace = (a: readonly string[], edits: Readonly<Record<number,string>>) => a.map((v,i) => edits[i+1] ?? v);
const insulin = (to: string, claimId: string, excerpt: string, summary: string,
  expected: (a: Tracks) => Tracks, kind: Kind = "variant"): Spec => ({
    from: "insulin", to, kind, summary, evidence: [[to,claimId,excerpt]],
    check: (a,b) => a.length === 2 && b.length === 2 && a[0].length === 21 && a[1].length === 30 && a[0][20] === "N" && a[1][2] === "N" && a[1][27] === "P" && a[1][28] === "K" && a[1][29] === "T" && expected(a).every((t,i) => same(t,b[i])),
});
const specs: readonly Spec[] = [
  {from:"hgh",to:"hgh-fragment-176-191",kind:"fragment",summary:"The filed fragment matches positions 176–191 of the 191-residue mature human growth hormone chain.",evidence:[["hgh-fragment-176-191","hgh-fragment-176-191-sequence","Residues 176–191 of mature human somatotropin"]],check:single((a,b)=>a.length===191 && same(a.slice(175),b))},
  {from:"hgh-fragment-176-191",to:"aod-9604",kind:"variant",summary:"The displayed 16-position backbones differ at position 1 (Phe versus Tyr); positions 2–16 match.",evidence:[["aod-9604","aod-9604-sequence","intrachain disulfide bridge"]],check:single((a,b)=>a.length===16 && a[0]==="F" && b[0]==="Y" && changes(a,b,[1]))},
  {from:"igf-1",to:"igf-1-des",kind:"fragment",summary:"The filed 67-residue human chain matches positions 4–70 of mature human IGF-I.",evidence:[["igf-1-des","igf-1-des-sequence","67-residue human chain"]],check:single((a,b)=>a.length===70 && same(a.slice(3),b))},
  {from:"igf-1",to:"igf-1-lr3",kind:"variant",summary:"Deposited PDB 3LRI has a 13-residue N-terminal extension and two differences in the aligned IGF-I domain (positions 3 and 39).",evidence:[["igf-1-lr3","lr3-variant","13-residue N-terminal extension"],["igf-1-lr3","lr3-variant","Cys52 replaces Pro at domain position 39"]],check:single((a,b)=>a.length===70 && b.length===83 && b[15]==="R" && b[51]==="C" && changes(a,b.slice(13),[3,39]))},
  insulin("insulin-lispro","insulin-lispro-identity","positions B28 and B29 are reversed","B28 and B29 are reversed relative to mature human insulin.",a=>[a[0],replace(a[1],{28:"K",29:"P"})]),
  insulin("insulin-aspart","aspart-b28","B28-Asp analog","Asp replaces Pro at B28.",a=>[a[0],replace(a[1],{28:"D"})]),
  insulin("insulin-glargine","glargine-chain","two additional arginines","Gly replaces Asn at A21; Arg is added at B31 and B32.",a=>[replace(a[0],{21:"G"}),[...a[1],"R","R"]]),
  insulin("insulin-glulisine","glulisine-backbone","Lys at B3 instead of Asn and Glu at B29 instead of Lys","Lys replaces Asn at B3; Glu replaces Lys at B29.",a=>[a[0],replace(a[1],{3:"K",29:"E"})]),
  insulin("insulin-detemir","detemir-backbone","loss of Thr at B30 and attachment of a C14 fatty acid at B29","B30 Thr is absent; the label describes a C14 fatty acid attached at B29.",a=>[a[0],a[1].slice(0,29)],"conjugate"),
  insulin("insulin-degludec","degludec-backbone","C16 diacid linked through gamma-glutamate to B29 Lys","B30 Thr is absent; a C16 diacid is linked through gamma-glutamate to B29 Lys.",a=>[a[0],a[1].slice(0,29)],"conjugate"),
  {from:"parathyroid-hormone",to:"teriparatide",kind:"fragment",summary:"The 34-residue filed peptide matches positions 1–34 of mature human parathyroid hormone.",evidence:[["teriparatide","teriparatide-backbone","not the complete parent hormone"]],check:single((a,b)=>a.length===84 && same(a.slice(0,34),b))},
  {from:"epo",to:"darbepoetin",kind:"variant",summary:"Both displayed chains have 165 residues, with five backbone substitutions; this does not establish glycan occupancy.",evidence:[["darbepoetin","darbepoetin-backbone","five backbone substitutions relative to epoetin"]],check:single((a,b)=>a.length===165 && b.length===165 && differences(a,b).length===5)},
  {from:"filgrastim",to:"pegfilgrastim",kind:"conjugate",summary:"The 175-residue protein backbones match; the label describes covalent PEG attachment at the N-terminal methionine.",evidence:[["pegfilgrastim","pegfilgrastim-attachment","terminal methionine of the 175-residue filgrastim backbone"]],check:single((a,b)=>a.length===175 && a[0]==="M" && same(a,b))},
  {from:"melanotan-ii",to:"bremelanotide",kind:"terminal",summary:"The seven displayed backbone positions match; the filed C-termini differ (amide versus free carboxyl group).",evidence:[["melanotan-ii","melanotan-ii-pubchem","Lys]-NH2"],["bremelanotide","bremelanotide-sequence","ends in a free carboxyl group"]],check:single((a,b)=>a.length===7 && same(a,b))},
  {from:"hemoglobin-alpha",to:"hemoglobin-beta",kind:"assembly",summary:"Adult hemoglobin A contains two alpha chains and two beta chains; these are separate subunit records, not interchangeable isoforms.",evidence:[["hemoglobin-alpha","hemoglobin-alpha-uniprot","two alpha chains and two beta chains"],["hemoglobin-beta","hemoglobin-beta-uniprot","part of adult hemoglobin A"]]},
  {from:"ferritin-heavy",to:"ferritin-light",kind:"assembly",summary:"Heavy and light chains can assemble into a 24-subunit ferritin shell; their relative abundance varies by tissue.",evidence:[["ferritin-heavy","ferritin-heavy-uniprot","shell of 24 subunits"],["ferritin-light","ferritin-light-uniprot","varies by tissue"]]},
  {from:"sermorelin",to:"tesamorelin",kind:"shared",summary:"Both refer to human growth hormone-releasing factor (GRF): an amidated 1–29 fragment and a modified 44-residue sequence, respectively.",evidence:[["sermorelin","sermorelin-sequence","amidated 1–29 fragment"],["tesamorelin","tesamorelin-identity","44-residue sequence of human GRF"]]},
  {from:"octreotide",to:"lanreotide",kind:"shared",summary:"Both are cyclic eight-residue peptides described in relation to somatostatin; the shared reference does not establish direct descent.",evidence:[["octreotide","octreotide-identity","cyclic octapeptide whose actions mimic somatostatin"],["lanreotide","lanreotide-somatuline-structure","cyclic somatostatin analog containing 8 residues"]]},
  {from:"liraglutide",to:"semaglutide",kind:"shared",summary:"Both filed chains carry modifications at Lys20 (Lys26 in GLP-1 numbering), with distinct lipid attachments.",evidence:[["liraglutide","liraglutide-identity","palmitoyl group through a glutamic acid linker"],["semaglutide","semaglutide-identity","C18 diacid through a linker"],["liraglutide","liraglutide-identity","Lys26 in GLP-1 numbering"],["semaglutide","semaglutide-identity","Lys26 in GLP-1 numbering"]]},
];

type Source = { slug: string; name: string; claimId: string; checkedOn: string };
export type MolecularRelationship = { id: string; from: {slug:string;name:string}; to: {slug:string;name:string}; kind: Kind; summary: string; sources: Source[] };
/** Resolve only explicit relationships against the existing checked catalog, never by class membership. */
export function molecularRelationshipReport(records: readonly Compound[]) {
  const bySlug = new Map(records.map(r=>[r.slug,r]));
  const relationships: MolecularRelationship[] = [];
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const spec of specs) {
    const id = spec.from + "--" + spec.to;
    const key = [spec.from,spec.to].sort().join("--");
    const from = bySlug.get(spec.from), to = bySlug.get(spec.to);
    const a = from && architectureFor(from), b = to && architectureFor(to);
    if (!from || !to || !a || !b || from===to || seen.has(key)) { errors.push(id+": unresolved or duplicate endpoints"); continue; }
    seen.add(key);
    const evidence: readonly Evidence[] = [[from.slug,a.sequenceClaimId,""],[to.slug,b.sequenceClaimId,""],...spec.evidence];
    const refs = new Map<string,Source>();
    let invalid = false;
    for (const [slug,claimId,excerpt] of evidence) {
      const record = bySlug.get(slug);
      const claim = record?.claims.find(c=>c.id===claimId);
      if (!record || !claim || (slug!==from.slug && slug!==to.slug) || claim.tier!=="reference" || claim.placeholder || !claim.checkedOn ||
        !claim.url?.startsWith("https://") || !(claim.locator?.url ?? claim.url)?.startsWith("https://") || !claim.text.includes(excerpt)) {
        errors.push(id+": missing or changed reference "+slug+"#"+claimId); invalid=true; continue;
      }
      refs.set(slug+"#"+claimId,{slug,name:record.name,claimId,checkedOn:claim.checkedOn});
    }
    if (spec.check && !spec.check(a.tracks.map(t=>t.residues),b.tracks.map(t=>t.residues))) {
      errors.push(id+": displayed sequence relationship changed"); invalid=true;
    }
    if (!invalid) relationships.push({id,from:{slug:from.slug,name:from.name},to:{slug:to.slug,name:to.name},kind:spec.kind,summary:spec.summary,sources:[...refs.values()]});
  }
  return { relationships, errors };
}
