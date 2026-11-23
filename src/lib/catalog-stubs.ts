import type { Claim, Compound, MarketLabel, MolecularClass } from "./compound";

const STUB_OVERVIEW: Record<MarketLabel, string> = {
  approved:
    "An approved medicine whose write-up here is not finished yet. The approval is a filing fact, not something this page has sourced — so read the blank entry as work still pending, not as any doubt about the drug.",
  discontinued:
    "A medicine that was approved and later pulled from the market, though it is still looked up under its old name. The write-up here is not finished yet, so the page holds the name and little else.",
  research_use_only:
    "This name is sold and discussed as a research-use-only compound, never approved as a medicine. Claims about these peptides tend to run well ahead of the evidence, so the page stays bare until a specific source can be cited. A popular name is not a proven one.",
  reference:
    "This page records the name only. No claim here has a named source, so nothing on the entry is offered as established.",
};

function stub(entry: {
  slug: string;
  name: string;
  aliases?: string[];
  kind: Compound["kind"];
  molecularClass: MolecularClass;
  part: Compound["part"];
  market: MarketLabel;
}): Compound {
  return {
    aliases: entry.aliases ?? [],
    overview: STUB_OVERVIEW[entry.market],
    claims: [],
    ...entry,
  };
}

const RESEARCH_MONOGRAPHS: Record<string, { overview: string; claim: Claim }> = {
  "cjc-1295": {
    overview:
      "CJC-1295 is a synthetic analog of growth-hormone-releasing hormone (GHRH), designed to persist far longer than the natural signal. It is sold for research use only and is not an approved medicine; the line below is registry identity, not evidence of an effect in people.",
    claim: {
      id: "cjc-1295-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 91971820, molecular formula C165H269N47O46, molecular weight 3647.2 g/mol.",
      source: "PubChem CID 91971820. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/91971820",
    },
  },
  "ipamorelin": {
    overview:
      "Ipamorelin is a small synthetic peptide in the growth-hormone-secretagogue group — the same “tell the pituitary to release GH” family as the GHRPs. Sold for research use only, not approved as a drug; the entry below is registry identity only.",
    claim: {
      id: "ipamorelin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 9831659, molecular formula C38H49N9O5, molecular weight 711.9 g/mol. The sequence recorded there is Aib-His-D-2-Nal-D-Phe-Lys-NH2.",
      source: "PubChem CID 9831659. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/9831659",
    },
  },
  "ghrp-2": {
    overview:
      "GHRP-2 (pralmorelin) is a growth-hormone-releasing peptide, one of the ghrelin-receptor agonists studied for their effect on GH release. Sold for research use only; the line below records its registry identity, not a clinical claim.",
    claim: {
      id: "ghrp-2-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 6918245, molecular formula C45H55N9O6, molecular weight 818.0 g/mol. The sequence recorded there is Ala-β-Nal-Ala-Trp-Phe-Lys-NH2.",
      source: "PubChem CID 6918245. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918245",
    },
  },
  "ghrp-6": {
    overview:
      "GHRP-6 is one of the original growth-hormone-releasing peptides, an agonist at the ghrelin receptor. It is sold for research use only and is not an approved medicine; the entry below is registry identity only.",
    claim: {
      id: "ghrp-6-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 4345065, molecular formula C46H56N12O6, molecular weight 873.0 g/mol. The sequence recorded there is H-His-D-Trp-Ala-Trp-D-Phe-Lys-NH2.",
      source: "PubChem CID 4345065. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/4345065",
    },
  },
  "hexarelin": {
    overview:
      "Hexarelin (examorelin) is a synthetic growth-hormone-releasing peptide related to the GHRP series. Sold for research use only, not approved as a drug; the line below is registry identity, not evidence of an effect.",
    claim: {
      id: "hexarelin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 6918297, molecular formula C47H58N12O6, molecular weight 887.0 g/mol. The sequence recorded there is His-D-2-methyl-Trp-Ala-Trp-D-Phe-Lys-NH2.",
      source: "PubChem CID 6918297. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918297",
    },
  },
  "aod-9604": {
    overview:
      "AOD-9604 is a modified fragment of the C-terminus of growth hormone, built to isolate a metabolic region of the molecule. It is sold for research use only and is not an approved medicine; the entry below is registry identity only.",
    claim: {
      id: "aod-9604-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 71300630, molecular formula C78H123N23O23S2, molecular weight 1815.1 g/mol.",
      source: "PubChem CID 71300630. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/71300630",
    },
  },
  "hgh-fragment-176-191": {
    overview:
      "This is residues 176–191 of human growth hormone, the C-terminal fragment that AOD-9604 is based on. Sold for research use only; the line below records its registry identity, not a clinical effect.",
    claim: {
      id: "hgh-fragment-176-191-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16131230, molecular formula C78H123N23O22S2, molecular weight 1799.1 g/mol.",
      source: "PubChem CID 16131230. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16131230",
    },
  },
  "igf-1-lr3": {
    overview:
      "IGF-1 LR3 (Long R3 IGF-1) is an engineered analog of IGF-1, altered at the N-terminus so it evades the binding proteins that normally restrain IGF-1. Sold for research use only, not an approved medicine. It is not resolved to a single registry entry, so the identity line below is marked as a placeholder to confirm.",
    claim: {
      id: "igf-1-lr3-identity",
      tier: "reference",
      text: "IGF-1 LR3 (Long R3 IGF-1) is an engineered analog of IGF-1: the human IGF-1 sequence carrying an arginine in place of the glutamate at position 3, with a 13-residue N-terminal extension.",
      source:
        "Placeholder citation — confirm this engineered IGF-1 analog’s sequence against a primary source. It does not resolve to a single PubChem or UniProt registry entry.",
      date: "2026-11-23",
      placeholder: true,
    },
  },
  "igf-1-des": {
    overview:
      "IGF-1 DES is an engineered analog of IGF-1 missing the first three N-terminal residues. Sold for research use only, not an approved medicine. It is not resolved to a single registry entry, so the identity line below is marked as a placeholder to confirm.",
    claim: {
      id: "igf-1-des-identity",
      tier: "reference",
      text: "IGF-1 DES (DES(1–3)IGF-1) is an engineered analog of IGF-1 lacking the first three N-terminal residues of the mature protein.",
      source:
        "Placeholder citation — confirm this engineered IGF-1 analog’s sequence against a primary source. It does not resolve to a single PubChem or UniProt registry entry.",
      date: "2026-11-23",
      placeholder: true,
    },
  },
  "kisspeptin-10": {
    overview:
      "Kisspeptin-10 is the ten-residue active fragment of kisspeptin, the hormone that sits upstream of GnRH and helps switch on the reproductive axis. Sold for research use only; the line below is registry identity, not a clinical claim.",
    claim: {
      id: "kisspeptin-10-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 25240297, molecular formula C63H83N17O14, molecular weight 1302.4 g/mol.",
      source: "PubChem CID 25240297. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/25240297",
    },
  },
  "melanotan-ii": {
    overview:
      "Melanotan II is a synthetic cyclic analog of α-melanocyte-stimulating hormone (α-MSH), an agonist across several melanocortin receptors. It is sold for research use only and is not an approved medicine; the entry below is registry identity only.",
    claim: {
      id: "melanotan-ii-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 92432, molecular formula C50H69N15O9, molecular weight 1024.2 g/mol. The sequence recorded there is Ac-Nle-Cyclo[Asp-His-D-Phe-Arg-Trp-Lys]-NH2.",
      source: "PubChem CID 92432. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/92432",
    },
  },
  "bpc-157": {
    overview:
      "BPC-157 is a synthetic peptide whose sequence is drawn from a protein found in gastric juice. Almost all of the evidence for it is preclinical, in animals and cells. It is sold for research use only and is not an approved medicine; the line below is registry identity, not proof of an effect in people.",
    claim: {
      id: "bpc-157-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 9941957, molecular formula C62H98N16O22, molecular weight 1419.5 g/mol. The sequence recorded there is Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val.",
      source: "PubChem CID 9941957. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941957",
    },
  },
  "tb-500": {
    overview:
      "TB-500 is the acetylated active fragment of thymosin β-4, a protein involved in cell migration and tissue repair. Its evidence is largely preclinical. Sold for research use only, not an approved drug; the entry below is registry identity only.",
    claim: {
      id: "tb-500-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 62707662, molecular formula C38H68N10O14, molecular weight 889.0 g/mol. The sequence recorded there is Ac-Leu-Lys-Lys-Thr-Glu-Thr-Gln-OH.",
      source: "PubChem CID 62707662. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/62707662",
    },
  },
  "thymosin-alpha-1": {
    overview:
      "Thymosin alpha-1 (thymalfasin) is an immune-signaling peptide; it is an approved medicine in some countries but is listed here under the research-use-only names by which it is also sold. The line below records its registry identity, not a U.S. clinical claim.",
    claim: {
      id: "thymosin-alpha-1-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16130571, molecular formula C129H215N33O55, molecular weight 3108.3 g/mol.",
      source: "PubChem CID 16130571. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16130571",
    },
  },
  "ll-37": {
    overview:
      "LL-37 is the human cathelicidin, a natural antimicrobial peptide of the innate immune system. It is a genuine endogenous human peptide, sold here as a research-use-only compound; the line below is registry identity, not a clinical claim.",
    claim: {
      id: "ll-37-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16198951, molecular formula C205H340N60O53, molecular weight 4493 g/mol. The sequence recorded there is Leu-Leu-Gly-Asp-Phe-Phe-Arg-Lys-Ser-Lys-Glu-Lys-Ile-Gly-Lys-Glu-Phe-Lys-Arg-Ile-Val-Gln-Arg-Ile-Lys-Asp-Phe-Leu-Arg-Asn-Leu-Val-Pro-Arg-Thr-Glu-Ser.",
      source: "PubChem CID 16198951. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16198951",
    },
  },
  "selank": {
    overview:
      "Selank is a synthetic peptide based on the immune-signaling peptide tuftsin, studied in Russia as an anxiolytic. Sold for research use only and not an approved medicine; the entry below is registry identity only.",
    claim: {
      id: "selank-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 11765600, molecular formula C33H57N11O9, molecular weight 751.9 g/mol. The sequence recorded there is Thr-Lys-Pro-Arg-Pro-Gly-Pro.",
      source: "PubChem CID 11765600. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/11765600",
    },
  },
  "semax": {
    overview:
      "Semax is a synthetic peptide related to a fragment of ACTH, studied in Russia for the brain. It is sold for research use only and is not an approved medicine elsewhere; the line below is registry identity, not a clinical claim.",
    claim: {
      id: "semax-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 9811102, molecular formula C37H51N9O10S, molecular weight 813.9 g/mol. The sequence recorded there is Met-Glu-His-Phe-Pro-Gly-Pro.",
      source: "PubChem CID 9811102. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/9811102",
    },
  },
  "epitalon": {
    overview:
      "Epitalon is a synthetic tetrapeptide derived from a pineal extract, promoted around aging claims that rest on very thin evidence. Sold for research use only, not an approved medicine; the entry below is registry identity only.",
    claim: {
      id: "epitalon-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 219042, molecular formula C14H22N4O9, molecular weight 390.35 g/mol. The sequence recorded there is Ala-Glu-Asp-Gly.",
      source: "PubChem CID 219042. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/219042",
    },
  },
  "dsip": {
    overview:
      "DSIP, delta sleep-inducing peptide, is a short endogenous peptide named for an effect reported in early animal work that has never been firmly established. Sold for research use only; the line below is registry identity, not a clinical claim.",
    claim: {
      id: "dsip-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 68816, molecular formula C35H48N10O15, molecular weight 848.8 g/mol. The sequence recorded there is H-Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu-OH.",
      source: "PubChem CID 68816. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/68816",
    },
  },
  "mots-c": {
    overview:
      "MOTS-c is a mitochondrial-derived peptide — a small peptide encoded within mitochondrial DNA — studied for a role in metabolism. Its evidence is preclinical. Sold for research use only, not an approved drug; the entry below is registry identity only.",
    claim: {
      id: "mots-c-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 146675088, molecular formula C101H152N28O22S2, molecular weight 2174.6 g/mol. The sequence recorded there is Met-Arg-Trp-Gln-Glu-Met-Gly-Tyr-Ile-Phe-Tyr-Pro-Arg-Lys-Leu-Arg.",
      source: "PubChem CID 146675088. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/146675088",
    },
  },
};

function research(entry: {
  slug: string;
  name: string;
  aliases?: string[];
  kind: Compound["kind"];
  molecularClass: MolecularClass;
  part: Compound["part"];
  market: MarketLabel;
}): Compound {
  const mono = RESEARCH_MONOGRAPHS[entry.slug];
  return {
    aliases: entry.aliases ?? [],
    overview: mono.overview,
    claims: [mono.claim],
    ...entry,
  };
}

/**
 * Names added so the catalog can be read in order: proteins, prescribed
 * peptides, research-use-only peptides. Sourced records retain their catalog position.
 */
export const catalogStubs: Compound[] = [
  {
    slug: "insulin-lispro",
    name: "Insulin lispro",
    aliases: ["Humalog"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
    overview:
      "Insulin lispro is a rapid-acting analog of human insulin. The Humalog label describes the analog and identifies the patients covered by its indication.",
    claims: [
      {
        id: "insulin-lispro-identity",
        tier: "reference",
        text:
          "Insulin lispro is a rapid-acting human insulin analog in which the amino acids at positions B28 and B29 are reversed relative to human insulin.",
        source: "DailyMed, Humalog prescribing information, Description. SPL version 87.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87",
      },
      {
        id: "insulin-lispro-indication",
        tier: "clinical",
        text:
          "Humalog is indicated to improve glycemic control in adults and children with diabetes mellitus.",
        source: "DailyMed, Humalog prescribing information, Indications and Usage, section 1. SPL version 87.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87",
      },
    ],
  },
  stub({
    slug: "insulin-aspart",
    name: "Insulin aspart",
    aliases: ["NovoLog"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
  }),
  stub({
    slug: "insulin-glulisine",
    name: "Insulin glulisine",
    aliases: ["Apidra"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
  }),
  {
    slug: "insulin-glargine",
    name: "Insulin glargine",
    aliases: ["Lantus"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
    overview:
      "Insulin glargine is a long-acting insulin, engineered to come out of solution slowly under the skin so one dose covers a day of baseline need rather than a single meal. This page quotes the Lantus SoloStar indication; it does not describe the amino-acid substitutions, and it does not cover other insulin glargine products.",
    claims: [
      {
        id: "glargine-lantus-indication",
        tier: "clinical",
        text: "Lantus is indicated to improve glycemic control in adult and pediatric patients with diabetes mellitus. It is not recommended for the treatment of diabetic ketoacidosis.",
        source:
          "DailyMed, Lantus SoloStar (insulin glargine), indications and usage. Label effective 22 July 2023.",
        date: "2023-07-22",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3",
      },
    ],
  },
  stub({
    slug: "insulin-detemir",
    name: "Insulin detemir",
    aliases: ["Levemir"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
  }),
  stub({
    slug: "insulin-degludec",
    name: "Insulin degludec",
    aliases: ["Tresiba"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
  }),
  {
    slug: "darbepoetin",
    name: "Darbepoetin alfa",
    aliases: ["Aranesp"],
    kind: "protein",
    molecularClass: "hematopoietic",
    part: "proteins",
    market: "approved",
    overview:
      "Darbepoetin alfa belongs to the erythropoietin family. The Aranesp label describes its structure and lists anemia associated with chronic kidney disease among its indications.",
    claims: [
      {
        id: "darbepoetin-identity",
        tier: "reference",
        text:
          "Darbepoetin alfa is a 165-amino-acid erythropoiesis-stimulating protein. It has five N-linked carbohydrate chains, compared with three on recombinant human erythropoietin.",
        source: "DailyMed, Aranesp prescribing information, Description. SPL version 161.",
        date: "2026-07-07",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0fd36cb9-c4f6-4167-93c9-8530865db3f9&version=161",
      },
      {
        id: "darbepoetin-indication",
        tier: "clinical",
        text:
          "Aranesp is indicated for anemia due to chronic kidney disease in patients on dialysis and in patients who are not on dialysis.",
        source: "DailyMed, Aranesp prescribing information, Indications and Usage, section 1.1. SPL version 161.",
        date: "2026-07-07",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0fd36cb9-c4f6-4167-93c9-8530865db3f9&version=161",
      },
    ],
  },
  {
    slug: "pegfilgrastim",
    name: "Pegfilgrastim",
    aliases: ["Neulasta"],
    kind: "protein",
    molecularClass: "hematopoietic",
    part: "proteins",
    market: "approved",
    overview:
      "Pegfilgrastim is filgrastim linked to polyethylene glycol. The Neulasta label describes the conjugate and its use in certain patients receiving chemotherapy.",
    claims: [
      {
        id: "pegfilgrastim-identity",
        tier: "reference",
        text:
          "Pegfilgrastim is a conjugate of filgrastim and monomethoxy polyethylene glycol.",
        source: "DailyMed, Neulasta prescribing information, Description. SPL version 161.",
        date: "2026-08-05",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fdfe5d72-6b80-435a-afa4-c5d74dd852ce&version=161",
      },
      {
        id: "pegfilgrastim-indication",
        tier: "clinical",
        text:
          "Neulasta is indicated to reduce infections manifested by febrile neutropenia in adults and children with non-myeloid cancers receiving myelosuppressive anticancer drugs associated with a clinically significant risk of febrile neutropenia.",
        source: "DailyMed, Neulasta prescribing information, Indications and Usage, section 1.1. SPL version 161.",
        date: "2026-08-05",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fdfe5d72-6b80-435a-afa4-c5d74dd852ce&version=161",
      },
    ],
  },
  stub({
    slug: "palifermin",
    name: "Palifermin",
    aliases: ["Kepivance"],
    kind: "protein",
    molecularClass: "growth_factors",
    part: "proteins",
    market: "approved",
  }),
  stub({
    slug: "becaplermin",
    name: "Becaplermin",
    aliases: ["Regranex"],
    kind: "protein",
    molecularClass: "growth_factors",
    part: "proteins",
    market: "approved",
  }),
  stub({
    slug: "interferon-beta",
    name: "Interferon beta",
    aliases: ["IFN-β"],
    kind: "protein",
    molecularClass: "immunomodulators",
    part: "proteins",
    market: "approved",
  }),

  stub({
    slug: "lanreotide",
    name: "Lanreotide",
    aliases: ["Somatuline"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "pasireotide",
    name: "Pasireotide",
    aliases: ["Signifor"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "sermorelin",
    name: "Sermorelin",
    aliases: ["Geref"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "prescribed_peptides",
    market: "discontinued",
  }),
  {
    slug: "liraglutide",
    name: "Liraglutide",
    aliases: ["Victoza", "Saxenda"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Liraglutide is a GLP-1 analog carrying a fatty-acid chain that binds albumin and stretches its action to roughly a day — the same incretin idea as semaglutide, a generation earlier. The claim below quotes the Victoza label; Saxenda is another liraglutide product and is not cited on this page.",
    claims: [
      {
        id: "liraglutide-victoza",
        tier: "clinical",
        text: "Victoza is indicated as an adjunct to diet and exercise to improve glycemic control in patients 10 years and older with type 2 diabetes mellitus, and to reduce the risk of major adverse cardiovascular events in adults with type 2 diabetes mellitus and established cardiovascular disease. It should not be used in patients with type 1 diabetes mellitus.",
        source:
          "DailyMed, Victoza (liraglutide), indications and usage. Label effective 6 February 2023.",
        date: "2023-02-06",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1d18f106-0584-4fee-97ab-32771a64b809",
      },
    ],
  },
  {
    slug: "dulaglutide",
    name: "Dulaglutide",
    aliases: ["Trulicity"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Dulaglutide is a GLP-1 receptor agonist. Its fusion protein structure includes a GLP-1 analog, and the Trulicity label describes its use in type 2 diabetes.",
    claims: [
      {
        id: "dulaglutide-identity",
        tier: "reference",
        text:
          "The Trulicity label describes dulaglutide as a fusion protein with two identical chains. Each contains a GLP-1 analog linked to a modified human IgG4 Fc portion.",
        source: "DailyMed, Trulicity prescribing information, Description. SPL version 62.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309&version=62",
      },
      {
        id: "dulaglutide-indication",
        tier: "clinical",
        text:
          "Trulicity is indicated alongside diet and exercise to improve glycemic control in adults and children aged 10 years and older with type 2 diabetes.",
        source: "DailyMed, Trulicity prescribing information, Indications and Usage, section 1. SPL version 62.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309&version=62",
      },
    ],
  },
  stub({
    slug: "exenatide",
    name: "Exenatide",
    aliases: ["Byetta", "Bydureon"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "lixisenatide",
    name: "Lixisenatide",
    aliases: ["Adlyxin"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
  }),
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    aliases: ["Mounjaro", "Zepbound"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Tirzepatide is a single peptide that activates two incretin receptors at once, GIP and GLP-1 — the dual approach the label itself spells out. The claim below quotes the Mounjaro label for type 2 diabetes; Zepbound is another tirzepatide product and is not cited on this page.",
    claims: [
      {
        id: "tirzepatide-mounjaro",
        tier: "clinical",
        text: "Mounjaro is indicated as an adjunct to diet and exercise to improve glycemic control in adults and pediatric patients 10 years of age and older with type 2 diabetes mellitus. The label describes it as a glucose-dependent insulinotropic polypeptide receptor and glucagon-like peptide-1 receptor agonist.",
        source:
          "DailyMed, Mounjaro (tirzepatide), indications and usage. Label effective 29 July 2026.",
        date: "2026-07-29",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0818426a-53eb-4db7-9609-bbae1e7a3964",
      },
    ],
  },
  stub({
    slug: "glucagon",
    name: "Glucagon",
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
  }),
  {
    slug: "leuprolide",
    name: "Leuprolide",
    aliases: ["Lupron"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Leuprolide is a GnRH analog with a paradox at its center: in natural pulses GnRH switches sex-hormone production on, but a potent analog given steadily overwhelms the pituitary and shuts that production down — which is how it treats hormone-driven conditions. The claim below quotes the Lupron Depot 3.75 mg label only; other leuprolide products have other indications and are not cited here.",
    claims: [
      {
        id: "leuprolide-lupron-375",
        tier: "clinical",
        text: "Lupron Depot 3.75 mg is indicated for management of endometriosis, including pain relief and reduction of endometriotic lesions, and, with iron, for preoperative hematologic improvement of women with anemia caused by uterine leiomyomata for whom three months of hormonal suppression is deemed necessary.",
        source:
          "DailyMed, Lupron Depot 3.75 mg (leuprolide acetate), indications and usage. Label effective 18 September 2025.",
        date: "2025-09-18",
        url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00c486b0-bd7b-4898-834d-8c656e5e73cb",
      },
    ],
  },
  stub({
    slug: "goserelin",
    name: "Goserelin",
    aliases: ["Zoladex"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "triptorelin",
    name: "Triptorelin",
    aliases: ["Trelstar"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "histrelin",
    name: "Histrelin",
    aliases: ["Supprelin", "Vantas"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "nafarelin",
    name: "Nafarelin",
    aliases: ["Synarel"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "ganirelix",
    name: "Ganirelix",
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "cetrorelix",
    name: "Cetrorelix",
    aliases: ["Cetrotide"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
  }),
  {
    slug: "oxytocin",
    name: "Oxytocin",
    aliases: ["Pitocin"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Oxytocin is a nine-residue peptide. The Pitocin label describes its synthetic form and lists specific obstetric indications.",
    claims: [
      {
        id: "oxytocin-identity",
        tier: "reference",
        text:
          "Pitocin contains synthetic oxytocin, a peptide of nine amino acid residues.",
        source: "DailyMed, Pitocin prescribing information, Description. SPL version 16.",
        date: "2026-05-06",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=969d5b35-0add-4c23-9605-6a5b6ab65c95&version=16",
      },
      {
        id: "oxytocin-indication",
        tier: "clinical",
        text:
          "The Pitocin label lists control of postpartum uterine bleeding or hemorrhage among its indications.",
        source: "DailyMed, Pitocin prescribing information, Indications and Usage. SPL version 16.",
        date: "2026-05-06",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=969d5b35-0add-4c23-9605-6a5b6ab65c95&version=16",
      },
    ],
  },
  stub({
    slug: "cosyntropin",
    name: "Cosyntropin",
    aliases: ["Cortrosyn"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "desmopressin",
    name: "Desmopressin",
    aliases: ["DDAVP"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "teriparatide",
    name: "Teriparatide",
    aliases: ["Forteo"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "abaloparatide",
    name: "Abaloparatide",
    aliases: ["Tymlos"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "calcitonin",
    name: "Calcitonin",
    aliases: ["Miacalcin"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "etelcalcetide",
    name: "Etelcalcetide",
    aliases: ["Parsabiv"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "teduglutide",
    name: "Teduglutide",
    aliases: ["Gattex"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "linaclotide",
    name: "Linaclotide",
    aliases: ["Linzess"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "plecanatide",
    name: "Plecanatide",
    aliases: ["Trulance"],
    kind: "peptide",
    molecularClass: "endocrine",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "setmelanotide",
    name: "Setmelanotide",
    aliases: ["Imcivree"],
    kind: "peptide",
    molecularClass: "melanocortin",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "bremelanotide",
    name: "Bremelanotide",
    aliases: ["Vyleesi"],
    kind: "peptide",
    molecularClass: "melanocortin",
    part: "prescribed_peptides",
    market: "approved",
  }),
  stub({
    slug: "afamelanotide",
    name: "Afamelanotide",
    aliases: ["Scenesse"],
    kind: "peptide",
    molecularClass: "melanocortin",
    part: "prescribed_peptides",
    market: "approved",
  }),

  research({
    slug: "cjc-1295",
    name: "CJC-1295",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "ipamorelin",
    name: "Ipamorelin",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "ghrp-2",
    name: "GHRP-2",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "ghrp-6",
    name: "GHRP-6",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "hexarelin",
    name: "Hexarelin",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "aod-9604",
    name: "AOD-9604",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "hgh-fragment-176-191",
    name: "hGH fragment 176–191",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "igf-1-lr3",
    name: "IGF-1 LR3",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "igf-1-des",
    name: "IGF-1 DES",
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "kisspeptin-10",
    name: "Kisspeptin-10",
    kind: "peptide",
    molecularClass: "reproductive",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "melanotan-ii",
    name: "Melanotan II",
    kind: "peptide",
    molecularClass: "melanocortin",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "bpc-157",
    name: "BPC-157",
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "tb-500",
    name: "TB-500",
    aliases: ["thymosin beta-4 fragment"],
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "thymosin-alpha-1",
    name: "Thymosin alpha-1",
    aliases: ["thymalfasin"],
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "ll-37",
    name: "LL-37",
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "selank",
    name: "Selank",
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "semax",
    name: "Semax",
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "epitalon",
    name: "Epitalon",
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "dsip",
    name: "DSIP",
    aliases: ["delta sleep-inducing peptide"],
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "mots-c",
    name: "MOTS-c",
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
];
