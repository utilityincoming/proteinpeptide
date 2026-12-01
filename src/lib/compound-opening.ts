import {
  CLASS_META,
  citedClaims,
  groupClaimsByTier,
  type Compound,
  type MarketLabel,
} from "./compound";
import { evidenceSummary } from "./evidence-copy";

const filing: Record<MarketLabel, string> = {
  approved: "The catalog lists it under U.S. approval.",
  discontinued: "The catalog files it under discontinued products.",
  research_use_only: "The catalog lists it as research use only.",
  reference: "The catalog lists it as a reference entry.",
};

const identities: Record<string, string> = {
  hgh: "Human growth hormone (GH1) is cataloged with its recombinant counterpart, somatropin",
  "igf-1": "Insulin-like growth factor 1 (IGF1) is a secreted member of the insulin family",
  tesamorelin: "Tesamorelin is a synthetic analog of human growth hormone-releasing factor, filed in the growth hormone family",
  octreotide: "Octreotide acetate is a cyclic eight-residue somatostatin analog",
  insulin: "Human insulin is the protein product of INS",
  semaglutide: "Semaglutide is cataloged as a metabolic peptide",
  epo: "Erythropoietin is the secreted glycoprotein product of EPO",
  filgrastim: "Filgrastim is cataloged as recombinant granulocyte colony-stimulating factor",
  egf: "Epidermal growth factor is the secreted protein product of EGF",
  follistatin: "Follistatin is the secreted protein product of FST",
  "interferon-alfa": "Interferon alpha-2 is the IFNA2 gene product and a secreted type I interferon",
  "insulin-lispro": "Insulin lispro is a rapid-acting human insulin analog with residues B28 and B29 reversed",
  "insulin-glargine": "Insulin glargine is a metabolic protein listed here under the Lantus SoloStar product record",
  darbepoetin: "Darbepoetin alfa is an erythropoietin-family protein",
  pegfilgrastim: "Pegfilgrastim is a conjugate of filgrastim and monomethoxy polyethylene glycol",
  liraglutide: "Liraglutide is cataloged as a metabolic peptide",
  dulaglutide: "Dulaglutide is a fusion protein containing a GLP-1 analog",
  tirzepatide: "The Mounjaro label identifies tirzepatide as a GIP and GLP-1 receptor agonist",
  leuprolide: "Leuprolide is cataloged as a reproductive-axis peptide",
  oxytocin: "Oxytocin is a nine-residue peptide with a synthetic form described in the Pitocin label",
  "ghrp-2": "GHRP-2 (pralmorelin) is a peptide filed in the growth hormone family",
  hexarelin: "Hexarelin (examorelin) is a peptide filed in the growth hormone family",
  "hgh-fragment-176-191": "Human growth hormone fragment 176–191 is filed in the growth hormone family",
  "igf-1-lr3": "IGF-1 LR3 (Long R3 IGF-1) is cataloged as a protein analog with identity pending verification",
  "igf-1-des": "IGF-1 DES has a proposed identity as IGF-1 lacking the first three mature-chain residues",
  "thymosin-alpha-1": "Thymosin alpha-1 (thymalfasin) is cataloged as a peptide",
  epitalon: "Epitalon is a four-residue peptide",
  dsip: "Delta sleep-inducing peptide (DSIP) is cataloged as a peptide",
};

const boundaries: Record<string, string> = {
  hgh: "Reference and Clinical entries are placeholders pending verification",
  "igf-1": "Clinical evidence is limited to the Increlex approval letter, with separate Reference evidence for protein identity",
  tesamorelin: "Clinical evidence is limited to the EGRIFTA WR label, which also provides Reference identity evidence",
  octreotide: "Clinical evidence is limited to the Sandostatin label, with separate Reference identity evidence",
  insulin: "Clinical evidence is limited to the Humulin R label, with separate Reference evidence for protein identity",
  semaglutide: "Clinical evidence is limited to STEP 1, and the Reference identity as a GLP-1 analog is a placeholder",
  epo: "Clinical evidence is limited to the Epogen label, with separate Reference evidence for protein identity",
  filgrastim: "Clinical evidence is limited to FDA licensure, with separate Reference evidence for the CSF3 protein",
  egf: "Reference evidence covers the EGF protein’s identity and recorded role in cell growth",
  follistatin: "Reference evidence is limited to the UniProtKB record for identity and activin binding",
  "interferon-alfa": "Reference evidence identifies the protein. A product-specific Clinical citation is absent",
  "insulin-lispro": "Clinical evidence is limited to the Humalog indication, with separate Reference identity evidence",
  "insulin-glargine": "Clinical evidence is limited to the Lantus SoloStar label. A separate identity citation and citations for other products are absent",
  darbepoetin: "Clinical evidence is limited to the Aranesp indication, with separate Reference identity evidence",
  pegfilgrastim: "Clinical evidence is limited to the Neulasta indication, with separate Reference identity evidence",
  liraglutide: "Clinical evidence is limited to the Victoza label. A molecular identity citation and a Saxenda citation are absent",
  dulaglutide: "Clinical evidence is limited to the Trulicity indication, with separate Reference identity evidence",
  tirzepatide: "Clinical evidence is limited to the Mounjaro label. A Zepbound citation is absent",
  leuprolide: "Clinical evidence is limited to the Lupron Depot 3.75 mg label. A separate identity citation and citations for other products are absent",
  oxytocin: "Clinical evidence is limited to the Pitocin obstetric indication, with separate Reference identity evidence",
  "bpc-157": "Reference evidence is limited to registry identity and sequence. Preclinical and Clinical citations are absent",
  "tb-500": "Reference evidence is limited to registry identity and the acetylated sequence. Preclinical and Clinical citations are absent",
  "thymosin-alpha-1": "Reference evidence is limited to registry identity. Foreign regulatory and U.S. Clinical citations are absent",
  epitalon: "Reference evidence covers the registry sequence. An aging study is absent from the cited record",
  dsip: "Reference evidence is limited to registry identity and sequence. An animal study is absent from the cited record",
  "mots-c": "Reference evidence is limited to registry identity and sequence. A preclinical study is absent from the cited record",
};

export function compoundOpening(compound: Compound): string {
  if (!citedClaims(compound).length) return "No verified claims on file.";
  const kind = compound.kind;
  const category = compound.molecularClass === "named" ? "" : CLASS_META[compound.molecularClass].label;
  const identity = identities[compound.slug] ?? (
    category
      ? `${compound.name} is a ${kind} filed under ${category}`
      : `${compound.name} is listed in the catalog as a ${kind}`
  );
  const claims = citedClaims(compound);
  const sourced = claims.filter((claim) => !claim.placeholder);
  const dominant = groupClaimsByTier(sourced.length ? sourced : claims)[0];
  const boundary = boundaries[compound.slug];
  const evidence = (boundary?.includes("placeholder") && !claims.some((claim) => claim.placeholder) ? undefined : boundary) ?? (
    !dominant ? "This stub has no cited claims"
      : !sourced.length ? `${dominant.meta.label} identity is a placeholder pending verification`
      : dominant.tier === "reference"
        ? `Reference evidence is limited to identity${dominant.claims.some((claim) => /sequence recorded there/i.test(claim.text)) ? " and sequence" : ""}`
        : `${dominant.meta.label} evidence is limited to the cited record`
  );
  const dates = evidenceSummary(compound);
  // Retain the tier on each date so a registry lookup cannot be mistaken for a clinical source date.
  return `${identity}. ${filing[compound.market]} ${evidence}. ${dates ? `${dates}.` : "Source date unavailable."}`;
}
