import type { CatalogEntry, Claim, Compound } from "./compound";

// Fixed date of the catalog metadata audit. A review does not mark every
// passage checked. Individual verified passages carry their own checkedOn.
export const catalogReview = "2026-12-12";

function paper(
  tier: "clinical" | "preclinical",
  pmid: number,
  source: string,
  date: string,
  text: string,
  limitation?: string,
): Claim {
  return {
    id: `pmid-${pmid}`, tier, text, limitation, date,
    source: `${source}. PMID ${pmid}.`,
    url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    checkedOn: catalogReview,
    scope: "Study abstract",
  };
}

function structure(id: string, cid: number, sequence: string, text: string): Claim {
  return {
    id, sequence, text, tier: "reference",
    source: `PubChem CID ${cid}. Registry lookup.`,
    url: `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`,
    checkedOn: catalogReview, date: catalogReview,
  };
}

const ghrpStudy = (name: string) => paper("preclinical", 9096259, "Cheng et al., Life Sciences", "1997",
  `In primary rat pituitary cells, ${name} and growth hormone-releasing factor acted synergistically on growth hormone release.`);

const surpass = paper("clinical", 34170647, "Frías et al., NEJM, SURPASS-2", "2021-06-25",
  "In the open-label SURPASS-2 trial in adults with type 2 diabetes, mean HbA1c declined more in each tirzepatide arm than in the semaglutide arm at 40 weeks.",
  "The comparison covers the regimens and glycemic endpoint studied in SURPASS-2. It cannot rank the compounds for other populations or outcomes.");

const studies: Record<string, Claim[]> = {
  "bpc-157": [
    paper("preclinical", 21030672, "Chang et al., Journal of Applied Physiology", "2010-10-28",
      "BPC-157 increased migration of cultured fibroblasts from rat Achilles tendon."),
    paper("clinical", 34324435, "Lee and Padgett, Alternative Therapies in Health and Medicine", "2021-07",
      "In a retrospective telephone follow-up, 11 of 12 people who received BPC-157 alone reported improvement in knee pain.",
      "The survey lacked a placebo group. Self-reported pain changes cannot establish tendon repair or a causal effect."),
  ],
  "tb-500": [
    paper("preclinical", 22962027, "Esposito et al., Drug Testing and Analysis", "2012-09-07",
      "Mass spectrometry identified Ac-LKKTETQ, the N-acetylated fragment corresponding to residues 17–23 of human thymosin β4, in the tested TB-500 formulation."),
    paper("preclinical", 38382158, "Rahaman et al., Journal of Chromatography B", "2024-02-07",
      "In a fibroblast wound assay, only the metabolite Ac-LKKTE showed significant activity relative to the control.",
      "The result concerns a metabolite in cell culture. It gives no human healing outcome for the intact seven-residue fragment."),
  ],
  "cjc-1295": [
    structure("cjc-1295-sequence", 91971820,
      "Tyr-D-Ala-Asp-Ala-Ile-Phe-Thr-Gln-Ser-Tyr-Arg-Lys-Val-Leu-Ala-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Leu-Ser-Arg-Lys-NH2",
      "The CJC-1295 registry structure carries a maleimidopropionyl group on the side chain of the added C-terminal Lys30."),
    paper("preclinical", 15817669, "Jetté et al., Endocrinology", "2005-04-07",
      "In rats, the two-hour area under the growth hormone curve was four times as large with CJC-1295 as with human GRF(1–29)."),
    paper("clinical", 16352683, "Teichman et al., JCEM", "2005-12-13",
      "In placebo-controlled studies of healthy adults, mean plasma growth hormone rose for at least six days after a single exposure to CJC-1295.",
      "This hormone measurement applies to the long-acting analog studied. It does not establish outcomes for peptides described as “without DAC”."),
  ],
  ipamorelin: [
    paper("preclinical", 9849822, "Raun et al., European Journal of Endocrinology", "1998-11",
      "Ipamorelin stimulated growth hormone release from primary rat pituitary cells."),
    paper("clinical", 25331030, "Beck et al., International Journal of Colorectal Disease", "2014-10-21",
      "After bowel resection, the randomized phase 2 trial found no statistically significant difference in time to the first tolerated solid meal between ipamorelin and placebo (P = 0.15).",
      "The trial assessed postoperative recovery. A nonsignificant difference does not establish equivalence."),
  ],
  "ghrp-2": [
    ghrpStudy("GHRP-2"),
    paper("clinical", 15699539, "Laferrère et al., JCEM", "2005-02",
      "Seven healthy men consumed an average of 35.9% more at a test meal during GHRP-2 exposure than during saline exposure.",
      "One test meal in seven participants cannot establish long-term effects on appetite or body weight."),
  ],
  "ghrp-6": [
    {
      id: "ghrp-6-sequence", tier: "reference", date: "2026-08-11", checkedOn: catalogReview,
      source: "NCATS GSRS, hexapeptide-2, UNII 4H7N4I6X6A. Record last edited.",
      url: "https://gsrs.ncats.nih.gov/api/v1/substances/c8515c21-f339-4a98-a4ea-0d58b4473eba?view=full",
      sequence: "H-His-D-Trp-Ala-Trp-D-Phe-Lys-NH2",
      text: "The GSRS name for GHRP-6 specifies D-tryptophan at position 2 and D-phenylalanine at position 5.",
    },
    ghrpStudy("GHRP-6"),
    paper("clinical", 9509075, "Popovic et al., Clinical Endocrinology", "1998-01",
      "In participants with macroprolactinomas before treatment, the reported mean peak growth hormone response to GHRP-6 was 8 mU/L.",
      "The investigators measured a short-term hormonal response in a specific pituitary disorder. This result gives no clinical outcome for healthy adults."),
  ],
  "melanotan-ii": [
    paper("preclinical", 29812984, "Jain et al., American Journal of Physiology – Endocrinology and Metabolism", "2018-05-29",
      "The transient fall in body temperature seen with Melanotan II in mice was absent in the mast-cell-deficient mice studied."),
    paper("clinical", 8637402, "Dorr et al., Life Sciences", "1996",
      "In a phase 1 pilot, two of three volunteers showed increased pigmentation by reflectance measurements one week after the study exposures ended.",
      "Three volunteers and short follow-up cannot establish long-term safety or the frequency of adverse events."),
  ],
  "aod-9604": [
    structure("aod-9604-sequence", 71300630,
      "H-Tyr-Leu-Arg-Ile-Val-Gln-Cys-Arg-Ser-Val-Glu-Gly-Ser-Cys-Gly-Phe-OH",
      "The AOD-9604 structure contains an intrachain disulfide bridge between Cys7 and Cys14."),
    paper("preclinical", 11713213, "Heffernan et al., Endocrinology", "2001-12",
      "Heffernan and colleagues reported reduced body fat in obese mice exposed to AOD-9604."),
    {
      id: "aod-9604-igf", tier: "clinical", source: "Stier et al., Journal of Endocrinology and Metabolism, 3(1–2), 7–15. Issue date.",
      url: "https://jofem.org/index.php/jofem/article/view/157/194", date: "2013-04-24",
      checkedOn: catalogReview, scope: "Abstract, results",
      text: "A safety report covering six placebo-controlled AOD-9604 trials reported no effect on serum IGF-1 levels.",
      limitation: "The IGF-1 observation cannot establish weight-loss efficacy or rule out other adverse effects.",
    },
  ],
  "igf-1-lr3": [
    {
      id: "lr3-chain-a", tier: "reference", date: "2000-05-23", checkedOn: catalogReview,
      source: "RCSB PDB 3LRI, chain A. Initial release.", url: "https://files.rcsb.org/download/3LRI.pdb",
      scope: "SEQRES and SSBOND records, deposited chain numbering",
      sequence: "Met-Phe-Pro-Ala-Met-Pro-Leu-Ser-Ser-Leu-Phe-Val-Asn-Gly-Pro-Arg-Thr-Leu-Cys-Gly-Ala-Glu-Leu-Val-Asp-Ala-Leu-Gln-Phe-Val-Cys-Gly-Asp-Arg-Gly-Phe-Tyr-Phe-Asn-Lys-Pro-Thr-Gly-Tyr-Gly-Ser-Ser-Ser-Arg-Arg-Ala-Cys-Gln-Thr-Gly-Ile-Val-Asp-Glu-Cys-Cys-Phe-Arg-Ser-Cys-Asp-Leu-Arg-Arg-Leu-Glu-Met-Tyr-Cys-Ala-Pro-Leu-Lys-Pro-Ala-Lys-Ser-Ala",
      text: "PDB 3LRI records three disulfides in chain A, linking cysteines 19–61, 31–74 and 60–65.",
    },
    {
      id: "lr3-variant", tier: "reference", date: "2000-05-23", checkedOn: catalogReview,
      source: "RCSB PDB 3LRI, chain A. Initial release.", url: "https://files.rcsb.org/download/3LRI.pdb",
      scope: "DBREF and SEQADV records. The sequence displayed here is specific to this deposition.",
      text: "After a 13-residue N-terminal extension, the deposit flags two differences from the aligned human IGF-I domain. Arg16 replaces Glu at domain position 3, and Cys52 replaces Pro at domain position 39.",
    },
    paper("preclinical", 7561636, "Conlon et al., Journal of Endocrinology", "1995-08",
      "In guinea pigs, Long R3 IGF-I increased kidney weight relative to body weight without a significant increase in overall weight gain.",
      "The study describes an animal model. Clinical evidence for other IGF-I molecules cannot establish an effect of this analog in humans."),
  ],
  sermorelin: [
    structure("sermorelin-sequence", 16132413,
      "Tyr-Ala-Asp-Ala-Ile-Phe-Thr-Asn-Ser-Tyr-Arg-Lys-Val-Leu-Gly-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Met-Ser-Arg-NH2",
      "Sermorelin corresponds to the amidated 1–29 fragment of human growth hormone-releasing factor."),
    paper("preclinical", 8985668, "Soliman et al., Domestic Animal Endocrinology", "1997-01",
      "Human GRF(1–29)-NH₂ stimulated growth hormone release from cultured bovine anterior pituitary cells."),
    paper("clinical", 8772599, "Thorner et al., Geref International Study Group, JCEM", "1996-03",
      "In an open-label study of children with growth hormone deficiency, mean height velocity rose from 4.1 cm/year at baseline to 7.2 cm/year after 12 months of GHRH(1–29).",
      "The study lacked a parallel control arm. It provides no adult outcome or evidence of current product availability."),
  ],
  tesamorelin: [
    structure("tesamorelin-sequence", 16137828,
      "Tyr-Ala-Asp-Ala-Ile-Phe-Thr-Asn-Ser-Tyr-Arg-Lys-Val-Leu-Gly-Gln-Leu-Ser-Ala-Arg-Lys-Leu-Leu-Gln-Asp-Ile-Met-Ser-Arg-Gln-Gln-Gly-Glu-Ser-Asn-Gln-Glu-Arg-Gly-Ala-Arg-Ala-Arg-Leu-NH2",
      "Tesamorelin carries an N-terminal (3E)-hexenoyl group and ends in leucinamide."),
    paper("preclinical", 38416754, "Chege et al., PLOS ONE", "2024-02-28",
      "A rat study compared antiretroviral therapy with and without tesamorelin across three diets and assessed adiposity at week 24."),
    paper("clinical", 20554713, "Falutz et al., JCEM", "2010-06-16",
      "In two pooled phase 3 trials in adults with HIV and excess abdominal fat, mean visceral fat area at 26 weeks changed by −24 cm² with tesamorelin and +2 cm² with placebo.",
      "The endpoint was visceral fat area on CT in this population. It does not measure general weight-loss efficacy."),
  ],
  semaglutide: [
    structure("semaglutide-identity", 56843331,
      "His-Aib-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Val-Ser-Ser-Tyr-Leu-Glu-Gly-Gln-Ala-Ala-Lys-Glu-Phe-Ile-Ala-Trp-Leu-Val-Arg-Gly-Arg-Gly-OH",
      "Semaglutide carries a C18 diacid through a linker on Lys20 of the 31-residue chain (Lys26 in GLP-1 numbering)."),
    paper("preclinical", 26308095, "Lau et al., Journal of Medicinal Chemistry", "2015-09-11",
      "In the binding experiments, semaglutide had higher albumin affinity than liraglutide."),
    surpass,
  ],
  tirzepatide: [
    structure("tirzepatide-identity", 156588324,
      "Tyr-Aib-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Tyr-Ser-Ile-Aib-Leu-Asp-Lys-Ile-Ala-Gln-Lys-Ala-Phe-Val-Gln-Trp-Leu-Ile-Ala-Gly-Gly-Pro-Ser-Ser-Gly-Ala-Pro-Pro-Pro-Ser-NH2",
      "Tirzepatide carries a C20 fatty diacid through a linker on Lys20 of its amidated chain."),
    paper("preclinical", 30473097, "Coskun et al., Molecular Metabolism", "2018-10-03",
      "LY3298176 (tirzepatide) activated both GIP and GLP-1 receptor signaling in cell assays."),
    surpass,
  ],
  "insulin-aspart": [
    {
      id: "aspart-b28", tier: "reference", date: catalogReview, checkedOn: catalogReview,
      source: "PubChem CID 16132418. Registry lookup.", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132418",
      text: "PubChem identifies insulin aspart as the B28-Asp analog of insulin.",
    },
  ],
  "insulin-glargine": [
    {
      id: "glargine-chain", tier: "reference", date: "2023-07-22", checkedOn: catalogReview,
      source: "DailyMed, Lantus SoloStar, description. SPL version 6.",
      url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3&version=6",
      text: "Relative to human insulin, insulin glargine has glycine in place of asparagine at A21 and two additional arginines at the B-chain C-terminus.",
    },
  ],
  bremelanotide: [
    structure("bremelanotide-sequence", 9941379, "Ac-Nle-Cyclo[Asp-His-D-Phe-Arg-Trp-Lys]-OH",
      "Bremelanotide contains an Asp2–Lys7 lactam ring and ends in a free carboxyl group."),
  ],
  setmelanotide: [
    structure("setmelanotide-sequence", 11993702, "Ac-Arg-Cys-D-Ala-His-D-Phe-Arg-Trp-Cys-NH2",
      "A disulfide bridge links Cys2 and Cys8 in setmelanotide."),
  ],
  afamelanotide: [
    structure("afamelanotide-sequence", 16197727, "Ac-Ser-Tyr-Ser-Nle-Glu-His-D-Phe-Arg-Trp-Gly-Lys-Pro-Val-NH2",
      "The afamelanotide chain contains norleucine at position 4 and D-phenylalanine at position 7."),
  ],
};

export const additions: CatalogEntry[] = [
  {
    slug: "retatrutide", name: "Retatrutide", aliases: ["LY3437943", "LY-3437943"],
    kind: "peptide", molecularClass: "metabolic", part: "research_peptides", market: "research_use_only",
    overview: "Retatrutide · Registry structure, receptor assays and a phase 2 study.",
    claims: [
      {
        id: "retatrutide-identity", tier: "reference", date: "2026-08-11", checkedOn: catalogReview,
        source: "NCATS GSRS, retatrutide, UNII NOP2Y096GV. Record last edited.",
        url: "https://gsrs.ncats.nih.gov/api/v1/substances/52f7c547-14ed-454d-9bc2-c9137d0b5922?view=full",
        scope: "Systematic name and protein subunit 1. αMeLeu denotes α-methylleucine.",
        sequence: "Tyr-Aib-Gln-Gly-Thr-Phe-Thr-Ser-Asp-Tyr-Ser-Ile-αMeLeu-Leu-Asp-Lys-Lys-Ala-Gln-Aib-Ala-Phe-Ile-Glu-Tyr-Leu-Leu-Glu-Gly-Gly-Pro-Ser-Ser-Gly-Ala-Pro-Pro-Pro-Ser-NH2",
        text: "The GSRS systematic name places the fatty diacid linker on the second of two adjacent lysines, Lys17.",
      },
      paper("preclinical", 35985340, "Coskun et al., Cell Metabolism", "2022-08-18",
        "In vitro, LY3437943 showed greater activity at the GIP receptor than at either the GLP-1 or glucagon receptor."),
      paper("clinical", 37366315, "Jastreboff et al., NEJM", "2023-06-26",
        "In a phase 2 trial of 338 adults, estimated mean body weight changes at week 24 ranged from −7.2% to −17.5% across retatrutide groups, compared with −1.6% for placebo.",
        "The trial compared retatrutide with placebo. It does not establish superiority to semaglutide or tirzepatide."),
    ],
  },
  {
    slug: "ghk-cu", name: "GHK-Cu", aliases: ["Copper tripeptide", "Gly-His-Lys-Cu(II)", "Copper tripeptide-1"],
    kind: "peptide", molecularClass: "named", part: "research_peptides", market: "research_use_only",
    overview: "GHK-Cu · Copper complex identity, fibroblast experiments and human skin studies.",
    claims: [
      structure("ghk-cu-identity", 139035031, "Gly-His-Lys",
        "GHK-Cu is a complex of copper(II) with the tripeptide glycyl-L-histidyl-L-lysine."),
      paper("preclinical", 3169264, "Maquart et al., FEBS Letters", "1988-10",
        "GHK-Cu stimulated collagen synthesis in fibroblast cultures."),
      paper("clinical", 17147644, "Mulder et al., Wound Repair and Regeneration", "1994-10",
        "A randomized study of diabetic neuropathic ulcers reported greater median plantar ulcer area closure with a GHK-Cu gel than with vehicle under standardized wound care."),
      paper("clinical", 16847171, "Miller et al., Archives of Facial Plastic Surgery", "2006-07",
        "In a randomized study with 13 completers after laser resurfacing, blinded observers found no significant difference in time to resolution of redness with a GHK-Cu skin regimen.",
        "This small study concerned redness after a specific procedure. The fibroblast finding alone cannot establish a cosmetic effect in people."),
    ],
  },
];

export function reviewEntry(entry: CatalogEntry): Compound {
  const extra = studies[entry.slug] ?? [];
  const claims = [...entry.claims, ...extra];
  return { ...entry, claims, lastReviewed: entry.lastReviewed ?? catalogReview };
}
