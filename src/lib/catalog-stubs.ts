import type { Claim, CatalogEntry, MarketLabel, MolecularClass } from "./compound";

const REFERENCE_MONOGRAPHS: Record<string, { overview: string; claim: Claim }> = {
  "insulin-aspart": {
    overview:
      "Insulin aspart · HbA1c in an insulin pump crossover trial.",
    claim: {
      id: "insulin-aspart-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16132418, molecular formula C256H387N65O79S6, molecular weight 5832 g/mol.",
      source: "PubChem CID 16132418. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132418",
    },
  },
  "insulin-glulisine": {
    overview:
      "Insulin glulisine · HbA1c in an insulin pump crossover trial.",
    claim: {
      id: "insulin-glulisine-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 168324398, molecular formula C258H384N64O78S6, molecular weight 5823 g/mol.",
      source: "PubChem CID 168324398. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/168324398",
    },
  },
  "insulin-detemir": {
    overview:
      "Insulin detemir · HbA1c in a comparison with insulin glargine.",
    claim: {
      id: "insulin-detemir-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16137271, molecular formula C267H402N64O76S6, molecular weight 5917 g/mol.",
      source: "PubChem CID 16137271. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16137271",
    },
  },
  "insulin-degludec": {
    overview:
      "Insulin degludec · Registry identity and cardiovascular events in DEVOTE.",
    claim: {
      id: "insulin-degludec-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 118984462, molecular formula C274H411N65O81S6, molecular weight 6104 g/mol.",
      source: "PubChem CID 118984462. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/118984462",
    },
  },
  "sermorelin": {
    overview:
      "Sermorelin · Amidated GRF fragment, pituitary cell experiments and a pediatric growth study.",
    claim: {
      id: "sermorelin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16132413, molecular formula C149H246N44O42S, molecular weight 3357.9 g/mol.",
      source: "PubChem CID 16132413. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132413",
    },
  },
  "lixisenatide": {
    overview:
      "Lixisenatide · Cardiovascular outcomes after acute coronary syndrome.",
    claim: {
      id: "lixisenatide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 90472060, molecular formula C215H347N61O65S, molecular weight 4858 g/mol.",
      source: "PubChem CID 90472060. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/90472060",
    },
  },
  "glucagon": {
    overview:
      "Glucagon · Plasma glucose recovery in a crossover study.",
    claim: {
      id: "glucagon-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16132283, molecular formula C153H225N43O49S, molecular weight 3482.7 g/mol.",
      source: "PubChem CID 16132283. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132283",
    },
  },
  "goserelin": {
    overview:
      "Goserelin · Ovarian failure in a breast cancer chemotherapy trial.",
    claim: {
      id: "goserelin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 5311128, molecular formula C59H84N18O14, molecular weight 1269.4 g/mol.",
      source: "PubChem CID 5311128. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/5311128",
    },
  },
  "triptorelin": {
    overview:
      "Triptorelin · Menstrual recovery after breast cancer chemotherapy.",
    claim: {
      id: "triptorelin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 25074470, molecular formula C64H82N18O13, molecular weight 1311.4 g/mol.",
      source: "PubChem CID 25074470. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/25074470",
    },
  },
  "histrelin": {
    overview:
      "Histrelin · Pubertal development after implant removal.",
    claim: {
      id: "histrelin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 25077993, molecular formula C66H86N18O12, molecular weight 1323.5 g/mol.",
      source: "PubChem CID 25077993. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/25077993",
    },
  },
  "nafarelin": {
    overview:
      "Nafarelin · Endometriosis symptom scores in a randomized study.",
    claim: {
      id: "nafarelin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 25077405, molecular formula C66H83N17O13, molecular weight 1322.5 g/mol.",
      source: "PubChem CID 25077405. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/25077405",
    },
  },
  "ganirelix": {
    overview:
      "Ganirelix · Registry identity and premature LH surges in an ovarian stimulation trial.",
    claim: {
      id: "ganirelix-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16130957, molecular formula C80H113ClN18O13, molecular weight 1570.3 g/mol.",
      source: "PubChem CID 16130957. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16130957",
    },
  },
  "cetrorelix": {
    overview:
      "Cetrorelix · Registry identity and premature LH surges in an ovarian stimulation trial.",
    claim: {
      id: "cetrorelix-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 25074887, molecular formula C70H92ClN17O14, molecular weight 1431.0 g/mol.",
      source: "PubChem CID 25074887. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/25074887",
    },
  },
  "cosyntropin": {
    overview:
      "Cosyntropin · Stimulated cortisol in a pneumonia trial.",
    claim: {
      id: "cosyntropin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16129617, molecular formula C136H210N40O31S, molecular weight 2933.4 g/mol.",
      source: "PubChem CID 16129617. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16129617",
    },
  },
  "desmopressin": {
    overview:
      "Desmopressin · Nocturnal void counts in a placebo-controlled study.",
    claim: {
      id: "desmopressin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 5311065, molecular formula C46H64N14O12S2, molecular weight 1069.2 g/mol.",
      source: "PubChem CID 5311065. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/5311065",
    },
  },
  "teriparatide": {
    overview:
      "Teriparatide · Vertebral fractures in postmenopausal osteoporosis.",
    claim: {
      id: "teriparatide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16133850, molecular formula C181H291N55O51S2, molecular weight 4118 g/mol.",
      source: "PubChem CID 16133850. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16133850",
    },
  },
  "abaloparatide": {
    overview:
      "Abaloparatide · Vertebral fractures in the ACTIVE trial.",
    claim: {
      id: "abaloparatide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 76943386, molecular formula C174H300N56O49, molecular weight 3961 g/mol.",
      source: "PubChem CID 76943386. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/76943386",
    },
  },
  "calcitonin": {
    overview:
      "Calcitonin salmon · Vertebral fractures in the PROOF trial.",
    claim: {
      id: "calcitonin-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16220016, molecular formula C145H240N44O48S2, molecular weight 3431.9 g/mol.",
      source: "PubChem CID 16220016. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16220016",
    },
  },
  "etelcalcetide": {
    overview:
      "Etelcalcetide · Parathyroid hormone concentrations during hemodialysis.",
    claim: {
      id: "etelcalcetide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 71511839, molecular formula C38H73N21O10S2, molecular weight 1048.3 g/mol.",
      source: "PubChem CID 71511839. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/71511839",
    },
  },
  "teduglutide": {
    overview:
      "Teduglutide · Parenteral support volume in short bowel syndrome.",
    claim: {
      id: "teduglutide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16139605, molecular formula C164H252N44O55S, molecular weight 3752.1 g/mol.",
      source: "PubChem CID 16139605. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16139605",
    },
  },
  "linaclotide": {
    overview:
      "Linaclotide · Complete spontaneous bowel movements in chronic constipation.",
    claim: {
      id: "linaclotide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16158208, molecular formula C59H79N15O21S6, molecular weight 1526.8 g/mol.",
      source: "PubChem CID 16158208. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16158208",
    },
  },
  "plecanatide": {
    overview:
      "Plecanatide · Durable response in chronic idiopathic constipation.",
    claim: {
      id: "plecanatide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 70693500, molecular formula C65H104N18O26S4, molecular weight 1681.9 g/mol.",
      source: "PubChem CID 70693500. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/70693500",
    },
  },
  "setmelanotide": {
    overview:
      "Setmelanotide · Disulfide-linked structure and trials in genetic forms of severe obesity.",
    claim: {
      id: "setmelanotide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 11993702, molecular formula C49H68N18O9S2, molecular weight 1117.3 g/mol.",
      source: "PubChem CID 11993702. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/11993702",
    },
  },
  "bremelanotide": {
    overview:
      "Bremelanotide · Cyclic structure and patient-reported outcomes in two phase 3 trials.",
    claim: {
      id: "bremelanotide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 9941379, molecular formula C50H68N14O10, molecular weight 1025.2 g/mol.",
      source: "PubChem CID 9941379. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941379",
    },
  },
  "afamelanotide": {
    overview:
      "Afamelanotide · Sequence and pain-free sunlight exposure in erythropoietic protoporphyria.",
    claim: {
      id: "afamelanotide-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 16197727, molecular formula C78H111N21O19, molecular weight 1646.8 g/mol.",
      source: "PubChem CID 16197727. Registry lookup.",
      date: "2026-11-24",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/16197727",
    },
  },
  "palifermin": {
    overview:
      "Palifermin · FGF7 precursor and severe oral mucositis in a randomized trial.",
    claim: {
      id: "palifermin-uniprot",
      checkedOn: "2026-12-13",
      scope: "UniProt accession, recommended name and full precursor length",
      tier: "reference",
      text: "Recorded in UniProtKB under accession P21781 (Fibroblast growth factor 7, precursor length 194 amino acids).",
      source: "UniProtKB P21781. Registry lookup.",
      date: "2026-11-24",
      url: "https://www.uniprot.org/uniprotkb/P21781/entry",
    },
  },
  "becaplermin": {
    overview:
      "Becaplermin · PDGF-B precursor and diabetic ulcer closure in a phase 3 trial.",
    claim: {
      id: "becaplermin-uniprot",
      checkedOn: "2026-12-13",
      scope: "UniProt accession, recommended name and full precursor length",
      tier: "reference",
      text: "Recorded in UniProtKB under accession P01127 (Platelet-derived growth factor subunit B, precursor length 241 amino acids).",
      source: "UniProtKB P01127. Registry lookup.",
      date: "2026-11-24",
      url: "https://www.uniprot.org/uniprotkb/P01127/entry",
    },
  },
  "interferon-beta": {
    overview:
      "Interferon beta · IFNB1 precursor and relapse counts in the PRISMS beta-1a trial.",
    claim: {
      id: "interferon-beta-uniprot",
      checkedOn: "2026-12-13",
      scope: "UniProt accession, recommended name and full precursor length",
      tier: "reference",
      text: "Recorded in UniProtKB under accession P01574 (Interferon beta, precursor length 187 amino acids).",
      source: "UniProtKB P01574. Registry lookup.",
      date: "2026-11-24",
      url: "https://www.uniprot.org/uniprotkb/P01574/entry",
    },
  },
};

function stub(entry: {
  lastReviewed?: string;
  slug: string;
  name: string;
  aliases?: string[];
  kind: CatalogEntry["kind"];
  molecularClass: MolecularClass;
  part: CatalogEntry["part"];
  market: MarketLabel;
}): CatalogEntry {
  const mono = REFERENCE_MONOGRAPHS[entry.slug];
  return {
    aliases: entry.aliases ?? [],
    overview: mono ? mono.overview : "This entry is awaiting its first cited claim.",
    claims: mono ? [mono.claim] : [],
    ...entry,
  };
}

const RESEARCH_MONOGRAPHS: Record<string, { overview: string; claim: Claim }> = {
  "cjc-1295": {
    overview:
      "CJC-1295 · Long-acting analog, rat hormone measurements and placebo-controlled studies in adults.",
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
      "Ipamorelin · Pentapeptide identity, pituitary cell experiments and a postoperative trial.",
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
      "GHRP-2 (pralmorelin) · Residue stereochemistry, pituitary cell experiments and a test-meal study.",
    claim: {
      id: "ghrp-2-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 6918245, molecular formula C45H55N9O6, molecular weight 818.0 g/mol. The sequence recorded there is D-Ala-D-2-Nal-Ala-Trp-D-Phe-Lys-NH2.",
      source: "PubChem CID 6918245. Registry lookup.",
      date: "2026-12-12",
      checkedOn: "2026-12-12",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918245",
    },
  },
  "ghrp-6": {
    overview:
      "GHRP-6 · Hexapeptide identity, pituitary cell experiments and a study of growth hormone responses.",
    claim: {
      id: "ghrp-6-pubchem",
      tier: "reference",
      text: "Recorded in PubChem as CID 4345065, molecular formula C46H56N12O6, molecular weight 873.0 g/mol.",
      source: "PubChem CID 4345065. Registry lookup.",
      date: "2026-11-23",
      url: "https://pubchem.ncbi.nlm.nih.gov/compound/4345065",
    },
  },
  "hexarelin": {
    overview:
      "Hexarelin · Modified tryptophan, rat receptor expression and overnight hormone measurements.",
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
      "AOD-9604 · Disulfide bridge, mouse study and human IGF-1 measurements.",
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
      "Human growth hormone fragment 176–191 · Blood glucose in a rat study of synthetic growth hormone fragments.",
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
    overview: "IGF-1 LR3 · PDB 3LRI chain A and a guinea pig study of Long R3 IGF-I.",
    claim: {
      id: "igf-1-lr3-identity",
      tier: "reference",
      text: "The Long-[Arg3]IGF-I polymer deposited in PDB entry 3LRI contains 83 residues.",
      source: "RCSB PDB 3LRI. Solution structure and backbone dynamics of long-[Arg(3)]insulin-like growth factor-I. Initial release.",
      date: "2000-05-23",
      checkedOn: "2026-11-30",
      url: "https://www.rcsb.org/structure/3LRI",
      locator: { label: "Polymer entity 1 · deposited length", url: "https://data.rcsb.org/rest/v1/core/polymer_entity/3LRI/1" },
    },
  },
  "igf-1-des": {
    overview: "IGF-1 DES · N-terminal truncation in a bovine isolate and tracer clearance in rats.",
    claim: {
      id: "igf-1-des-identity",
      identityObservation: true,
      tier: "preclinical",
      text: "Sequencing of an IGF-I variant isolated from bovine colostrum identified the absence of the N-terminal tripeptide Gly-Pro-Glu.",
      source: "Francis et al. Insulin-like growth factors 1 and 2 in bovine colostrum. Biochemical Journal. PMID 3390164. DOI 10.1042/bj2510095.",
      date: "1988-04-01",
      checkedOn: "2026-11-30",
      url: "https://pubmed.ncbi.nlm.nih.gov/3390164/",
      locator: { label: "Abstract · sequence analysis, finding 3", url: "https://pubmed.ncbi.nlm.nih.gov/3390164/#abstract" },
    },
  },
  "kisspeptin-10": {
    overview:
      "Kisspeptin-10 · Amidated sequence, cell studies and luteinizing hormone responses in men and women.",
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
      "Melanotan II · Cyclic peptide structure, mouse studies and a phase 1 pilot.",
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
      "BPC-157 · Registry sequence, rat tendon cell study and retrospective knee pain follow-up.",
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
      "TB-500 · Acetylated fragment, analytical identification and a fibroblast assay.",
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
      "Thymosin alpha-1 · Acetylated sequence, dendritic cell markers and the ETASS and TESTS sepsis trials.",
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
      "LL-37 · Skin cultures and randomized venous leg ulcer evidence.",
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
      "Selank · Rat gene expression, anxiety symptom scales and functional MRI in healthy participants.",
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
      "Semax · Rat hippocampal BDNF and functional MRI in healthy participants.",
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
      "Epitalon · Telomeres in cell culture, fruit fly lifespan and a human retinal study.",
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
      "Delta sleep-inducing peptide (DSIP) · Sleep measurements in a small insomnia study.",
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
      "MOTS-c · Mouse insulin sensitivity and endogenous peptide levels after human exercise.",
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
  kind: CatalogEntry["kind"];
  molecularClass: MolecularClass;
  part: CatalogEntry["part"];
  market: MarketLabel;
}): CatalogEntry {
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
export const catalogStubs: CatalogEntry[] = [
  {
    slug: "insulin-lispro",
    name: "Insulin lispro",
    aliases: ["Humalog"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
    lastReviewed: "2026-12-13",
    overview:
      "Insulin lispro is a rapid-acting human insulin analog with residues B28 and B29 reversed. A crossover trial compared hypoglycemia rates with regular human insulin.",
    claims: [
      {
        id: "insulin-lispro-identity",
        highlight: "Insulin lispro reverses the amino acids at B28 and B29 relative to human insulin.",
        limitation: "The sequence comparison alone cannot establish how long glucose lowering lasts.",
        locator: {
          label: "SPL version 87 · §11 Description",
          url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87#section-10",
        },
        checkedOn: "2026-11-28",
        scope: "Insulin lispro as described in the Humalog label. B28 and B29 use mature B-chain numbering.",
        tier: "reference",
        text:
          "Insulin lispro is a rapid-acting human insulin analog in which the amino acids at positions B28 and B29 are reversed relative to human insulin.",
        source: "DailyMed, Humalog prescribing information, Description. SPL version 87.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87",
      },
      {
        id: "insulin-lispro-indication",
        locator: {
          label: "SPL version 87 · §1 Indications and Usage",
          url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87#section-1",
        },
        checkedOn: "2026-11-28",
        scope: "Humalog, U.S. label. Adults and children with diabetes mellitus. Label indication.",
        summary: "The Humalog label lists glycemic control in adults and children with diabetes mellitus as its indication.",
        tier: "clinical",
        text:
          "Humalog is indicated to improve glycemic control in adults and children with diabetes mellitus.",
        source: "DailyMed, Humalog prescribing information, Indications and Usage, section 1. SPL version 87.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87",
      },
      {
        id: "pmid-9000704",
        tier: "clinical",
        text: "In a six-month randomized crossover trial of 1,008 people with insulin-dependent diabetes, participants averaged 6.4 hypoglycemic episodes per 30 days with insulin lispro and 7.2 with regular human insulin.",
        limitation: "The trial was open-label and the timing relative to meals differed between groups. The rates include episodes with and without symptoms.",
        source: "Anderson et al., Diabetes. PMID 9000704.",
        date: "1997-02",
        url: "https://pubmed.ncbi.nlm.nih.gov/9000704/",
        locator: { label: "Study abstract", url: "https://pubmed.ncbi.nlm.nih.gov/9000704/#abstract" },
        scope: "Study abstract",
        checkedOn: "2026-12-13",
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
    lastReviewed: "2026-12-13",
    name: "Insulin glargine",
    aliases: ["Lantus"],
    kind: "protein",
    molecularClass: "metabolic",
    part: "proteins",
    market: "approved",
    overview:
      "Insulin glargine · Structure and indication in the Lantus SoloStar label.",
    claims: [
      {
        id: "glargine-lantus-indication",
        checkedOn: "2026-12-13",
        scope: "Lantus SoloStar section 1, including limitations of use",
        summary: "The Lantus label lists glycemic control in adult and pediatric patients with diabetes mellitus as its indication and excludes diabetic ketoacidosis from recommended uses.",
        tier: "clinical",
        text: "Lantus is indicated to improve glycemic control in adult and pediatric patients with diabetes mellitus. It is not recommended for the treatment of diabetic ketoacidosis.",
        source:
          "DailyMed, Lantus SoloStar (insulin glargine), indications and usage. SPL version 6. Label effective 22 July 2023.",
        date: "2023-07-22",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3&version=6",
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
    lastReviewed: "2026-12-13",
    overview:
      "Darbepoetin alfa is an erythropoietin-family protein. The Aranesp label covers anemia in chronic kidney disease. TREAT studied patients with type 2 diabetes, anemia and chronic kidney disease who were off dialysis.",
    claims: [
      {
        id: "darbepoetin-identity",
        highlight: "Darbepoetin alfa carries five N-linked carbohydrate chains, compared with three on recombinant human erythropoietin.",
        limitation: "The number of carbohydrate chains alone cannot establish the plasma half-life of either protein.",
        checkedOn: "2026-12-13",
        scope: "Label description",
        tier: "reference",
        text:
          "Darbepoetin alfa is a 165-amino-acid erythropoiesis-stimulating protein. It has five N-linked carbohydrate chains, compared with three on recombinant human erythropoietin.",
        source: "DailyMed, Aranesp prescribing information, Description. SPL version 161.",
        date: "2026-07-07",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0fd36cb9-c4f6-4167-93c9-8530865db3f9&version=161",
      },
      {
        id: "darbepoetin-indication",
        summary: "The Aranesp label lists anemia due to chronic kidney disease in patients on or off dialysis as one indication.",
        checkedOn: "2026-12-13",
        scope: "Label indications and usage",
        tier: "clinical",
        text:
          "Aranesp is indicated for anemia due to chronic kidney disease in patients on dialysis and in patients who are not on dialysis.",
        source: "DailyMed, Aranesp prescribing information, Indications and Usage, section 1.1. SPL version 161.",
        date: "2026-07-07",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0fd36cb9-c4f6-4167-93c9-8530865db3f9&version=161",
      },
      {
        id: "pmid-19880844",
        tier: "clinical",
        text: "In TREAT, 4,038 patients with type 2 diabetes, chronic kidney disease and anemia participated. The groups did not differ significantly on either primary outcome (death or a cardiovascular event, and death or end-stage kidney disease). Fatal or nonfatal stroke occurred in 101 of 2,012 patients assigned to darbepoetin alfa and 53 of 2,026 assigned to placebo (hazard ratio 1.92, 95% confidence interval 1.38 to 2.68).",
        limitation: "Participants were off dialysis. The placebo group could receive rescue darbepoetin alfa, so the trial compared two anemia management strategies.",
        source: "Pfeffer et al., New England Journal of Medicine, TREAT. PMID 19880844.",
        date: "2009-10-30",
        url: "https://pubmed.ncbi.nlm.nih.gov/19880844/",
        scope: "Study abstract",
        checkedOn: "2026-12-13",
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
    lastReviewed: "2026-12-13",
    overview:
      "Pegfilgrastim is a conjugate of filgrastim and monomethoxy polyethylene glycol. A breast cancer trial measured febrile neutropenia during docetaxel chemotherapy.",
    claims: [
      {
        id: "pegfilgrastim-identity",
        highlight: "Pegfilgrastim links filgrastim to monomethoxy polyethylene glycol.",
        limitation: "The identity of the conjugate cannot establish its effect on febrile neutropenia rates relative to filgrastim.",
        checkedOn: "2026-12-13",
        scope: "Label description",
        tier: "reference",
        text:
          "Pegfilgrastim is a conjugate of filgrastim and monomethoxy polyethylene glycol.",
        source: "DailyMed, Neulasta prescribing information, Description. SPL version 161.",
        date: "2026-08-05",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fdfe5d72-6b80-435a-afa4-c5d74dd852ce&version=161",
      },
      {
        id: "pegfilgrastim-indication",
        summary: "The Neulasta label lists reduction of infections manifesting as febrile neutropenia in adults and children with non-myeloid cancers receiving myelosuppressive anticancer drugs associated with a clinically significant risk of febrile neutropenia.",
        checkedOn: "2026-12-13",
        scope: "Label indications and usage",
        tier: "clinical",
        text:
          "Neulasta is indicated to reduce infections manifested by febrile neutropenia in adults and children with non-myeloid cancers receiving myelosuppressive anticancer drugs associated with a clinically significant risk of febrile neutropenia.",
        source: "DailyMed, Neulasta prescribing information, Indications and Usage, section 1.1. SPL version 161.",
        date: "2026-08-05",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fdfe5d72-6b80-435a-afa4-c5d74dd852ce&version=161",
      },
      {
        id: "pmid-15718314",
        tier: "clinical",
        text: "In a randomized trial of 928 patients receiving docetaxel for breast cancer, febrile neutropenia occurred in 1% of the pegfilgrastim group and 17% of the placebo group. Hospitalization for febrile neutropenia occurred in 1% and 14%, respectively.",
        limitation: "Patients who developed febrile neutropenia switched to open-label pegfilgrastim in subsequent cycles. The percentages describe this docetaxel trial.",
        source: "Vogel et al., Journal of Clinical Oncology. PMID 15718314.",
        date: "2005-02-01",
        url: "https://pubmed.ncbi.nlm.nih.gov/15718314/",
        scope: "Study abstract",
        checkedOn: "2026-12-13",
      },
    ],
  },
  stub({
    slug: "palifermin",
    lastReviewed: "2026-12-13",
    name: "Palifermin",
    aliases: ["Kepivance"],
    kind: "protein",
    molecularClass: "growth_factors",
    part: "proteins",
    market: "approved",
  }),
  stub({
    slug: "becaplermin",
    lastReviewed: "2026-12-13",
    name: "Becaplermin",
    aliases: ["Regranex"],
    kind: "protein",
    molecularClass: "growth_factors",
    part: "proteins",
    market: "approved",
  }),
  stub({
    slug: "interferon-beta",
    lastReviewed: "2026-12-13",
    name: "Interferon beta",
    aliases: ["IFN-β"],
    kind: "protein",
    molecularClass: "immunomodulators",
    part: "proteins",
    market: "approved",
  }),

  {
    slug: "lanreotide",
    name: "Lanreotide",
    aliases: ["Somatuline"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "prescribed_peptides",
    market: "approved",
    overview: "Lanreotide · Progression-free survival in enteropancreatic neuroendocrine tumors.",
    claims: [
      {
        id: "lanreotide-somatuline-structure",
        tier: "reference",
        text: "The Somatuline Depot label describes lanreotide acetate as a cyclic somatostatin analog containing 8 residues.",
        source: "DailyMed, Somatuline Depot prescribing information, Description. SPL version 16.",
        date: "2024-10-11",
        checkedOn: "2026-12-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=6e4a41fd-a753-4362-87ee-8cc56ed3660d&version=16",
        locator: {
          label: "SPL version 16 · §11 Description",
          url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=6e4a41fd-a753-4362-87ee-8cc56ed3660d&version=16#S11",
        },
      },
      {
        id: "lanreotide-pubchem",
        tier: "reference",
        text: "Recorded in PubChem as CID 6918011, molecular formula C54H69N11O10S2, molecular weight 1096.3 g/mol.",
        source: "PubChem CID 6918011. Registry lookup.",
        date: "2026-11-24",
        url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918011",
      },
    ],
  },
  {
    slug: "pasireotide",
    name: "Pasireotide",
    aliases: ["Signifor"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "prescribed_peptides",
    market: "approved",
    overview: "Pasireotide · Urinary cortisol in Cushing’s disease.",
    claims: [
      {
        id: "pasireotide-signifor-lar-structure",
        tier: "reference",
        text: "The Signifor LAR label describes pasireotide as a cyclic peptide containing 6 residues.",
        source: "DailyMed, Signifor LAR prescribing information, Description. SPL version 17.",
        date: "2024-07-16",
        checkedOn: "2026-12-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a0aad470-3f38-af97-e053-2995a90a383a&version=17",
        locator: {
          label: "SPL version 17 · §11 Description",
          url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a0aad470-3f38-af97-e053-2995a90a383a&version=17#s11",
        },
      },
      {
        id: "pasireotide-pubchem",
        tier: "reference",
        text: "Recorded in PubChem as CID 9941444, molecular formula C58H66N10O9, molecular weight 1047.2 g/mol.",
        source: "PubChem CID 9941444. Registry lookup.",
        date: "2026-11-24",
        url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941444",
      },
    ],
  },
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
    lastReviewed: "2026-12-13",
    overview:
      "The Victoza label describes approved uses. The LEADER trial measured cardiovascular events in patients with type 2 diabetes at high cardiovascular risk.",
    claims: [
      {
        id: "liraglutide-victoza",
        checkedOn: "2026-12-13",
        scope: "Victoza section 1, including limitations of use",
        highlight: "The Victoza label lists glycemic control in people aged 10 years and older with type 2 diabetes alongside diet and exercise.",
        limitation: "The indication alone cannot quantify the change in HbA1c relative to another GLP-1 analog.",
        summary: "The Victoza label lists glycemic control alongside diet and exercise in people aged 10 years and older with type 2 diabetes. It also lists reduction of major adverse cardiovascular events in adults with type 2 diabetes and established cardiovascular disease. The label excludes type 1 diabetes.",
        tier: "clinical",
        text: "Victoza is indicated as an adjunct to diet and exercise to improve glycemic control in patients 10 years and older with type 2 diabetes mellitus, and to reduce the risk of major adverse cardiovascular events in adults with type 2 diabetes mellitus and established cardiovascular disease. It should not be used in patients with type 1 diabetes mellitus.",
        source:
          "DailyMed, Victoza (liraglutide), indications and usage. SPL version 9. Label effective 6 February 2023.",
        date: "2023-02-06",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=1d18f106-0584-4fee-97ab-32771a64b809&version=9",
      },
      {
        id: "pmid-27295427",
        tier: "clinical",
        text: "In LEADER, 9,340 patients with type 2 diabetes at high cardiovascular risk received liraglutide or placebo alongside standard care. Over a median follow-up of 3.8 years, cardiovascular death, nonfatal heart attack or nonfatal stroke occurred in 13.0% of the liraglutide group and 14.9% of the placebo group (hazard ratio 0.87, 95% confidence interval 0.78 to 0.97).",
        limitation: "The estimate covers the first event in a composite outcome. It cannot establish the effect on each component separately.",
        source: "Marso et al., New England Journal of Medicine, LEADER. PMID 27295427.",
        date: "2016-06-13",
        url: "https://pubmed.ncbi.nlm.nih.gov/27295427/",
        scope: "Study abstract",
        checkedOn: "2026-12-13",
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
    lastReviewed: "2026-12-13",
    overview:
      "Dulaglutide is a fusion protein containing a GLP-1 analog. The Trulicity label describes glycemic control. REWIND examined cardiovascular outcomes in adults with type 2 diabetes.",
    claims: [
      {
        id: "dulaglutide-identity",
        highlight: "The Trulicity label describes two identical chains, each linking a GLP-1 analog to a modified human IgG4 Fc portion.",
        limitation: "The fusion structure alone cannot establish how quickly dulaglutide leaves the circulation.",
        checkedOn: "2026-12-13",
        scope: "Label description",
        tier: "reference",
        text:
          "The Trulicity label describes dulaglutide as a fusion protein with two identical chains. Each contains a GLP-1 analog linked to a modified human IgG4 Fc portion.",
        source: "DailyMed, Trulicity prescribing information, Description. SPL version 62.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309&version=62",
      },
      {
        id: "dulaglutide-indication",
        summary: "The Trulicity label lists glycemic control alongside diet and exercise in adults and children aged 10 years and older with type 2 diabetes.",
        checkedOn: "2026-12-13",
        scope: "Label indications and usage",
        tier: "clinical",
        text:
          "Trulicity is indicated alongside diet and exercise to improve glycemic control in adults and children aged 10 years and older with type 2 diabetes.",
        source: "DailyMed, Trulicity prescribing information, Indications and Usage, section 1. SPL version 62.",
        date: "2026-06-16",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309&version=62",
      },
      {
        id: "pmid-31189511",
        tier: "clinical",
        text: "REWIND enrolled 9,901 adults aged 50 or older with type 2 diabetes and a prior cardiovascular event or cardiovascular risk factors. Over a median of 5.4 years, the composite outcome of nonfatal heart attack, nonfatal stroke or cardiovascular death occurred in 12.0% with dulaglutide and 13.4% with placebo (hazard ratio 0.88, 95% confidence interval 0.79 to 0.99).",
        limitation: "The estimate combines three outcomes. All-cause mortality did not differ significantly between groups.",
        source: "Gerstein et al., Lancet, REWIND. PMID 31189511.",
        date: "2019-06-09",
        url: "https://pubmed.ncbi.nlm.nih.gov/31189511/",
        scope: "Study abstract",
        checkedOn: "2026-12-13",
      },
    ],
  },
  {
    slug: "exenatide",
    name: "Exenatide",
    aliases: ["Byetta", "Bydureon"],
    kind: "peptide",
    molecularClass: "metabolic",
    part: "prescribed_peptides",
    market: "approved",
    overview: "Exenatide · Major cardiovascular events in EXSCEL.",
    claims: [
      {
        id: "exenatide-byetta-structure",
        tier: "reference",
        text: "The Byetta label describes exenatide as a peptide amide containing 39 residues.",
        source: "DailyMed, Byetta prescribing information, Description. SPL version 26.",
        date: "2025-09-02",
        checkedOn: "2026-12-01",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=53d03c03-ebf7-418d-88a8-533eabd2ee4f&version=26",
        locator: {
          label: "SPL version 26 · §11 Description",
          url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=53d03c03-ebf7-418d-88a8-533eabd2ee4f&version=26#section-10",
        },
      },
      {
        id: "exenatide-pubchem",
        tier: "reference",
        text: "Recorded in PubChem as CID 45588096, molecular formula C184H282N50O60S, molecular weight 4187 g/mol.",
        source: "PubChem CID 45588096. Registry lookup.",
        date: "2026-11-24",
        url: "https://pubchem.ncbi.nlm.nih.gov/compound/45588096",
      },
    ],
  },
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
      "The Mounjaro label identifies tirzepatide as a GIP and GLP-1 receptor agonist. A Zepbound citation is absent.",
    claims: [
      {
        id: "tirzepatide-mounjaro",
        checkedOn: "2026-12-12",
        summary: "The Mounjaro label lists glycemic control alongside diet and exercise in adults and children aged 10 years and older with type 2 diabetes. The same label identifies tirzepatide as a GIP and GLP-1 receptor agonist.",
        tier: "clinical",
        text: "Mounjaro is indicated as an adjunct to diet and exercise to improve glycemic control in adults and pediatric patients 10 years of age and older with type 2 diabetes mellitus. The label describes it as a glucose-dependent insulinotropic polypeptide receptor and glucagon-like peptide-1 receptor agonist.",
        source:
          "DailyMed, Mounjaro (tirzepatide), indications and usage. Label effective 29 July 2026.",
        date: "2026-07-29",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0818426a-53eb-4db7-9609-bbae1e7a3964&version=1",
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
    lastReviewed: "2026-12-13",
    overview:
      "The Lupron Depot 3.75 mg label lists indications. A separate trial studied pelvic pain with a different depot formulation and hormonal add-back.",
    claims: [
      {
        id: "leuprolide-lupron-375",
        checkedOn: "2026-12-13",
        scope: "Lupron Depot 3.75 mg sections 1.1 and 1.2",
        highlight: "The Lupron Depot label lists management of endometriosis, including pain and lesions.",
        limitation: "The indication alone cannot establish how often pain recurs after treatment ends.",
        summary: "The Lupron Depot 3.75 mg label lists management of endometriosis, including pain and lesions. A separate indication covers preoperative hematologic improvement with iron in women with anemia due to uterine leiomyomata for whom three months of hormonal suppression is deemed necessary.",
        tier: "clinical",
        text: "Lupron Depot 3.75 mg is indicated for management of endometriosis, including pain relief and reduction of endometriotic lesions, and, with iron, for preoperative hematologic improvement of women with anemia caused by uterine leiomyomata for whom three months of hormonal suppression is deemed necessary.",
        source:
          "DailyMed, Lupron Depot 3.75 mg (leuprolide acetate), indications and usage. SPL version 1478. Label effective 18 September 2025.",
        date: "2025-09-18",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=00c486b0-bd7b-4898-834d-8c656e5e73cb&version=1478",
      },
      {
        id: "pmid-21300339",
        tier: "clinical",
        text: "In a randomized trial of 47 women with endometriosis-associated pelvic pain, pain scores fell in both groups over 48 weeks. The researchers found no statistically significant difference in pain score reductions between depot leuprolide with norethindrone acetate add-back and continuous oral contraceptives.",
        limitation: "The trial compared regimens and cannot isolate the effect of leuprolide alone. A nonsignificant difference does not establish equivalence.",
        source: "Guzick et al., Fertility and Sterility. PMID 21300339.",
        date: "2011",
        url: "https://pubmed.ncbi.nlm.nih.gov/21300339/",
        scope: "Study abstract",
        checkedOn: "2026-12-13",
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
    lastReviewed: "2026-12-13",
    name: "Oxytocin",
    aliases: ["Pitocin"],
    kind: "peptide",
    molecularClass: "reproductive",
    part: "prescribed_peptides",
    market: "approved",
    overview:
      "Oxytocin is a nine-residue peptide. The Pitocin label describes its synthetic form. The CHAMPION trial measured postpartum blood loss and additional uterotonic use.",
    claims: [
      {
        id: "oxytocin-identity",
        checkedOn: "2026-12-13",
        scope: "Pitocin description, synthetic oxytocin and nonapeptide identity",
        tier: "reference",
        text:
          "Pitocin contains synthetic oxytocin, a peptide of nine amino acid residues.",
        source: "DailyMed, Pitocin prescribing information, Description. SPL version 16.",
        date: "2026-05-06",
        url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=969d5b35-0add-4c23-9605-6a5b6ab65c95&version=16",
      },
      {
        id: "oxytocin-indication",
        checkedOn: "2026-12-13",
        scope: "Pitocin indications and usage, postpartum bleeding",
        summary: "The Pitocin label records control of postpartum uterine bleeding or hemorrhage among its indications.",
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
    aliases: ["CJC-1295 with DAC", "CJC1295"],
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
    aliases: ["Pralmorelin", "KP-102", "GHRP2"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "ghrp-6",
    name: "GHRP-6",
    aliases: ["GHRP6"],
    kind: "peptide",
    molecularClass: "growth_hormone_family",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "hexarelin",
    aliases: ["Examorelin"],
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
    aliases: ["Long R3 IGF-I", "Long-[Arg3]IGF-I"],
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
    aliases: ["KP-10", "Kisspeptin 10"],
    name: "Kisspeptin-10",
    kind: "peptide",
    molecularClass: "reproductive",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "melanotan-ii",
    name: "Melanotan II",
    aliases: ["MT-II", "Melanotan 2"],
    kind: "peptide",
    molecularClass: "melanocortin",
    part: "research_peptides",
    market: "research_use_only",
  }),
  research({
    slug: "bpc-157",
    name: "BPC-157",
    aliases: ["BPC 157", "BPC157"],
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
    aliases: ["LL37", "Cathelicidin LL-37"],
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
    aliases: ["Epithalon", "AEDG"],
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
    aliases: ["MOTS C", "MOTSc"],
    name: "MOTS-c",
    kind: "peptide",
    molecularClass: "named",
    part: "research_peptides",
    market: "research_use_only",
  }),
];
