import { citedClaims, type Claim, type Compound } from "./compound";

type Change = { position: number; from: string; to: string };
type Basis = { kind: "registry_chains"; count: number; chains: readonly {name: string; sequence: string}[] } | { kind: "insulin_delta"; changes: readonly Change[] } | { kind: "sequence" | "cyclic_sequence"; count: number } | { kind: "cysteine_conjugate"; count: number; attached: "H-Cys-OH" } | { kind: "mature_chain"; count: number; start: number; end: number; precursorCount: number; boundaryClaimId: string };
type Source = Claim & { checkedOn: string; locator: { label: string; url: string }; scope: string };
type StructuralEvidence = {
  form: string;
  basis: Basis;
  revision: "versioned" | "dated" | "registry";
  claim: Source;
  // A mature chain is admitted independently of a form-specific measured mass.
  massClaimId?: string;
  massUrl?: string;
  mass?: number;
  support?: readonly Source[];
};

const checkedOn = "2026-12-28";

function label(id: string, product: string, setid: string, date: string, section: string, text: string,
  sequence?: string, version?: number): Source {
  const url = version
    ? `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=${setid}&version=${version}`
    : `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${setid}`;
  return {
    id, tier: "reference", source: `DailyMed, ${product}, ${section}.${version ? ` SPL version ${version}.` : " Dated label."}`,
    date, checkedOn, url, locator: { label: section, url },
    scope: `${section}; molecule-specific chemical identity and backbone`,
    text, ...(sequence ? { sequence } : {}),
  };
}

// Registry counterparts can document the sequence separately from the preferred free-peptide mass record.
function peptideRegistry(slug: string, form: string, count: number, mass: number, massCid: number,
  sequenceCid: number, sequence: string, text: string, passage = "Biologic Description · IUPAC Condensed"): StructuralEvidence {
  const url = `https://pubchem.ncbi.nlm.nih.gov/compound/${sequenceCid}`;
  return {
    form, basis: { kind: "sequence", count }, revision: "registry",
    massClaimId: slug + "-pubchem", massUrl: `https://pubchem.ncbi.nlm.nih.gov/compound/${massCid}`, mass,
    claim: {
      id: slug + "-backbone", tier: "reference", source: `PubChem CID ${sequenceCid}. Registry lookup · ${passage}.`,
      date: checkedOn, checkedOn, url, locator: { label: passage, url },
      scope: "Registry-defined covalent peptide backbone, terminal groups and molecular form; not experimental three-dimensional structure or clinical evidence.",
      sequence, text,
    },
  };
}


// Canonical mature sequence, not a precursor or a specific expression-product mass.
const residueNames = Object.fromEntries("A:Ala R:Arg N:Asn D:Asp C:Cys Q:Gln E:Glu G:Gly H:His I:Ile L:Leu K:Lys M:Met F:Phe P:Pro S:Ser T:Thr W:Trp Y:Tyr V:Val".split(" ").map(pair => pair.split(":")));
function matureChain(slug: string, form: string, start: number, end: number, precursorCount: number,
  letters: string, url: string, source: string, description: string, support: readonly Source[] = [], boundaryClaimId = slug + "-uniprot"): StructuralEvidence {
  const sequence = [...letters].map(letter => residueNames[letter]).join("-");
  const count = end - start + 1;
  if (letters.length !== count || !/^[ACDEFGHIKLMNPQRSTVWY]+$/.test(letters) || start < 1 || end > precursorCount)
    throw new Error("Invalid mature-chain transcription: " + slug);
  const passage = "Canonical sequence and mature chain mapping";
  return { form, basis: { kind: "mature_chain", count, start, end, precursorCount, boundaryClaimId },
    revision: "registry", support, claim: {
      id: slug + "-mature-backbone", tier: "reference", source, date: checkedOn, checkedOn, url,
      locator: { label: passage, url }, scope: "Canonical human mature backbone, precursor coordinates and cited covalent links; no mass or glycoform inferred.",
      text: `The mature chain spans precursor positions ${start}–${end}, a span of ${count} residues. The precursor length ${precursorCount} amino acids is not the mature-chain count. ${description}`,
      sequence,
    },
  };
}
const leptinDisulfide: Source = {
  id: "leptin-mature-disulfide", tier: "reference", source: "Rock et al., Hormone and Metabolic Research (1996). PMID 9013735. DOI 10.1055/s-2007-979871.", date: "1996", checkedOn,
  url: "https://pubmed.ncbi.nlm.nih.gov/9013735/", locator: { label: "Abstract · intrachain disulfide", url: "https://pubmed.ncbi.nlm.nih.gov/9013735/" },
  scope: "Human leptin mature Cys96–Cys146 disulfide.",
  text: "The study reports experimental evidence for the intrachain disulfide between mature human leptin Cys96 and Cys146.",
};


const nt3Disulfide: Source = {
  id: "nt-3-mature-disulfide", tier: "reference", source: "Hui et al., Journal of Protein Chemistry (1996). PMID 8819011. DOI 10.1007/BF01886861.", date: "1996", checkedOn,
  url: "https://pubmed.ncbi.nlm.nih.gov/8819011/", locator: { label: "Abstract · experimental peptide mapping", url: "https://pubmed.ncbi.nlm.nih.gov/8819011/" },
  scope: "Experimentally mapped disulfides of recombinant human NT-3, using mature-chain numbering.",
  text: "Peptide mapping of reduced and non-reduced recombinant human NT-3 identified mature-chain disulfide pairs Cys14–Cys79, Cys57–Cys108 and Cys67–Cys110.",
};
const nt3Assembly: Source = {
  id: "nt-3-assembly", tier: "reference", source: "RCSB PDB 1NT3 (human neurotrophin-3). Biological assembly 1.", date: "1999-06-06", checkedOn,
  url: "https://www.rcsb.org/structure/1NT3", locator: { label: "Biological assembly 1 · homodimer", url: "https://www.rcsb.org/structure/1NT3" },
  scope: "Deposited human NT-3 chain and author-assigned biological assembly, not a product-specific mass.",
  text: "The deposited human neurotrophin-3 chain contains 119 residues; the biological assembly is a homodimer. The mature-chain schematic depicts one backbone, not this complete assembly.",
};
const nt4Assembly: Source = {
  id: "nt-4-assembly", tier: "reference", source: "RCSB PDB 1B98 (human neurotrophin-4 homodimer).", date: "1999-02-26", checkedOn,
  url: "https://www.rcsb.org/structure/1B98", locator: { label: "Entry and biological assembly · homodimer", url: "https://www.rcsb.org/structure/1B98" },
  scope: "Deposited human NT-4 homodimer, not a product-specific mass or proof of exclusive assembly.",
  text: "The deposited human NT-4 structure describes a homodimer. The mature-chain schematic depicts one backbone; it does not depict intermolecular organization or exclude other assemblies.",
};

/**
 * Reviewed transcriptions, not generated sequences or live source assertions.
 * A dated label is not an immutable archive; never invent a verified version.
 * Parent-relative changes use mature insulin B-chain coordinates, not precursor
 * numbering. An empty replacement is a deletion, never a residue.
 */
const sod2MnSites: Source = {
  id: "sod2-manganese-sites", tier: "reference", source: "Manganese Superoxide Dismutase: Structure, Function, and Implications in Human Disease (2025), coordination environment.",
  date: checkedOn, checkedOn, url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12291727/",
  locator: {label: "Manganese coordination environment", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12291727/"},
  scope: "Mature human MnSOD coordination residues, not cofactor occupancy or biological assembly.",
  text: "Mature His26, His74, Asp159 and His163 participate in manganese coordination. This describes the cited coordination environment rather than a universal oxidation state."
};

const il3PrecursorReference: Source = {
  id: "il-3-precursor-registry", tier: "reference", source: "NCBI PubChem Protein Target, UniProtKB P08700 and RefSeq NP_000579.2.", date: checkedOn, checkedOn,
  url: "https://pubchem.ncbi.nlm.nih.gov/protein/P08700", locator: { label: "Sequence (section 5)", url: "https://pubchem.ncbi.nlm.nih.gov/protein/P08700#section=Sequence" },
  scope: "Human IL-3 precursor identity and canonical sequence; mature chain matched to FDA GSRS.",
  text: "The 152-position precursor has an exact 133-residue suffix at positions 20–152 matching the complete FDA GSRS subunit. This supports the displayed precursor-to-mature mapping, not a measured glycoform.",
};

const reninPrecursorReference: Source = {
  id: "renin-precursor-registry", tier: "reference", source: "NCBI PubChem Protein Target, UniProtKB P00797.", date: checkedOn, checkedOn,
  url: "https://pubchem.ncbi.nlm.nih.gov/protein/P00797", locator: { label: "Sequence (section 5)", url: "https://pubchem.ncbi.nlm.nih.gov/protein/P00797#section=Sequence" },
  scope: "Human renin precursor identity and canonical sequence; mature chain matched to FDA GSRS.",
  text: "The 406-position precursor has an exact 340-residue suffix at positions 67–406 matching the complete FDA GSRS subunit. No glycoform is assigned.",
};

// A defined registry backbone may be illustrated without assigning any mass or native assembly.
function registryChains(slug: string, form: string, letters: readonly string[], url: string, source: string, description: string): StructuralEvidence {
  if (letters.length < 1 || letters.some(sequence => !/^[ACDEFGHIKLMNPQRSTVWY]+$/.test(sequence))) throw new Error("Invalid registry chains: " + slug);
  const chains = letters.map((sequence, index) => ({ name: letters.length === 1 ? "Sequence" : "Chain " + String.fromCharCode(65 + index), sequence }));
  const count = chains.reduce((sum, chain) => sum + chain.sequence.length, 0);
  const sequence = chains.map(chain => [...chain.sequence].map(letter => residueNames[letter]).join("-")).join(" / ");
  return { form, basis: { kind: "registry_chains", count, chains }, revision: "registry", claim: {
    id: slug + "-backbone", tier: "reference", source, date: checkedOn, checkedOn, url, locator: { label: "Protein subunits and filed links", url },
    scope: "Selected registry-defined protein backbone and filed covalent links; no inferred mass, glycan occupancy or three-dimensional structure.", sequence, text: description,
  } };
}

function registryBackbone(slug: string, form: string, count: number, sequence: string, url: string, source: string, text: string): StructuralEvidence {
  return { form, basis: { kind: "sequence", count }, revision: "registry", claim: {
    id: slug + "-backbone", tier: "reference", source, date: checkedOn, checkedOn, url,
    locator: { label: "Defined registry sequence", url },
    scope: "Selected registry-defined backbone; not a measured mass, native proteoform or three-dimensional structure.",
    sequence, text,
  } };
}

export const structuralEvidence: Readonly<Record<string, StructuralEvidence>> = {
  "insulin-glulisine": {
    form: "Insulin glulisine, mature modified insulin",
    basis: { kind: "insulin_delta", changes: [{ position: 3, from: "N", to: "K" }, { position: 29, from: "K", to: "E" }] },
    revision: "versioned", massClaimId: "insulin-glulisine-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/168324398", mass: 5823,
    claim: label("glulisine-backbone", "Apidra (insulin glulisine)", "e7af6a7a-8046-4fb4-9979-4ec4230b23aa", "2025-11-25", "Section 11 · Description",
      "Relative to human insulin, the label specifies Lys at B3 instead of Asn and Glu at B29 instead of Lys. It reports 5.823 kDa for insulin glulisine.", undefined, 28),
  },
  "insulin-detemir": {
    form: "Insulin detemir, modified peptide including the B29 lipid",
    basis: { kind: "insulin_delta", changes: [{ position: 30, from: "T", to: "" }] },
    revision: "dated", massClaimId: "insulin-detemir-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/16137271", mass: 5917,
    claim: label("detemir-backbone", "Levemir (insulin detemir)", "82192527-99aa-4b53-8ce9-9173668d309c", "2024-10-09", "Section 11 · Description",
      "The label describes loss of Thr at B30 and attachment of a C14 fatty acid at B29 of human insulin. It reports 5.917 kDa for detemir."),
  },
  "insulin-degludec": {
    form: "Insulin degludec, modified peptide including the B29 lipid linker",
    basis: { kind: "insulin_delta", changes: [{ position: 30, from: "T", to: "" }] },
    revision: "dated", massClaimId: "insulin-degludec-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/118984462", mass: 6104,
    claim: label("degludec-backbone", "Tresiba (insulin degludec)", "84197351-cb71-4282-8217-13103404a2b4", "2023-12-12", "Section 11 · Description",
      "The label specifies deletion of human insulin B30 Thr and a C16 diacid linked through gamma-glutamate to B29 Lys. It reports 6.104 kDa for degludec."),
  },
  leuprolide: {
    form: "Leuprolide free peptide, excluding acetate",
    basis: { kind: "sequence", count: 9 },
    revision: "dated", massClaimId: "leuprolide-identity", massUrl: "https://gsrs.ncats.nih.gov/api/v1/substances/105f0ac9-a55c-4d1e-bdae-9f01145a039a?view=full", mass: 1209.4,
    claim: label("leuprolide-backbone", "Leuprolide acetate injection (Meitheal)", "d6bd26bd-b8d8-4c5a-bc5c-7b8a1efaa584", "2026-04-23", "Description",
      "The chemical name in the label identifies a nine-residue moiety with N-terminal pyroglutamate, D-Leu at position 6 and an N-ethyl prolinamide terminus. Acetate is excluded from this backbone.",
      "pGlu-His-Trp-Ser-Tyr-D-Leu-Leu-Arg-Pro-NH-Et"),
  },
  triptorelin: {
    form: "Triptorelin free peptide, excluding pamoate",
    basis: { kind: "sequence", count: 10 },
    revision: "versioned", massClaimId: "triptorelin-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/25074470", mass: 1311.4,
    claim: label("triptorelin-backbone", "Trelstar (triptorelin pamoate)", "b1b84d62-a369-a4b7-5c41-dd1f553a18f3", "2026-06-30", "Section 11 · Description",
      "The chemical name describes ten residues starting with pyroglutamate, D-Trp at position 6 and glycinamide at the C-terminus. The reported 1699.9 g/mol is the pamoate salt, not the free peptide.",
      "pGlu-His-Trp-Ser-Tyr-D-Trp-Leu-Arg-Pro-Gly-NH2", 20),
  },
  octreotide: {
    form: "Octreotide free peptide, excluding acetate",
    basis: { kind: "sequence", count: 8 },
    revision: "dated", massClaimId: "octreotide-backbone", massUrl: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01962c67-e551-47b6-a276-e1ae1860d2a4", mass: 1019.3,
    claim: label("octreotide-backbone", "Octreotide acetate injection (Meitheal)", "01962c67-e551-47b6-a276-e1ae1860d2a4", "2025-01-16", "Section 11 · Description",
      "The chemical name identifies D-Phe1, D-Trp4, the Cys2–Cys7 disulfide and terminal threoninol. The label states a free-peptide molecular formula C49H66N10O10S2, molecular weight 1019.3 g/mol.",
      "H-D-Phe-Cys-Phe-D-Trp-Lys-Thr-Cys-Thr-ol"),
  },
  lanreotide: {
    form: "Lanreotide free peptide, excluding acetate",
    basis: { kind: "sequence", count: 8 },
    revision: "versioned", massClaimId: "lanreotide-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/6918011", mass: 1096.3,
    claim: label("lanreotide-backbone", "Somatuline Depot (lanreotide acetate)", "6e4a41fd-a753-4362-87ee-8cc56ed3660d", "2024-10-11", "Section 11 · Description",
      "The cyclic eight-residue chemical name identifies D-2-naphthylalanine at position 1, D-Trp4, a Cys2–Cys7 disulfide and terminal threoninamide. The label reports 1096.34 for the base; the filed registry rounds this to 1096.3 g/mol.",
      "H-D-2-Nal-Cys-Tyr-D-Trp-Lys-Val-Cys-Thr-NH2", 16),
  },
  goserelin: {
    form: "Goserelin free peptide moiety, excluding acetate",
    basis: { kind: "sequence", count: 10 },
    revision: "versioned", massClaimId: "goserelin-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/5311128", mass: 1269.4,
    claim: label("goserelin-backbone", "Zoladex (goserelin)", "294b168b-6e5f-4db9-bf70-d599271458b3", "2026-03-24", "Section 11 · Description",
      "The label identifies pyroglutamate at position 1, O-tert-butyl-D-serine at position 6 and an azaglycinamide terminal unit at position 10. Its free-base mass is reported at whole-dalton precision.",
      "pGlu-His-Trp-Ser-Tyr-D-Ser(tBu)-Leu-Arg-Pro-AzaGly-NH2", 9),
  },
  histrelin: {
    form: "Histrelin free peptide, excluding acetate",
    basis: { kind: "sequence", count: 9 },
    revision: "dated", massClaimId: "histrelin-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/25077993", mass: 1323.5,
    claim: label("histrelin-backbone", "Supprelin LA (histrelin acetate)", "d8fb000e-3cc9-4803-b71d-2cc597661977", "2025-09-25", "Section 11 · Description",
      "The chemical name identifies pyroglutamate, N-benzyl-D-histidine at position 6 and terminal N-ethyl prolinamide. The label distinguishes 1323.52 as the free-base mass from the acetate form.",
      "pGlu-His-Trp-Ser-Tyr-D-His(Bn)-Leu-Arg-Pro-NH-Et"),
  },
  nafarelin: {
    form: "Nafarelin free peptide, excluding acetate and water of hydration",
    basis: { kind: "sequence", count: 10 },
    revision: "versioned", massClaimId: "nafarelin-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/25077405", mass: 1322.5,
    claim: label("nafarelin-backbone", "Synarel (nafarelin acetate)", "d0aa57cb-d2f4-46d7-af43-7c8b06aa81a6", "2026-03-05", "Description",
      "The label describes a decapeptide containing pyroglutamate, D-2-naphthylalanine at position 6 and terminal glycinamide. The acetate and hydrate components are excluded.",
      "pGlu-His-Trp-Ser-Tyr-D-2-Nal-Leu-Arg-Pro-Gly-NH2", 23),
  },
  cetrorelix: {
    form: "Cetrorelix anhydrous free peptide, excluding acetate",
    basis: { kind: "sequence", count: 10 },
    revision: "versioned", massClaimId: "cetrorelix-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/25074887", mass: 1431,
    claim: label("cetrorelix-backbone", "Cetrotide (cetrorelix acetate)", "aca7768e-28a7-4027-b1d8-e66247665f79", "2025-09-22", "Description",
      "The label identifies N-acetyl-D-2-naphthylalanine, D-4-chlorophenylalanine, D-3-pyridylalanine, D-citrulline at position 6 and terminal D-alaninamide. It reports 1431.06 for the anhydrous free base.",
      "Ac-D-2-Nal-D-4-Cl-Phe-D-3-Pal-Ser-Tyr-D-Cit-Leu-Arg-Pro-D-Ala-NH2", 18),
  },
  ganirelix: {
    form: "Ganirelix anhydrous free peptide, excluding acetate",
    basis: { kind: "sequence", count: 10 },
    revision: "dated", massClaimId: "ganirelix-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/16130957", mass: 1570.3,
    claim: label("ganirelix-backbone", "Fyremadel (ganirelix acetate)", "5f0908b5-3551-47fd-95f7-3669b0dff7f1", "2026-10-16", "Description",
      "The decapeptide chemical name specifies an N-acetyl group; D-2-naphthylalanine, D-4-chlorophenylalanine and D-3-pyridylalanine at positions 1–3; N9,N10-diethyl homoarginines (D at 6, L at 8); and terminal D-alaninamide. Label and registry free-base masses differ by 0.1 g/mol at reported precision.",
      "Ac-D-2-Nal-D-4-Cl-Phe-D-3-Pal-Ser-Tyr-D-hArg(Et2)-Leu-hArg(Et2)-Pro-D-Ala-NH2"),
  },
  pasireotide: {
    form: "Pasireotide free cyclic peptide, excluding diaspartate and pamoate",
    basis: { kind: "cyclic_sequence", count: 6 },
    revision: "registry", massClaimId: "pasireotide-pubchem", massUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/9941444", mass: 1047.2,
    claim: {
      id: "pasireotide-backbone", tier: "reference", source: "PubChem CID 9941444. Registry lookup · MeSH entry terms and ChEBI description.",
      date: checkedOn, checkedOn, url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941444",
      locator: { label: "Synonyms · MeSH entry terms; ChEBI description", url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941444" },
      scope: "Free-peptide cyclic chemical name and residue identity; display positions start at modified hydroxyproline.",
      sequence: "Cyclo[Hyp(AEC)-Phg-D-Trp-Lys-Tyr(Bn)-Phe]",
      text: "The MeSH chemical name and ChEBI description identify a six-unit head-to-tail peptide ring, with (4R)-hydroxyproline bearing an aminoethyl carbamate, L-phenylglycine, D-tryptophan, lysine, O-benzyl-L-tyrosine and L-phenylalanine. Display numbering follows the MeSH name, not native somatostatin numbering.",
    },
  },
  "thymosin-alpha-1": peptideRegistry("thymosin-alpha-1", "N-acetylated thymalfasin peptide, excluding acetate counterion", 28, 3108.3, 16130571, 146680110, "Ac-Ser-Asp-Ala-Ala-Val-Asp-Thr-Ser-Ser-Glu-Ile-Thr-Thr-Lys-Asp-Leu-Lys-Glu-Lys-Lys-Glu-Val-Val-Glu-Glu-Ala-Glu-Asn-OH", "The acetate entry identifies thymalfasin (CID 16130571) as the parent and describes a 28-position acetylated peptide with a free terminal carboxyl group. The acetic acid component is separate from the covalent N-acetyl group and is excluded from the depicted peptide and parent registry mass.", "Parent compound and Biologic Description · IUPAC Condensed"),
  "ll-37": peptideRegistry("ll-37", "Human LL-37 peptide, not full-length cathelicidin precursor", 37, 4493, 16198951, 134611881, "H-Leu-Leu-Gly-Asp-Phe-Phe-Arg-Lys-Ser-Lys-Glu-Lys-Ile-Gly-Lys-Glu-Phe-Lys-Arg-Ile-Val-Gln-Arg-Ile-Lys-Asp-Phe-Leu-Arg-Asn-Leu-Val-Pro-Arg-Thr-Glu-Ser-OH", "The human-cathelicidin registry entry identifies the 37-residue chain with unblocked amino and carboxyl termini and links to the preferred LL-37 record. Both entries report the same molecular formula and registry mass; only the peptide, not the precursor or a modified derivative, is depicted.", "Biologic Description · IUPAC Condensed; linked preferred record"),
  "mots-c": peptideRegistry("mots-c", "Registry-defined human MOTS-c free peptide, excluding counterions", 16, 2174.6, 146675088, 146675088, "H-Met-Arg-Trp-Gln-Glu-Met-Gly-Tyr-Ile-Phe-Tyr-Pro-Arg-Lys-Leu-Arg-OH", "The biologic description specifies a 16-residue backbone with uncapped amino and carboxyl termini. This identifies the registered chemical entity, not the presence, activity or effective amount of a peptide in a particular tissue or product."),
  "selank": peptideRegistry("selank", "Registry-defined Selank free peptide, excluding counterions", 7, 751.9, 11765600, 11765600, "H-Thr-Lys-Pro-Arg-Pro-Gly-Pro-OH", "The biologic description identifies the seven-position chain with free amino and carboxyl termini, including the Pro–Gly–Pro segment at positions 5–7. The depicted substance excludes modified derivatives."),
  "semax": peptideRegistry("semax", "Registry-defined Semax free peptide, excluding counterions", 7, 813.9, 9811102, 9811102, "H-Met-Glu-His-Phe-Pro-Gly-Pro-OH", "The biologic description specifies seven positions with free amino and carboxyl termini, including the Pro–Gly–Pro segment at positions 5–7. The registry names the molecule an ACTH (4–7) extension, not the full ACTH chain."),
  "epitalon": peptideRegistry("epitalon", "Registry-defined Epitalon tetrapeptide, excluding counterions", 4, 390.35, 219042, 219042, "H-Ala-Glu-Asp-Gly-OH", "The biologic description identifies four peptide positions with unblocked amino and carboxyl termini. This specifies the registered tetrapeptide rather than a tissue extract or other formulation."),
  "dsip": peptideRegistry("dsip", "Registry-defined delta sleep-inducing peptide (DSIP), excluding counterions", 9, 848.8, 68816, 68816, "H-Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu-OH", "The biologic description specifies nine peptide positions with free amino and carboxyl termini and a conventional alpha-aspartyl residue at position 5. It does not identify a beta-aspartyl analog or establish a clinical sleep effect."),
  abaloparatide: peptideRegistry("abaloparatide", "Abaloparatide free peptide, excluding counterions", 34, 3961, 76943386, 76943386, "H-Ala-Val-Ser-Glu-His-Gln-Leu-Leu-His-Asp-Lys-Gly-Lys-Ser-Ile-Gln-Asp-Leu-Arg-Arg-Arg-Glu-Leu-Leu-Glu-Lys-Leu-Leu-Aib-Lys-Leu-His-Thr-Ala-NH2", "The registry gives a 34-position chain with alpha-aminoisobutyric acid at position 29 and terminal alaninamide. These modifications are preserved."),
  cosyntropin: {
    form: "Cortrosyn label-defined ACTH(1–24) peptide, excluding formulation components", basis: { kind: "sequence", count: 24 },
    revision: "dated", massClaimId: "cosyntropin-backbone", massUrl: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c424fac-b114-41f6-aba8-cf710a34c26c", mass: 2934,
    claim: label("cosyntropin-backbone", "Cortrosyn (cosyntropin), repackaged label", "0c424fac-b114-41f6-aba8-cf710a34c26c", "2026-10-27", "Section 11 · Description",
      "Section 11 gives the open chain corresponding to the first 24 residues of natural ACTH, molecular formula C136H210N40O31S, molecular weight 2934 g/mol. CID 16129617 reports 2933.4 g/mol but its encoded stereochemistry conflicts with the natural ACTH sequence; the product label supplies the displayed backbone and mass.", "H-Ser-Tyr-Ser-Met-Glu-His-Phe-Arg-Trp-Gly-Lys-Pro-Val-Gly-Lys-Lys-Arg-Arg-Pro-Val-Lys-Val-Tyr-Pro-OH"),
  },
  desmopressin: peptideRegistry("desmopressin", "Desmopressin free peptide moiety, excluding acetate", 9, 1069.2, 5311065, 5311065, "deamino-Cys-Tyr-Phe-Gln-Asn-Cys-Pro-D-Arg-Gly-NH2", "The registry chemical description identifies 3-mercaptopropionic acid replacing the position-1 cysteine (deamino-Cys), the disulfide linkage 1–6, D-arginine at position 8 and terminal glycinamide. Backbone notation omits the registry's link index because the disulfide is annotated separately."),
  etelcalcetide: { ...peptideRegistry("etelcalcetide", "Etelcalcetide free-base conjugate, excluding hydrochloride", 7, 1048.3, 71511839, 71511839, "Ac-D-Cys-D-Ala-D-Arg-D-Arg-D-Arg-D-Ala-D-Arg-NH2.H-Cys-OH", "The registry specifies an N-acetylated, C-amidated seven-position D-peptide, with a separate L-cysteine attached through a disulfide at D-Cys1. The attached L-cysteine is part of the cited conjugate mass, not an eighth consecutively bonded backbone residue. Link indices are omitted from the notation and represented as a separate disulfide annotation."), basis: { kind: "cysteine_conjugate", count: 7, attached: "H-Cys-OH" } },
  exenatide: peptideRegistry("exenatide", "Exenatide free peptide, excluding formulation components", 39, 4187, 45588096, 45588096, "H-His-Gly-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Leu-Ser-Lys-Gln-Met-Glu-Glu-Glu-Ala-Val-Arg-Leu-Phe-Ile-Glu-Trp-Leu-Lys-Asn-Gly-Gly-Pro-Ser-Ser-Gly-Ala-Pro-Pro-Pro-Ser-NH2", "The registry biologic description specifies 39 sequence positions and an amide at the terminal serine."),
  glucagon: peptideRegistry("glucagon", "Glucagon free peptide, excluding counterions and formulation components", 29, 3482.7, 16132283, 16132283, "H-His-Ser-Gln-Gly-Thr-Phe-Thr-Ser-Asp-Tyr-Ser-Lys-Tyr-Leu-Asp-Ser-Arg-Arg-Ala-Gln-Asp-Phe-Val-Gln-Trp-Leu-Met-Asn-Thr-OH", "The registry biologic description specifies 29 peptide positions with an unblocked amino end and a free carboxyl end."),
  linaclotide: peptideRegistry("linaclotide", "Linaclotide free peptide with its three disulfide bonds", 14, 1526.8, 16158208, 16158208, "H-Cys-Cys-Glu-Tyr-Cys-Cys-Asn-Pro-Ala-Cys-Thr-Gly-Cys-Tyr-OH", "The registry chemical description specifies a 14-position chain with disulfides 1–6, 2–10 and 5–13. Terminal amino and carboxyl groups are unblocked; link indices are shown as separate annotations rather than backbone tokens."),
  lixisenatide: peptideRegistry("lixisenatide", "Lixisenatide free peptide, excluding counterions", 44, 4858, 90472060, 90472060, "H-His-Gly-Glu-Gly-Thr-Phe-Thr-Ser-Asp-Leu-Ser-Lys-Gln-Met-Glu-Glu-Glu-Ala-Val-Arg-Leu-Phe-Ile-Glu-Trp-Leu-Lys-Asn-Gly-Gly-Pro-Ser-Ser-Gly-Ala-Pro-Pro-Ser-Lys-Lys-Lys-Lys-Lys-Lys-NH2", "The registry gives 44 positions, with six lysines at positions 39–44 and terminal lysinamide."),
  plecanatide: peptideRegistry("plecanatide", "Plecanatide free peptide with its two disulfide bonds", 16, 1681.9, 70693500, 70693500, "H-Asn-Asp-Glu-Cys-Glu-Leu-Cys-Val-Asn-Val-Ala-Cys-Thr-Gly-Cys-Leu-OH", "The registry biologic description gives 16 positions with free termini and disulfides 4–12 and 7–15. The bond indices are shown separately from the backbone tokens."),
  teduglutide: peptideRegistry("teduglutide", "Teduglutide free peptide, excluding formulation components", 33, 3752.1, 16139605, 16139605, "H-His-Gly-Asp-Gly-Ser-Phe-Ser-Asp-Glu-Met-Asn-Thr-Ile-Leu-Asp-Asn-Leu-Ala-Ala-Arg-Asp-Phe-Ile-Asn-Trp-Leu-Ile-Gln-Thr-Lys-Ile-Thr-Asp-OH", "The registry specifies the 33-position sequence with free amino and carboxyl ends; Gly2 is retained as a filed sequence position."),
  teriparatide: peptideRegistry("teriparatide", "Teriparatide free peptide, PTH(1–34), excluding formulation components", 34, 4118, 16133850, 16133850, "H-Ser-Val-Ser-Glu-Ile-Gln-Leu-Met-His-Asn-Leu-Gly-Lys-His-Leu-Asn-Ser-Met-Glu-Arg-Val-Glu-Trp-Leu-Arg-Lys-Lys-Leu-Gln-Asp-Val-His-Asn-Phe-OH", "The registry describes a 34-position polypeptide with free amino and carboxyl ends. It is the peptide fragment, not the complete parent hormone."),
  "egf": matureChain("egf", "Canonical mature human epidermal growth factor; not a specific formulation", 971, 1023, 1207,
    "NSDSECPLSHDGYCLHDGVCMYIEALDKYACNCVVGYIGERCQYRDLKWWELR", "https://rest.uniprot.org/uniprotkb/P01133.txt",
    "UniProtKB P01133, canonical sequence version 2, entry version 251. CHAIN, DISULFID and SQ.", "Mature EGF contains three annotated intrachain disulfides; other EGF-like domains in the precursor are excluded. Filed mature disulfides: Cys6–Cys20, Cys14–Cys31, Cys33–Cys42."),
  "leptin": matureChain("leptin", "Canonical mature human leptin; not a specific formulation", 22, 167, 167,
    "VPIQKVQDDTKTLIKTIVTRINDISHTQSVSSKQKVTGLDFIPGLHPILTLSKMDQTLAVYQQILTSMPSRNVIQISNDLENLRDLLHVLAFSKSCHLPWASGLETLDSLGGVLEASGYSTEVVALSRLQGSLQDMLWQLDLSPGC", "https://www.rcsb.org/fasta/entry/8X85/display",
    "RCSB PDB 8X85, entity 2, deposited leptin sequence mapped to UniProtKB P41159.", "The deposited FASTA supports the mapped mature sequence. Modeled coordinate coverage may differ.", [leptinDisulfide]),
  "parathyroid-hormone": matureChain("parathyroid-hormone", "Canonical mature human parathyroid hormone; not a specific formulation", 32, 115, 115,
    "SVSEIQLMHNLGKHLNSMERVEWLRKKLQDVHNFVALGAPLAPRDAGSQRPRKKEDNVLVESHEKSLGEADKADVNVLTKAKSQ", "https://pubchem.ncbi.nlm.nih.gov/protein/P01270",
    "PubChem protein P01270, sequence section; UniProtKB P01270 identity and mature-chain mapping.", "Full mature PTH(1–84), not PTH(1–34) or a recombinant preparation."),
  "fgf21": matureChain("fgf21", "Canonical mature human fibroblast growth factor 21; not a specific formulation", 29, 209, 209,
    "HPIPDSSPLLQFGGQVRQRYLYTDDAQQTEAHLEIREDGTVGGAADQSPESLLQLKALKPGVIQILGVKTSRFLCQRPDGALYGSLHFDPEACSFRELLLEDGYNVYQSEAHGLPLHLPGNKSPHRDPAPRGPARFLPLPGLPPALPEPPGILAPQPPDVGSSDPLSMVGPSQGRSPSYAS", "https://rest.uniprot.org/uniprotkb/Q9NSA1.txt",
    "UniProtKB Q9NSA1, canonical sequence version 1, entry version 189. CHAIN and SQ.", "Full mature native chain; no covalent link annotation is filed here."),
  "prolactin": matureChain("prolactin", "Canonical mature human prolactin; not a specific formulation", 29, 227, 227,
    "LPICPGGAARCQVTLRDLFDRAVVLSHYIHNLSSEMFSEFDKRYTHGRGFITKAINSCHTSSLATPEDKEQAQQMNQKDFLSLIVSILRSWNEPLYHLVTEVRGMQEAPEAILSKAVEIEEQTKRLLEGMELIVSQVHPETKENEIYPVWSGLPSLQMADEESRLSAYYNLLHCLRRDSHKIDNYLKLLKCRIIHNNNC", "https://rest.uniprot.org/uniprotkb/P01236.txt",
    "UniProtKB P01236, canonical sequence version 1, entry version 222. CHAIN, DISULFID and SQ.", "Three annotated disulfides. Partial glycosylation and phosphorylation are reported in the entry; no single glycoform, occupancy, or mass is asserted. Filed mature disulfides: Cys4–Cys11, Cys58–Cys174, Cys191–Cys199."),
  "bdnf": matureChain("bdnf", "Canonical mature human brain-derived neurotrophic factor; single chain, not a formulation or assembly", 129, 247, 247,
    "HSDPARRGELSVCDSISEWVTAADKKTAVDMSGGTVTVLEKVPVSKGQLKQYFYETKCNPMGYTKEGCRGIDKRHWNSQCRTTQSYVRALTMDSKKRIGWRFIRIDTSCVCTLTIKRGR", "https://rest.uniprot.org/uniprotkb/P23560.txt",
    "UniProtKB P23560, canonical sequence version 1, entry version 236. CHAIN, DISULFID and SQ.", "The source distinguishes proBDNF (19–247) from the mature chain (129–247); it reports monomers and homodimers. Only one mature chain is depicted. Filed mature disulfides: Cys13–Cys80, Cys58–Cys109 and Cys68–Cys111."),
  "ngf": matureChain("ngf", "Canonical mature human beta nerve growth factor; single chain, not a formulation or assembly", 122, 241, 241,
    "SSSHPIFHRGEFSVCDSVSVWVGDKTTATDIKGKEVMVLGEVNINNSVFKQYFFETKCRDPNPVDSGCRGIDSKHWNSYCTTTHTFVKALTMDGKQAAWRFIRIDTACVCVLSRKAVRRA", "https://rest.uniprot.org/uniprotkb/P01138.txt",
    "UniProtKB P01138, canonical sequence version 3, entry version 243. CHAIN, DISULFID and SQ.", "The mapped human beta-NGF chain excludes the propeptide. UniProt reports a homodimer; the diagram is one chain, not a mouse NGF complex. Filed mature disulfides: Cys15–Cys80, Cys58–Cys108 and Cys68–Cys110."),
  "nt-3": matureChain("nt-3", "Canonical mature human neurotrophin-3; single chain, not a formulation or assembly", 139, 257, 257,
    "YAEHKSHRGEYSVCDSESLWVTDKSSAIDIRGHQVTVLGEIKTGNSPVKQYFYETRCKEARPVKNGCRGIDDKHWNSQCKTSQTYVRALTSENNKLVGWRWIRIDTSCVCALSRKIGRT", "https://rest.uniprot.org/uniprotkb/P20783.fasta",
    "UniProtKB P20783, canonical sequence version 1. FASTA sequence.", "Canonical human precursor FASTA, sequence version 1; extract the existing checked UniProt mature boundary. The disulfide and assembly evidence are filed as separate claims.", [nt3Disulfide, nt3Assembly]),
  "nt-4": matureChain("nt-4", "Canonical mature human neurotrophin-4; single chain, not a formulation or assembly", 81, 210, 210,
    "GVSETAPASRRGELAVCDAVSGWVTDRRTAVDLRGREVEVLGEVPAAGGSPLRQYFFETRCKADNAEEGGPGAGGGGCRGVDRRHWVSECKAKQSYVRALTADAQGRVGWRWIRIDTACVCTLLSRTGRA", "https://rest.uniprot.org/uniprotkb/P34130.txt",
    "UniProtKB P34130, canonical sequence version 1, entry version 212. CHAIN, DISULFID and SQ.", "The reviewed canonical human chain excludes the propeptide. Filed mature disulfides: Cys17–Cys90, Cys61–Cys119 and Cys78–Cys121. Assembly evidence is filed separately.", [nt4Assembly]),
  "fgf1": matureChain("fgf1", "Human FGF1 canonical-entry chain 16–155; not a recombinant product", 16, 155, 155,
    "FNLPPGNYKKPKLLYCSNGGHFLRILPDGTVDGTRDRSDQHIQLQLSAESVGEVYIKSTETGQYLAMDTDGLLYGSQTPNEECLFLERLEENHYNTYISKKHAEKNWFVGLKKNGSCKRGPRTHYGQKAILFLPLPVSSD", "https://rest.uniprot.org/uniprotkb/P05230.txt",
    "UniProtKB P05230, canonical sequence version 1, entry version 261. CHAIN, REGION and SQ.", "The displayed 140-residue chain is the specified canonical-entry segment, excluding residues 1–15. Heparin-binding region: mature positions 112–128 (precursor 127–143). No covalent link annotation is filed."),
  "fgf2": matureChain("fgf2", "Human FGF2 canonical-entry chain 143–288; other starts excluded", 143, 288, 288,
    "PALPEDGGSGAFPPGHFKDPKRLYCKNGGFFLRIHPDGRVDGVREKSDPHIKLQLQAEERGVVSIKGVCANRYLAMKEDGRLLASKCVTDECFFFERLESNNYNTYRSRKYTSWYVALKRTGQYKLGSKTGPGQKAILFLPMSAKS", "https://rest.uniprot.org/uniprotkb/P09038.txt",
    "UniProtKB P09038, canonical sequence version 3, entry version 264. CHAIN, REGION and SQ.", "Only the 146-residue chain beginning at canonical position 143 is displayed. Other annotated starting positions and product forms are not represented. Heparin-binding region: mature positions 119–135 (precursor 261–277). No covalent link annotation is filed."),
  "fgf23": matureChain("fgf23", "Intact mature human FGF23; not a cleavage fragment or specific glycoform", 25, 251, 251,
    "YPNASPLLGSSWGGLIHLYTATARNSYHLQIHKNGHVDGAPHQTIYSALMIRSEDAGFVVITGVMSRRYLCMDFRGNIFGSHYFDPENCRFQHQTLENGYDVYHSPQYHFLVSLGRAKRAFLPGMNPPPYSQFLSRRNEIPLIHFNTPIPRRHTRSAEDDSERDPLNVLKPRARMTPAPASCSQELPSAEDNSPMASDPLGVVRGGRVNTHAGGTGPEGCRPFAKFI", "https://rest.uniprot.org/uniprotkb/Q9GZV9.txt",
    "UniProtKB Q9GZV9, canonical sequence version 1, entry version 226. CHAIN, SITE, MOD_RES, CARBOHYD, DISULFID and SQ.", "The intact 227-residue chain is displayed. The source maps cleavage at precursor 179–180. The N-terminal fragment spans 25–179; the C-terminal fragment spans 180–251. Cys71–Cys89 disulfide (precursor Cys95–Cys113). O-linked GalNAc is annotated at Thr147 and Thr154 (precursor 171 and 178). Phosphorylation is annotated at Ser156 (precursor 180). Occupancy and proteoform remain unspecified."),
  "igfbp-1": matureChain("igfbp-1", "Human IGFBP-1 canonical mature chain; no assigned proteoform", 26, 259, 259,
    "APWQCAPCSAEKLALCPPVSASCSEVTRSAGCGCCPMCALPLGAACGVATARCARGLSCRALPGEQQPLHALTRGQGACVQESDASAPHAAEAGSPESPESTEITEEELLDNFHLMAPSEEDHSILWDAISTYDGSKALHVTNIKKWKEPCRIELYRVVESLAKAQETSGEEISKFYLPNCNKNGFYHSRQCETSMDGEAGLCWCVYPWNGKRIPGSPEIRGDPNCQIYFNVQN", "https://rest.uniprot.org/uniprotkb/P08833.txt",
    "UniProtKB P08833, canonical sequence version 1, entry version 243. CHAIN, DOMAIN, DISULFID and SQ.", "PROSITE-annotated domains: mature 1–82 (IGFBP N-terminal) and 148–226 (thyroglobulin type-1). The RGD motif spans 221–223. The first six disulfide annotations are rule-based; the three C-terminal links are filed separately."),
  "igfbp-3": matureChain("igfbp-3", "Human IGFBP-3 canonical mature chain (isoform 1); no assigned proteoform", 28, 291, 291,
    "GASSAGLGPVVRCEPCDARALAQCAPPPAVCAELVREPGCGCCLTCALSEGQPCGIYTERCGSGLRCQPSPDEARPLQALLDGRGLCVNASAVSRLRAYLLPAPPAPGNASESEEDRSAGSVESPSVSSTHRVSDPKFHPLHSKIIIIKKGHAKDSQRYKVDYESQSTDTQNFSSESKRETEYGPCRREMEDTLNHLKFLNVLSPRGVHIPNCDKKGFYKKKQCRPSKGRKRGFCWCVDKYGQPLPGYTTKGKEDVHCYSMQSK", "https://rest.uniprot.org/uniprotkb/P17936.txt",
    "UniProtKB P17936, canonical sequence version 2, entry version 250. CHAIN, DOMAIN, DISULFID and SQ.", "Canonical isoform 1 only. PROSITE-annotated domains: 9–90 and 183–258; predicted IGF-binding region 1–107. Nine disulfides carry experimental evidence from the ternary complex structure PDB 7WRQ. N-glycosylation sites 89, 109 and 172 are annotated."),
  "hemoglobin-alpha": matureChain("hemoglobin-alpha", "Selected canonical human hemoglobin alpha chain; no assembly or cofactor mass", 2, 142, 142,
    "VLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSHGSAQVKGHGKKVADALTNAVAHVDDMPNALSALSDLHAHKLRVDPVNFKLLSHCLLVTLAAHLPAEFTPAVHASLDKFLASVSTVLTSKYR", "https://rest.uniprot.org/uniprotkb/P69905.txt",
    "UniProtKB P69905, canonical sequence version 2, entry version 220. CHAIN, BINDING and SQ.", "Source maps oxygen-associated His58 and proximal heme iron site His87 using PROSITE rules. This selected alpha chain is not the alpha2-beta2 hemoglobin assembly."),
  "hemoglobin-beta": matureChain("hemoglobin-beta", "Selected canonical human hemoglobin beta chain; no assembly or cofactor mass", 2, 147, 147,
    "VHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH", "https://rest.uniprot.org/uniprotkb/P68871.txt",
    "UniProtKB P68871, canonical sequence version 2, entry version 220. CHAIN, BINDING and SQ.", "Filed heme sites map to distal His63 and proximal His92. The 2,3-bisphosphoglycerate contact sites are mature positions 1, 2, 82 and 143. The beta chain is shown alone."),
  "myoglobin": matureChain("myoglobin", "Selected canonical human myoglobin chain; no assembly or cofactor mass", 2, 154, 154,
    "GLSDGEWQLVLNVWGKVEADIPGHGQEVLIRLFKGHPETLEKFDKFKHLKSEDEMKASEDLKKHGATVLTALGGILKKKGHHEAEIKPLAQSHATKHKIPVKYLEFISECIIQVLQSKHPGDFGADAQGAMNKALELFRKDMASNYKELGFQG", "https://rest.uniprot.org/uniprotkb/P02144.txt",
    "UniProtKB P02144, canonical sequence version 2, entry version 219. CHAIN, BINDING and SQ.", "His64 has oxygen and nitrite annotations based on similarity; the oxygen site also has PROSITE support. The proximal heme His93 has experimental backing (PDB 3RGK)."),
  "neuroglobin": matureChain("neuroglobin", "Selected canonical human neuroglobin chain; no assembly or cofactor mass", 1, 151, 151,
    "MERPEPELIRQSWRAVSRSPLEHGTVLFARLFALEPDLLPLFQYNCRQFSSPEDCLSSPEFLDHIRKVMLVIDAAVTNVEDLSSLEEYLASLGRKHRAVGVKLSSFSTVGESLLYMLEKCLGPAFTPATRAAWSQLYGAVVQAMSRGWDGE", "https://rest.uniprot.org/uniprotkb/Q9NPG2.txt",
    "UniProtKB Q9NPG2, canonical sequence version 1, entry version 183. CHAIN, BINDING, DISULFID and SQ.", "His64 and His96 are experimentally supported heme sites. Cys46–Cys55 is a redox-sensitive disulfide supported by experiments including PDB 4MPM. The bridge is not asserted to occupy every redox state."),
  "catalase": matureChain("catalase", "Selected canonical human catalase chain; no assigned cofactor or assembly mass", 2, 527, 527,
    "ADSRDPASDQMQHWKEQRAAQKADVLTTGAGNPVGDKLNVITVGPRGPLLVQDVVFTDEMAHFDRERIPERVVHAKGAGAFGYFEVTHDITKYSKAKVFEHIGKKTPIAVRFSTVAGESGSADTVRDPRGFAVKFYTEDGNWDLVGNNTPIFFIRDPILFPSFIHSQKRNPQTHLKDPDMVWDFWSLRPESLHQVSFLFSDRGIPDGHRHMNGYGSHTFKLVNANGEAVYCKFHYKTDQGIKNLSVEDAARLSQEDPDYGIRDLFNAIATGKYPSWTFYIQVMTFNQAETFPFNPFDLTKVWPHKDYPLIPVGKLVLNRNPVNYFAEVEQIAFDPSNMPPGIEASPDKMLQGRLFAYPDTHRHRLGPNYLHIPVNCPYRARVANYQRDGPMCMQDNQGGAPNYYPNSFGAPEQQPSALEHSIQYSGEVRRFNTANDDNVTQVRAFYVNVLNEEQRKRLCENIAGHLKDAQIFIQKKAVKNFTEVHPDYGSHIQALLDKYNAEKPKNAIHTFVQSGSHLAAREKANL", "https://rest.uniprot.org/uniprotkb/P04040.txt",
    "UniProtKB P04040, canonical sequence version 3, entry version 256. CHAIN, BINDING and SQ.", "Catalytic His74 and Asn147 and axial heme ligand Tyr357 are mapped. The selected catalase subunit omits assembly and bound cofactors."),
  "ferritin-heavy": matureChain("ferritin-heavy", "Selected canonical human ferritin heavy chain; no assigned cofactor or assembly mass", 1, 183, 183,
    "MTTASTSQVRQNYHQDSEAAINRQINLELYASYVYLSMSYYFDRDDVALKNFAKYFLHQSHEEREHAEKLMKLQNQRGGRIFLQDIKKPDCDDWESGLNAMECALHLEKNVNQSLLELHKLATDKNDPHLCDFIETHYLNEQVKAIKELGDHVTNLRKMGAPESGLAEYLFDKHTLGDSDNES", "https://rest.uniprot.org/uniprotkb/P02794.txt",
    "UniProtKB P02794, canonical sequence version 2, entry version 264. CHAIN, BINDING and SQ.", "The 183-residue chain includes the initiator methionine; an alternative processed chain starts at position 2. Filed iron contacts are 28, 63, 66, 108 and 142. A subunit does not specify the ferritin shell's iron loading."),
  "ferritin-light": matureChain("ferritin-light", "Selected canonical human ferritin light chain; no assigned cofactor or assembly mass", 2, 175, 175,
    "SSQIRQNYSTDVEAAVNSLVNLYLQASYTYLSLGFYFDRDDVALEGVSHFFRELAEEKREGYERLLKMQNQRGGRALFQDIKKPAEDEWGKTPDAMKAAMALEKKLNQALLDLHALGSARTDPHLCDFLETHFLDEEVKLIKKMGDHLTNLHRLGGPEAGLGEYLFERLTLKHD", "https://rest.uniprot.org/uniprotkb/P02792.txt",
    "UniProtKB P02792, canonical sequence version 2, entry version 244. CHAIN, BINDING and SQ.", "The selected 174-residue chain excludes initiator methionine. Filed Fe contacts map to Glu53, Glu56, Glu57, Glu60 and Glu63. Iron occupancy is outside the diagram's scope."),
  "sod1": matureChain("sod1", "Selected canonical human SOD1 chain; no assigned cofactor or assembly mass", 2, 154, 154,
    "ATKAVCVLKGDGPVQGIINFEQKESNGPVKVWGSIKGLTEGLHGFHVHEFGDNTAGCTSAGPHFNPLSRKHGGPKDEERHVGDLGNVTADKDGVADVSIEDSVISLSGDHCIIGRTLVVHEKADDLGKGGNEESTKTGNAGSRLACGVIGIAQ", "https://rest.uniprot.org/uniprotkb/P00441.txt",
    "UniProtKB P00441, canonical sequence version 2, entry version 280. CHAIN, BINDING and SQ.", "Cu and Zn contacts are mapped to the mature chain. Cys57–Cys146 is an experimentally supported disulfide. Metal sites describe the source annotation rather than a measured holoenzyme composition."),
  "sod2": matureChain("sod2", "Selected canonical human SOD2 chain; no assigned cofactor or assembly mass", 25, 222, 222,
    "KHSLPDLPYDYGALEPHINAQIMQLHHSKHHAAYVNNLNVTEEKYQEALAKGDVTAQIALQPALKFNGGGHINHSIFWTNLSPNGGGEPKGELLEAIKRDFGSFDKFKEKLTAASVGVQGSGWGWLGFNKERGHLQIAACPNQDPLQGTTGLIPLLGIDVWEHAYYLQYKNVRPDYLKAIWNVINWENVTERYMACKK", "https://www.rcsb.org/fasta/entry/2ADQ/display",
    "RCSB PDB 2ADQ entity 1 deposited sequence, mapped to UniProtKB P04179.", "The mature sequence matches PDB 2ADQ entity 1 (unmutated human SOD2, 198 deposited residues). Four manganese coordination residues are cited separately. No ion occupancy or assembly geometry is inferred.", [sod2MnSites]),
  "sod3": matureChain("sod3", "Selected canonical human SOD3 chain; no assigned cofactor or assembly mass", 19, 240, 240,
    "WTGEDSAEPNSDSAEWIRDMYAKVTEIWQEVMQRRDDDGALHAACQVQPSATLDAAQPRVTGVVLFRQLAPRAKLDAFFALEGFPTEPNSSSRAIHVHQFGDLSQGCESTGPHYNPLAVPHPQHPGDFGNFAVRDGSLWRYRAGLAASLAGPHSIVGRAVVVHAGEDDLGRGGNQASVENGNAGRRLACCVVGVCGPGLWERQAREHSERKKRRRESECKAA", "https://rest.uniprot.org/uniprotkb/P08294.txt",
    "UniProtKB P08294, canonical sequence version 2, entry version 237. CHAIN, BINDING and SQ.", "Mature Cu/Zn contacts and two filed intrachain links, Cys45–Cys190 and Cys107–Cys189, are mapped. Binding and connectivity labels do not establish glycoform or metal occupancy."),
  "albumin": matureChain("albumin", "Selected canonical human serum albumin chain; no assigned ligand or assembly mass", 25, 609, 609,
    "DAHKSEVAHRFKDLGEENFKALVLIAFAQYLQQCPFEDHVKLVNEVTEFAKTCVADESAENCDKSLHTLFGDKLCTVATLRETYGEMADCCAKQEPERNECFLQHKDDNPNLPRLVRPEVDVMCTAFHDNEETFLKKYLYEIARRHPYFYAPELLFFAKRYKAAFTECCQAADKAACLLPKLDELRDEGKASSAKQRLKCASLQKFGERAFKAWAVARLSQRFPKAEFAEVSKLVTDLTKVHTECCHGDLLECADDRADLAKYICENQDSISSKLKECCEKPLLEKSHCIAEVENDEMPADLPSLAADFVESKDVCKNYAEAKDVFLGMFLYEYARRHPDYSVVLLLRLAKTYETTLEKCCAAADPHECYAKVFDEFKPLVEEPQNLIKQNCELFEQLGEYKFQNALLVRYTKKVPQVSTPTLVEVSRNLGKVGSKCCKHPEAKRMPCAEDYLSVVLNQLCVLHEKTPVSDRVTKCCTESLVNRRPCFSALEVDETYVPKEFNAETFTFHADICTLSEKERQIKKQTALVELVKHKPKATKEQLKAVMDDFAAFVEKCCKADDKETCFAEEGKKLVAASQAALGL", "https://rest.uniprot.org/uniprotkb/P02768.txt",
    "UniProtKB P02768, canonical sequence version 2, entry version 299. CHAIN, DISULFID, BINDING, SQ.", "Seventeen intrachain disulfides and selected zinc and bilirubin contact sites are recorded in the cited entry. Cys34 is not one of the linked cysteines. No bound ligand or proteoform is assigned."),
  "apoa1": matureChain("apoa1", "Selected canonical human apolipoprotein A-I chain; no assigned ligand or assembly mass", 25, 267, 267,
    "DEPPQSPWDRVKDLATVYVDVLKDSGRDYVSQFEGSALGKQLNLKLLDNWDSVTSTFSKLREQLGPVTQEFWDNLEKETEGLRQEMSKDLEEVKAKVQPYLDDFQKKWQEEMELYRQKVEPLRAELQEGARQKLHELQEKLSPLGEEMRDRARAHVDALRTHLAPYSDELRQRLAARLEALKENGGARLAEYHAKATEHLSTLSEKAKPALEDLRQGLLPVLESFKVSFLSALEEYTKKLNTQ", "https://rest.uniprot.org/uniprotkb/P02647.txt",
    "UniProtKB P02647, canonical sequence version 1, entry version 281. CHAIN, SQ.", "The 243-residue mature chain is distinct from the 249-residue proapolipoprotein and the 242-residue truncated alternative. The entry annotates approximate tandem repeats. Lipoprotein particle stoichiometry is not depicted."),
  "apoe": matureChain("apoe", "Selected canonical human apolipoprotein E chain; no assigned ligand or assembly mass", 19, 317, 317,
    "KVEQAVETEPEPELRQQTEWQSGQRWELALGRFWDYLRWVQTLSEQVQEELLSSQVTQELRALMDETMKELKAYKSELEEQLTPVAEETRARLSKELQAAQARLGADMEDVCGRLVQYRGEVQAMLGQSTEELRVRLASHLRKLRKRLLRDADDLQKRLAVYQAGAREGAERGLSAIRERLGPLVEQGRVRAATVGSLAGQPLQERAQAWGERLRARMEEMGSRTRDRLDEVKEQVAEVRAKLEEQAQQIRLQAEAFQARLKSWFEPLVEDMQRQWAGLVEKVQAAVGTSAAPVPSDNH", "https://rest.uniprot.org/uniprotkb/P02649.txt",
    "UniProtKB P02649, canonical sequence version 1, entry version 281. CHAIN, REGION, SQ.", "The selected sequence has Cys112 and Arg158, distinguishing it from common alternative APOE allele sequences. The source annotates receptor binding at precursor positions 158–168 and lipid association at 210–290. No lipoprotein particle or clinical phenotype is inferred."),
  "lactoferrin": matureChain("lactoferrin", "Selected canonical human lactoferrin chain; no assigned ligand or assembly mass", 20, 710, 710,
    "GRRRSVQWCAVSQPEATKCFQWQRNMRKVRGPPVSCIKRDSPIQCIQAIAENRADAVTLDGGFIYEAGLAPYKLRPVAAEVYGTERQPRTHYYAVAVVKKGGSFQLNELQGLKSCHTGLRRTAGWNVPIGTLRPFLNWTGPPEPIEAAVARFFSASCVPGADKGQFPNLCRLCAGTGENKCAFSSQEPYFSYSGAFKCLRDGAGDVAFIRESTVFEDLSDEAERDEYELLCPDNTRKPVDKFKDCHLARVPSHAVVARSVNGKEDAIWNLLRQAQEKFGKDKSPKFQLFGSPSGQKDLLFKDSAIGFSRVPPRIDSGLYLGSGYFTAIQNLRKSEEEVAARRARVVWCAVGEQELRKCNQWSGLSEGSVTCSSASTTEDCIALVLKGEADAMSLDGGYVYTAGKCGLVPVLAENYKSQQSSDPDPNCVDRPVEGYLAVAVVRRSDTSLTWNSVKGKKSCHTAVDRTAGWNIPMGLLFNQTGSCKFDEYFSQSCAPGSDPRSNLCALCIGDEQGENKCVPNSNERYYGYTGAFRCLAENAGDVAFVKDVTVLQNTDGNNNEAWAKDLKLADFALLCLDGKRKPVTEARSCHLAMAPNHAVVSRMDKVERLKQVLLHQQAKFGRNGSDCPDKFCLFQSETKNLLFNDNTECLARLHGKTTYEKYLGPQYVAGITNLKKCSTSPLLEACEFLRK", "https://rest.uniprot.org/uniprotkb/P02788.txt",
    "UniProtKB P02788, canonical sequence version 6, entry version 271. CHAIN, DISULFID, BINDING, SQ.", "The entry lists sixteen disulfides and eight ferric iron-associated positions. The disulfides are shown as filed annotations, not individually asserted experimental determinations. The intact chain is distinct from released peptides. No glycoform or iron occupancy is assigned."),
  "tbg": matureChain("tbg", "Selected canonical human thyroxine-binding globulin chain; no assigned ligand or assembly mass", 21, 415, 415,
    "ASPEGKVTACHSSQPNATLYKMSSINADFAFNLYRRFTVETPDKNIFFSPVSISAALVMLSFGACCSTQTEIVETLGFNLTDTPMVEIQHGFQHLICSLNFPKKELELQIGNALFIGKHLKPLAKFLNDVKTLYETEVFSTDFSNISAAKQEINSHVEMQTKGKVVGLIQDLKPNTIMVLVNYIHFKAQWANPFDPSKTEDSSSFLIDKTTTVQVPMMHQMEQYYHLVDMELNCTVLQMDYSKNALALFVLPKEGQMESVEAAMSSKTLKKWNRLLQKGWVDLFVPKFSISATYDLGATLLKMGIQHAYSENADFSGLTEDNGLKLSNAAHKAVLHIGEKGTEAAAVPEVELSDQPENTFLHPIIQIDRSFMLLILERSTRSILFLGKVVNPTEA", "https://rest.uniprot.org/uniprotkb/P05543.txt",
    "UniProtKB P05543, canonical sequence version 2, entry version 233. CHAIN, BINDING, SQ.", "Two thyroxine-associated coordinates are annotated in the registry. The selected backbone does not specify post-translational glycosylation or a measured bound hormone state."),
  "transferrin": matureChain("transferrin", "Selected canonical human transferrin chain; no assigned ligand or assembly mass", 20, 698, 698,
    "VPDKTVRWCAVSEHEATKCQSFRDHMKSVIPSDGPSVACVKKASYLDCIRAIAANEADAVTLDAGLVYDAYLAPNNLKPVVAEFYGSKEDPQTFYYAVAVVKKDSGFQMNQLRGKKSCHTGLGRSAGWNIPIGLLYCDLPEPRKPLEKAVANFFSGSCAPCADGTDFPQLCQLCPGCGCSTLNQYFGYSGAFKCLKDGAGDVAFVKHSTIFENLANKADRDQYELLCLDNTRKPVDEYKDCHLAQVPSHTVVARSMGGKEDLIWELLNQAQEHFGKDKSKEFQLFSSPHGKDLLFKDSAHGFLKVPPRMDAKMYLGYEYVTAIRNLREGTCPEAPTDECKPVKWCALSHHERLKCDEWSVNSVGKIECVSAETTEDCIAKIMNGEADAMSLDGGFVYIAGKCGLVPVLAENYNKSDNCEDTPEAGYFAIAVVKKSASDLTWDNLKGKKSCHTAVGRTAGWNIPMGLLYNKINHCRFDEFFSEGCAPGSKKDSSLCKLCMGSGLNLCEPNNKEGYYGYTGAFRCLVEKGDVAFVKHQTVPQNTGGKNPDPWAKNLNEKDYELLCLDGTRKPVEEYANCHLARAPNHAVVTRKDKEACVHKILRQQQHLFGSNVTDCSGNFCLFRSETKDLLFRDDTVCLAKLHDRNTYEKYLGEEYVKAVGNLRKCSTSSLLEACTFRRP", "https://rest.uniprot.org/uniprotkb/P02787.txt",
    "UniProtKB P02787, canonical sequence version 5, entry version 272. CHAIN, DISULFID, BINDING, SQ.", "Nineteen intrachain disulfides and eight ferric iron-associated positions are filed with literature and structural references in the entry. No measured metal occupancy, carbonate state or glycoform is assigned."),
  "transthyretin": matureChain("transthyretin", "Selected canonical human transthyretin chain; no assigned ligand or assembly mass", 21, 147, 147,
    "GPTGTGESKCPLMVKVLDAVRGSPAINVAVHVFRKAADDTWEPFASGKTSESGELHGLTTEEEFVEGIYKVEIDTKSYWKALGISPFHEHAEVVFTANDSGPRRYTIAALLSPYSYSTTAVVTNPKE", "https://rest.uniprot.org/uniprotkb/P02766.txt",
    "UniProtKB P02766, canonical sequence version 1, entry version 277. CHAIN, BINDING, SQ.", "Three thyroxine-associated positions are recorded. The selected backbone represents one subunit, not the native tetramer or an amyloid assembly. No ligand occupancy is implied."),
  "gm-csf": matureChain("gm-csf", "Selected canonical human GM-CSF chain; no assigned glycoform or assembly mass", 18, 144, 144,
    "APARSPSPSTQPWEHVNAIQEARRLLNLSRDTAAEMNETVEVISEMFDLQEPTCLQTRLELYKQGLRGSLTKLKGPLTMMASHYKQHCPPTPETSCATQIITFESFKENLKDFLLVIPFDCWEPVQE", "https://rest.uniprot.org/uniprotkb/P04141.txt",
    "UniProtKB P04141, canonical sequence version 1, entry version 226. CHAIN, DISULFID and SQ.", "The filed canonical chain contains two experimentally supported disulfides, mature Cys54–Cys96 and Cys88–Cys121. This reference is not a product-specific recombinant glycoform."),
  "il-3": matureChain("il-3", "Selected canonical human interleukin-3 chain; no assigned glycoform or assembly mass", 20, 152, 152,
    "APMTQTTPLKTSWVNCSNMIDEIITHLKQPPLPLLDFNNLNGEDQDILMENNLRRPNLEAFNRAVKSLQNASAIESILKNLLPCLPLATAAPTRHPIHIKDGDWNEFRRKLTFYLKTLENAQAQQTTLSLAIF", "https://precision.fda.gov/ginas/app/ui/substances/42c718a0-c299-4e98-a5e1-2c46758395f8",
    "FDA GSRS, UNII VPB6TR49WU, record version 4. Protein Subunits and Protein Disulfide Links.", "FDA GSRS lists the complete 133-position human subunit and disulfide Cys16–Cys84. Its mature sequence matches positions 20–152 of the PubChem P08700 precursor record. The registry's N-glycosylation sites do not establish glycan occupancy.", [il3PrecursorReference]),
  "kit-ligand": matureChain("kit-ligand", "Selected canonical human KIT ligand chain; no assigned glycoform or assembly mass", 26, 273, 273,
    "EGICRNRVTNNVKDVTKLVANLPKDYMITLKYVPGMDVLPSHCWISEMVVQLSDSLTDLLDKFSNISEGLSNYSIIDKLVNIVDDLVECVKENSSKDLKKSFKSPEPRLFTPEEFFRIFNRSIDAFKDFVVASETSDCVVSSTLSPEKDSRVSVTKPFMLPPVAASSLRNDSSSSNRKAKNPPGDSSLHWAAMALPALFSLIIGFAFGALYWKKRQPSLTRAVENIQINEEDNEISMLQEKEREFQEV", "https://rest.uniprot.org/uniprotkb/P21583.txt",
    "UniProtKB P21583, canonical sequence version 1, entry version 216. CHAIN, DISULFID, TOPO_DOM, TRANSMEM and SQ.", "The selected mature membrane-associated chain spans precursor 26–273. The separately filed soluble chain spans 26–190 (mature 1–165). The source annotates extracellular positions 26–214, a transmembrane segment 215–237 and a cytoplasmic region 238–273. Two disulfides are filed within the extracellular region; no dimer geometry is assigned."),
  "thrombopoietin": matureChain("thrombopoietin", "Selected canonical human thrombopoietin chain; no assigned glycoform or assembly mass", 22, 353, 353,
    "SPAPPACDLRVLSKLLRDSHVLHSRLSQCPEVHPLPTPVLLPAVDFSLGEWKTQMEETKAQDILGAVTLLLEGVMAARGQLGPTCLSSLLGQLSGQVRLLLGALQSLLGTQLPPQGRTTAHKDPNAIFLSFQHLLRGKVRFLMLVGGSTLCVRRAPPTTAVPSRTSLVLTLNELPNRTSGLLETNFTASARTTGSGLLKWQQGFRAKIPGLLNQTSRSLDQIPGYLNRIHELLNGTRGLFPGPSRRTLGAPDISSGTSDTGSLPPNLQPGYSPSPTHPPTGQYTLFPLPPTLPTPVVQLHPLLPDPSAPTPTPTSPLLNTSYTHSQNLSQEG", "https://rest.uniprot.org/uniprotkb/P40225.txt",
    "UniProtKB P40225, canonical sequence version 1, entry version 214. CHAIN, DISULFID, REGION and SQ.", "Two experimentally supported disulfides are filed at mature positions 7–151 and 29–85. The registry annotates a disordered C-terminal region from precursor 257–353 (mature 236–332). This reference does not establish glycosylation state or represent mimetic peptides."),
  "cardiac-troponin-i": matureChain("cardiac-troponin-i", "Selected canonical human cardiac troponin I chain; no assigned proteoform or assembly mass", 2, 210, 210,
    "ADGSSDAAREPRPAPAPIRRRSSNYRAYATEPHAKKKSKISASRKLQLKTLLLQIAKQELEREAEERRGEKGRALSTRCQPLELAGLGFAELQDLCRQLHARVDKVDEERYDIEAKVTKNITEIADLTQKIFDLRGKFKRPTLRRVRISADAMMQALLGARAKESLDLRAHLKQVKKEDTEKENREVGDWRKNIDALSGMEGRKKKFES", "https://rest.uniprot.org/uniprotkb/P19429.txt",
    "UniProtKB P19429, canonical sequence version 3, entry version 231. INIT_MET, CHAIN, MOD_RES, REGION, SITE and SQ.", "The entry records removal of the initiating methionine and experimental N-acetylalanine at mature position 1. Mature Ser22 and Ser23 have experimentally supported phosphorylation annotations. Troponin C, actin and troponin T interaction coordinates are filed separately. The displayed sequence does not establish modification occupancy or the native complex."),
  "cardiac-troponin-t": matureChain("cardiac-troponin-t", "Selected canonical human cardiac troponin T chain; no assigned proteoform or assembly mass", 2, 298, 298,
    "SDIEEVVEEYEEEEQEEAAVEEEEDWREDEDEQEEAAEEDAEAEAETEETRAEEDEEEEEAKEAEDGPMEESKPKPRSFMPNLVPPKIPDGERVDFDDIHRKRMEKDLNELQALIEAHFENRKKEEEELVSLKDRIERRRAERAEQQRIRNEREKERQNRLAEERARREEEENRRKAEDEARKKKALSNMMHFGGYIQKQAQTERKSGKRQTEREKKKKILAERRKVLAIDHLNEDQLREKAKELWQSIYNLEAEKFDLQEKFKQQKYEINVLRNRINDNQKVSKTRGKAKVTGRWK", "https://rest.uniprot.org/uniprotkb/P45379.txt",
    "UniProtKB P45379, canonical sequence version 3, entry version 230. INIT_MET, CHAIN, MOD_RES, VAR_SEQ and SQ.", "The entry records a canonical 297-residue mature backbone and alternative splice deletions, which are not interchangeable. N-terminal acetylation and phosphorylation annotations at mature Ser1 and phosphorylation at Thr203, Ser207, Thr212 and Thr293 are filed by similarity, not as direct observations in this chain. No specific proteoform or assay target fragment is assigned."),
  "amh": matureChain("amh", "Selected human AMH C-terminal processed chain; not the prodomain or dimer", 452, 560, 560,
    "SAGATAADGPCALRELSVDLRAERSVLIPETYQANNCQGVCGWPQSDRNPRYGNHVVLLLKMQVRGAALARPPCCVPTAYAGKLLISLSEERISAHHVPNMVATECGCR", "https://rest.uniprot.org/uniprotkb/P03971.txt",
    "UniProtKB P03971, canonical sequence version 3, entry version 219. CHAIN, PROPEP, DISULFID, REGION and SQ.", "Three experimentally supported intrachain disulfides are filed at mature Cys11–Cys75, Cys37–Cys106 and Cys41–Cys108. Mature Cys74 is an interchain linkage site, not an intrachain bond. The prodomain and native dimer assembly are not displayed."),
  "renin": matureChain("renin", "Selected human mature renin chain; no assigned glycoform", 67, 406, 406,
    "LTLGNTTSSVILTNYMDTQYYGEIGIGTPPQTFKVVFDTGSSNVWVPSSKCSRLYTACVYHKLFDASDSSSYKHNGTELTLRYSTGTVSGFLSQDIITVGGITVTQMFGEVTEMPALPFMLAEFDGVVGMGFIEQAIGRVTPIFDNIISQGVLKEDVFSFYYNRDSENSQSLGGQIVLGGSDPQHYEGNFHYINLIKTGVWQIQMKGVSVGSSTLLCEDGCLALVDTGASYISGSTSSIEKLMEALGAKKRLFDYVVKCNEGPTLPDISFHLGGKEYTLTSADYVFQESYSSKKLCTLAIHAMDIPPPTGPTWALGATFIRKFYTEFDRRNNRIGFALAR", "https://precision.fda.gov/ginas/app/ui/substances/2MS130CE0A",
    "FDA GSRS, UNII 2MS130CE0A, record version 21. Protein Subunits and Protein Disulfide Links.", "The registry lists a complete 340-residue subunit with disulfides Cys51–Cys58, Cys217–Cys221 and Cys259–Cys296. The sequence matches precursor positions 67–406 of PubChem P00797. N-linked sites at mature Asn5 and Asn75 do not establish occupancy.", [reninPrecursorReference]),
  calcitonin: peptideRegistry("calcitonin", "Salmon calcitonin (CID 16220016), not human calcitonin", 32, 3431.9, 16220016, 16220016, "H-Cys-Ser-Asn-Leu-Ser-Thr-Cys-Val-Leu-Gly-Lys-Leu-Ser-Gln-Glu-Leu-His-Lys-Leu-Gln-Thr-Tyr-Pro-Arg-Thr-Asn-Thr-Gly-Ser-Gly-Thr-Pro-NH2", "The salmon registry specifies a 32-residue chain with a Cys1–Cys7 disulfide and C-terminal prolinamide. Link indices are rendered separately from sequence notation. The human hormone is not interchangeable with this selected form."),
  "tb-500": peptideRegistry("tb-500", "Registry-defined N-acetylated seven-residue TB-500 fragment, excluding acetate", 7, 889.0, 62707662, 62707662, "Ac-Leu-Lys-Lys-Thr-Glu-Thr-Gln-OH", "The registry identifies the N-acetylated seven-residue fragment with a free carboxyl end. This is not full-length thymosin beta-4."),
  humanin: registryBackbone("humanin", "Registry-defined 24-residue Humanin research sequence", 24, "H-Met-Ala-Pro-Arg-Gly-Phe-Ser-Cys-Leu-Leu-Leu-Leu-Thr-Ser-Glu-Ile-Asp-Leu-Pro-Val-Lys-Arg-Arg-Ala-OH", "https://pubchem.ncbi.nlm.nih.gov/compound/16131438", "PubChem CID 16131438. Biologic Description · IUPAC Condensed.", "The registry identifies the 24-residue reference peptide. The original report and correction delimit the reading-frame interpretation; depiction does not establish endogenous production, localization or a native assembly."),
  shlp2: registryBackbone("shlp2", "Registry-defined 26-residue SHLP2 research sequence", 26, "H-Met-Gly-Val-Lys-Phe-Phe-Thr-Leu-Ser-Thr-Arg-Phe-Phe-Pro-Ser-Val-Gln-Arg-Ala-Val-Pro-Leu-Trp-Thr-Asn-Ser-OH", "https://pubchem.ncbi.nlm.nih.gov/compound/171716852", "PubChem CID 171716852. Compound title and identity.", "The registry identifies the same 26-residue sequence filed in the catalog's small reading-frame report. Depiction does not establish native proteoform, tissue abundance or assembly."),
  filgrastim: registryBackbone("filgrastim", "FDA GSRS-defined filgrastim recombinant chain", 175, "Met-Thr-Pro-Leu-Gly-Pro-Ala-Ser-Ser-Leu-Pro-Gln-Ser-Phe-Leu-Leu-Lys-Cys-Leu-Glu-Gln-Val-Arg-Lys-Ile-Gln-Gly-Asp-Gly-Ala-Ala-Leu-Gln-Glu-Lys-Leu-Cys-Ala-Thr-Tyr-Lys-Leu-Cys-His-Pro-Glu-Glu-Leu-Val-Leu-Leu-Gly-His-Ser-Leu-Gly-Ile-Pro-Trp-Ala-Pro-Leu-Ser-Ser-Cys-Pro-Ser-Gln-Ala-Leu-Gln-Leu-Ala-Gly-Cys-Leu-Ser-Gln-Leu-His-Ser-Gly-Leu-Phe-Leu-Tyr-Gln-Gly-Leu-Leu-Gln-Ala-Leu-Glu-Gly-Ile-Ser-Pro-Glu-Leu-Gly-Pro-Thr-Leu-Asp-Thr-Leu-Gln-Leu-Asp-Val-Ala-Asp-Phe-Ala-Thr-Thr-Ile-Trp-Gln-Gln-Met-Glu-Glu-Leu-Gly-Met-Ala-Pro-Ala-Leu-Gln-Pro-Thr-Gln-Gly-Ala-Met-Pro-Ala-Phe-Ala-Ser-Ala-Phe-Gln-Arg-Arg-Ala-Gly-Gly-Val-Leu-Val-Ala-Ser-His-Leu-Gln-Ser-Phe-Leu-Glu-Val-Ser-Tyr-Arg-Val-Leu-Arg-His-Leu-Ala-Gln-Pro", "https://precision.fda.gov/ginas/app/ui/substances/PVI5M0M1GW", "FDA GSRS, UNII PVI5M0M1GW, record version 62. Protein Subunits and Protein Disulfide Links.", "The complete 175-residue recombinant chain includes an N-terminal methionine. FDA GSRS files two disulfides, Cys37–Cys43 and Cys65–Cys75. No formulation or product-specific mass is assigned."),
  follistatin: matureChain("follistatin", "Selected canonical FS315 human follistatin chain, not FS288", 30, 344, 344,
    "GNCWLRQAKNGRCQVLYKTELSKEECCSTGRLSTSWTEEDVNDNTLFKWMIFNGGAPNCIPCKETCENVDCGPGKKCRMNKKNKPRCVCAPDCSNITWKGPVCGLDGKTYRNECALLKARCKEQPELEVQYQGRCKKTCRDVFCPGSSTCVVDQTNNAYCVTCNRICPEPASSEQYLCGNDGVTYSSACHLRKATCLLGRSIGLAYEGKCIKAKSCEDIQCTGGKKCLWDFKVGRGRCSLCDELCPDSKSDEPVCASDNATYASECAMKEAACSSGVLLEVKHSGSCNSISEDTEEEEEDEDQDYSFPISSILEW", "https://rest.uniprot.org/uniprotkb/P19883.txt",
    "UniProtKB P19883, canonical sequence version 2, entry version 226. CHAIN, DISULFID, VAR_SEQ, CARBOHYD and SQ.", "The selected FS315 chain has eighteen experimentally supported intrachain disulfide annotations. FS288 lacks canonical precursor positions 318–344. Two N-linked sites are registry predictions, not measured occupancy. No activin-bound assembly is depicted.", [], "fst-uniprot"),
  "becaplermin": registryChains("becaplermin", "Registry-defined becaplermin homodimer", ["SLGSLTIAEPAMIAECKTRTEVFEISRRLIDRTNANFLVWPPCVEVQRCSGCCNNRNVQCRPTQVQLRPVQVRKIEIVRKKPIFKKATVTLEDHLACKCETVAAARPVT","SLGSLTIAEPAMIAECKTRTEVFEISRRLIDRTNANFLVWPPCVEVQRCSGCCNNRNVQCRPTQVQLRPVQVRKIEIVRKKPIFKKATVTLEDHLACKCETVAAARPVT"], "https://precision.fda.gov/ginas/app/ui/substances/71bac0db-7b95-4827-9e59-2f9ff790b5c6", "FDA GSRS, UNII 1B56C968OA, record version 29. Protein Subunits and Protein Disulfide Links.", "Two identical 109-residue recombinant subunits and eight filed disulfide links; not a 241-residue precursor. No formulation-specific mass assigned."),
  "dulaglutide": registryChains("dulaglutide", "Registry-defined dulaglutide fusion-protein dimer", ["HGEGTFTSDVSSYLEEQAAKEFIAWLVKGGGGGGGSGGGGSGGGGSAESKYGPPCPPCPAPEAAGGPSVFLFPPKPKDTLMISRTPEVTCVVVDVSQEDPEVQFNWYVDGVEVHNAKTKPREEQFNSTYRVVSVLTVLHQDWLNGKEYKCKVSNKGLPSSIEKTISKAKGQPREPQVYTLPPSQEEMTKNQVSLTCLVKGFYPSDIAVEWESNGQPENNYKTTPPVLDSDGSFFLYSRLTVDKSRWQEGNVFSCSVMHEALHNHYTQKSLSLSLG","HGEGTFTSDVSSYLEEQAAKEFIAWLVKGGGGGGGSGGGGSGGGGSAESKYGPPCPPCPAPEAAGGPSVFLFPPKPKDTLMISRTPEVTCVVVDVSQEDPEVQFNWYVDGVEVHNAKTKPREEQFNSTYRVVSVLTVLHQDWLNGKEYKCKVSNKGLPSSIEKTISKAKGQPREPQVYTLPPSQEEMTKNQVSLTCLVKGFYPSDIAVEWESNGQPENNYKTTPPVLDSDGSFFLYSRLTVDKSRWQEGNVFSCSVMHEALHNHYTQKSLSLSLG"], "https://gsrs.ncats.nih.gov/ginas/app/ui/substances/74567584-5712-456f-8c55-feb175766ec5", "NIH NCATS GSRS, UNII WTT295HSY5, historical record version 26. Protein Subunits and Protein Disulfide Links.", "Two identical 275-residue fusion chains and six filed disulfide links from historical registry version 26. No measured glycoform or product-specific mass assigned."),
  "epo": registryChains("epo", "Selected recombinant human epoetin reference chain", ["APPRLICDSRVLERYLLEAKEAENITTGCAEHCSLNENITVPDTKVNFYAWKRMEVGQQAVEVWQGLALLSEAVLRGQALLVNSSQPWEPLQLHVDKAVSGLRSLTTLLRALGAQKEAISPPDAASAAPLRTITADTFRKLFRVYSNFLRGKLKLYTGEACRTGD"], "https://precision.fda.gov/ginas/app/ui/substances/64FS3BFH5W", "FDA GSRS, UNII 64FS3BFH5W, record version 32. Protein Subunits, Protein Glycosylation and Protein Disulfide Links.", "The registry lists one 165-residue recombinant subunit, two disulfide links, three N-linked sites and one O-linked site. No native proteoform or glycan occupancy assigned."),
  "adiponectin": matureChain("adiponectin", "Selected canonical human adiponectin chain", 19, 244, 244, "ETTTQGPGVLLPLPKGACTGWMAGIPGHPGHNGAPGRDGRDGTPGEKGEKGDPGLIGPKGDIGETGVPGAEGPRGFPGIQGRKGEPGEGAYVYRSAFSVGLETYVTIPNMPIRFTKIFYNQQNHYDGSTGKFHCNIPGLYYFAYHITVYMKDVKVSLFKKDKAMLFTYDQYQENNVDQASGSVLLHLEVGDQVWLQVYGEGERNGLYADNDNDSTFTGFLLYHDTN", "https://rest.uniprot.org/uniprotkb/Q15848.txt", "UniProtKB Q15848, canonical sequence version 1, entry version 234. CHAIN, DISULFID, CARBOHYD, SQ.", "Selected canonical adiponectin subunit, not a trimer, hexamer or higher oligomer. Interchain Cys36 in precursor coordinates is marked without assigning a partner. The cited glycosylation sites do not assign occupancy."),
  "angiotensinogen": matureChain("angiotensinogen", "Selected canonical human angiotensinogen chain", 25, 476, 476, "DRVYIHPFHLVIHNESTCEQLAKANAGKPKDPTFIPAPIQAKTSPVDEKALQDQLVLVAAKLDTEDKLRAAMVGMLANFLGFRIYGMHSELWGVVHGATVLSPTAVFGTLASLYLGALDHTADRLQAILGVPWKDKNCTSRLDAHKVLSALQAVQGLLVAQGRADSQAQLLLSTVVGVFTAPGLHLKQPFVQGLALYTPVVLPRSLDFTELDVAAEKIDRFMQAVTGWKTGCSLMGASVDSTLAFNTYVHFQGKMKGFSLLAEPQEFWVDNSTSVSVPMLSGMGTFQHWSDIQDNFSVTQVPFTESACLLLIQPHYASDLDKVEGLTFQQNSLNWMKKLSPRTIHLTMPQLVLQGSYDLQDLLAQAELPAILHTELNLQKLSNDRIRVGEVLNSIFFELEADEREPTESTQQLNKPEVLEVTLNRPFLFAVYDQSATALHFLGRVANPLSTA", "https://rest.uniprot.org/uniprotkb/P01019.txt", "UniProtKB P01019, canonical sequence version 4, entry version 263. CHAIN, DISULFID, CARBOHYD, SQ.", "Selected current canonical 476-residue precursor version 4; mature chain 452 residues. Angiotensin I occupies mature positions 1–10; shorter angiotensin peptides are not drawn as separate chains. No glycoform is assigned."),
  "mitochondrial-ferritin": matureChain("mitochondrial-ferritin", "Selected canonical human mitochondrial ferritin chain", 50, 242, 242, "AAAASSRDPTGPAAGPSRVRQNFHPDSEAAINRQINLELYASYVYLSMAYYFSRDDVALNNFSRYFLHQSREETEHAEKLMRLQNQRGGRIRLQDIKKPEQDDWESGLHAMECALLLEKNVNQSLLELHALASDKGDPHLCDFLETYYLNEQVKSIKELGDHVHNLVKMGAPDAGLAEYLFDTHTLGNENKQN", "https://rest.uniprot.org/uniprotkb/Q8N4E7.txt", "UniProtKB Q8N4E7, canonical sequence version 1, entry version 164. CHAIN, TRANSIT, BINDING, SQ.", "Selected mitochondrial ferritin subunit. Transit peptide 1–49 is a predicted boundary in the source. Iron-associated sites are separately filed, without assigning occupancy or the 24-subunit particle."),
  "plgf": matureChain("plgf", "Selected canonical human placenta growth factor (PlGF) chain", 19, 221, 221, "LPAVPPQQWALSAGNGSSEVEVVPFQEVWGRSYCRALERLVDVVSEYPSEVEHMFSPSCVSLLRCTGCCGDENLHCVPVETANVTMQLLKIRSGDRPSYVELTFSQHVRCECRHSPGRQSPDMPGDFRADAPSFLPPRRSLPMLFRMEWGCALTGSQSAVWPSSPVPEEIPRMHPGRNGKKQQRKPLREKMKPERCGDAVPRR", "https://rest.uniprot.org/uniprotkb/P49763.txt", "UniProtKB P49763, canonical sequence version 2, entry version 210. CHAIN, DISULFID, CARBOHYD, SQ.", "Selected canonical placenta growth factor chain; alternate splice forms differ. UniProt files three intrachain links and two interchain sites without explicit experimental evidence codes on those bond annotations. N-linked sites are predicted, not measured occupancy."),
  "resistin": matureChain("resistin", "Selected canonical human resistin chain", 19, 108, 108, "KTLCSMEEAINERIQEVAGSLIFRAISSIGLECQSVTSRGDLATCPRGFAVTGCTCGSACGSWDVRAETTCHCQCAGMDWTGARCCRVQP", "https://rest.uniprot.org/uniprotkb/Q9HD89.txt", "UniProtKB Q9HD89, canonical sequence version 1, entry version 177. CHAIN, DISULFID, SQ.", "Selected canonical human resistin chain. All six disulfide annotations are inferred by similarity to mouse UniProtKB Q99P87, not direct human structural evidence. No oligomeric geometry is drawn."),
  "shbg": matureChain("shbg", "Selected canonical human sex hormone-binding globulin chain", 30, 402, 402, "LRPVLPTQSAHDPPAVHLSNGPGQEPIAVMTFDLTKITKTSSSFEVRTWDPEGVIFYGDTNPKDDWFMLGLRDGRPEIQLHNHWAQLTVGAGPRLDDGRWHQVEVKMEGDSVLLEVDGEEVLRLRQVSGPLTSKRHPIMRIALGGLLFPASNLRLPLVPALDGCLRRDSWLDKQAEISASAPTSLRSCDVESNPGIFLPPGTQAEFNLRDIPQPHAEPWAFSLDLGLKQAAGSGHLLALGTPENPSWLSLHLQDQKVVLSSGSGPGLDLPLVLGLPLQLKLSMSRVVLSQGSKMKALALPPLGLAPLLNLWAKPQGRLFLGALPGEDSSTSFCLNGLWAQGQRLDVDQALNRSHEIWTHSCPQSPGNGTDASH", "https://rest.uniprot.org/uniprotkb/P04278.txt", "UniProtKB P04278, canonical sequence version 2, entry version 227. CHAIN, DISULFID, CARBOHYD, SQ.", "Selected canonical SHBG subunit; not the dimer. The two disulfides and three glycosylation sites carry experimental references in UniProt. No steroid occupancy or glycoform is assigned."),
  "vegf-b": matureChain("vegf-b", "Selected canonical human VEGF-B186 chain", 22, 207, 207, "PVSQPDAPGHQRKVVSWIDVYTRATCQPREVVVPLTVELMGTVAKQLVPSCVTVQRCGGCCPDDGLECVPTGQHQVRMQILMIRYPSSQLGEMSLEEHSQCECRPKKKDSAVKPDRAATPHHRPQPRSVPGWDSAPGAPSPADITHPTPAPGPSAHAAPSTTSALTPGPAAAAADAAASSVAKGGA", "https://rest.uniprot.org/uniprotkb/P49765.txt", "UniProtKB P49765, canonical sequence version 2, entry version 199. CHAIN, DISULFID, SQ.", "Selected canonical VEGF-B186 subunit, not VEGF-B167 or the dimer. UniProt and FDA GSRS UNII JG1FEF9A4V agree on the 186-residue subunit and three intrachain and two interchain sites."),
  "vitamin-d-binding-protein": matureChain("vitamin-d-binding-protein", "Selected canonical human vitamin D-binding protein chain", 17, 474, 474, "LERGRDYEKNKVCKEFSHLGKEDFTSLSLVLYSRKFPSGTFEQVSQLVKEVVSLTEACCAEGADPDCYDTRTSALSAKSCESNSPFPVHPGTAECCTKEGLERKLCMAALKHQPQEFPTYVEPTNDEICEAFRKDPKEYANQFMWEYSTNYGQAPLSLLVSYTKSYLSMVGSCCTSASPTVCFLKERLQLKHLSLLTTLSNRVCSQYAAYGEKKSRLSNLIKLAQKVPTADLEDVLPLAEDITNILSKCCESASEDCMAKELPEHTVKLCDNLSTKNSKFEDCCQEKTAMDVFVCTYFMPAAQLPELPDVELPTNKDVCDPGNTKVMDKYTFELSRRTHLPEVFLSKVLEPTLKSLGECCDVEDSTTCFNAKGPLLKKELSSFIDKGQELCADYSENTFTEYKKKLAERLKAKLPDATPTELAKLVNKHSDFASNCCSINSPPLYCDSEIDAELKNIL", "https://rest.uniprot.org/uniprotkb/P02774.txt", "UniProtKB P02774, canonical sequence version 2, entry version 247. CHAIN, DISULFID, SQ.", "Selected canonical vitamin D-binding protein chain. Fourteen filed disulfide annotations are shown as registry annotations, not all individually experimentally established; the source provides a PROSITE rule for 74–83. Vitamin D or actin occupancy is not assigned."),
  "interferon-alfa": matureChain("interferon-alfa", "Selected canonical human interferon alpha-2 (IFNA2) chain", 24, 188, 188, "CDLPQTHSLGSRRTLMLLAQMRRISLFSCLKDRHDFGFPQEEFGNQFQKAETIPVLHEMIQQIFNLFSTKDSSAAWDETLLDKFYTELYQQLNDLEACVIQGVGVTETPLMKEDSILAVRKYFQRITLYLKEKKYSPCAWEVVRAEIMRSFSLSTNLQESLRSKE", "https://rest.uniprot.org/uniprotkb/P01563.txt", "UniProtKB P01563, canonical sequence version 2, entry version 224. CHAIN, DISULFID, CARBOHYD, SQ.", "Selected canonical human IFNA2 chain, not the entire interferon-alfa family or a named recombinant or PEG-conjugated product. Two experimentally referenced disulfides and one O-linked site are filed.", [], "ifna2-uniprot"),
  "interferon-beta": matureChain("interferon-beta", "Selected canonical human interferon beta (IFNB1) chain", 22, 187, 187, "MSYNLLGFLQRSSNFQCQKLLWQLNGRLEYCLKDRMNFDIPEEIKQLQQFQKEDAALTIYEMLQNIFAIFRQDSSSTGWNETIVENLLANVYHQINHLKTVLEEKLEKEDFTRGKLMSSLHLKRYYGRILHYLKAKEYSHCAWTIVRVEILRNFYFINRLTGYLRN", "https://rest.uniprot.org/uniprotkb/P01574.txt", "UniProtKB P01574, canonical sequence version 1, entry version 242. CHAIN, DISULFID, CARBOHYD, SQ.", "Selected canonical human IFNB1 chain; not a blanket representation of all recombinant interferon-beta products. The disulfide and N-linked site carry experimental references; no measured glycoform is assigned."),
  "darbepoetin": registryChains("darbepoetin", "Registry-defined darbepoetin protein backbone", ["APPRLICDSRVLERYLLEAKEAENITTGCNETCSLNENITVPDTKVNFYAWKRMEVGQQAVEVWQGLALLSEAVLRGQALLVNSSQVNETLQLHVDKAVSGLRSLTTLLRALGAQKEAISPPDAASAAPLRTITADTFRKLFRVYSNFLRGKLKLYTGEACRTGD"], "https://precision.fda.gov/ginas/app/ui/substances/15UQ94PT4P", "FDA GSRS, UNII 15UQ94PT4P, record version 21. Protein Subunits, Protein Disulfide Links, Protein Glycosylation.", "Registry-defined darbepoetin alfa chain; five filed N-linked sites and one O-linked site, two disulfides. The five backbone substitutions relative to epoetin are explicitly specified by the registry. No glycan occupancy or formulation mass assigned."),
  "pegfilgrastim": { ...registryChains("pegfilgrastim", "Registry-defined pegfilgrastim protein backbone", ["MTPLGPASSLPQSFLLKCLEQVRKIQGDGAALQEKLCATYKLCHPEELVLLGHSLGIPWAPLSSCPSQALQLAGCLSQLHSGLFLYQGLLQALEGISPELGPTLDTLQLDVADFATTIWQQMEELGMAPALQPTQGAMPAFASAFQRRAGGVLVASHLQSFLEVSYRVLRHLAQP"], "https://precision.fda.gov/ginas/app/ui/substances/3A58010674", "FDA GSRS, UNII 3A58010674, record version 90. Protein Subunits, Protein Disulfide Links.", "Registry-defined pegfilgrastim protein component; the two filed disulfides and 175-residue backbone are distinguished from the polymer. Neulasta label describes attachment at the N-terminal methionine. PEG is not counted as a residue, and no polymer or formulation mass is assigned."), support: [label("pegfilgrastim-attachment", "Neulasta", "fdfe5d72-6b80-435a-afa4-c5d74dd852ce", "2026-08-05", "Description (section 11)", "The label defines covalent attachment of monomethoxypolyethylene glycol to the terminal methionine of the 175-residue filgrastim backbone.", undefined, 161)] },
  "palifermin": registryChains("palifermin", "Registry-defined palifermin protein backbone", ["SYDYMEGGDIRVRRLFCRTQWYLRIDKRGKVKGTQEMKNNYNIMEIRTVAVGIVAIKGVESEFYLAMNKEGKLYAKKECNEDCNFKELILENHYNTYASAKWTHNGGEMFVALNQKGIPVRGKKTKKEQKTAHFLPMAIT"], "https://precision.fda.gov/ginas/app/ui/substances/QMS40680K6", "FDA GSRS, UNII QMS40680K6, record version 15. Protein Subunits.", "Registry-defined 140-residue palifermin backbone, corresponding to 24–163 of mature FGF7. FDA GSRS version 15 files no disulfide table; no bond is inferred or asserted absent. The registry's sequence starts with serine; no extra initiating methionine is inferred."),
  "relaxin-1": registryChains("relaxin-1", "Selected canonical human relaxin-1 A and B chains", ["PYVALFEKCCLIGCTKRSLAKYC","VAAKWKDDVIKLCGRELVRAQIAICGMSTWS"], "https://rest.uniprot.org/uniprotkb/P04808.txt", "UniProtKB P04808, canonical sequence version 1, entry version 210. PEPTIDE, PROPEP, DISULFID, SQ.", "Selected canonical human relaxin-1 A and B chains, precursor positions 163–185 and 23–53, respectively. UniProt files all processing boundaries and three disulfides by similarity; not measured native human connectivity or human relaxin-2."),
};

/** Claims are filed from the same reviewed manifest rather than copied twice. */
export function structuralClaims(slug: string): Source[] {
  const entry = structuralEvidence[slug];
  return entry ? [entry.claim, ...(entry.support ?? [])] : [];
}

/** Reject changed or missing passage evidence; the existing review date is not a substitute. */
export function structuralEvidenceFor(compound: Compound) {
  const entry = structuralEvidence[compound.slug];
  if (!entry) return;
  const claims = citedClaims(compound);
  for (const expected of [entry.claim, ...(entry.support ?? [])]) {
    const claim = claims.find(c => c.id === expected.id);
    if (!claim || claim.placeholder || claim.tier !== "reference" ||
        claim.source !== expected.source || claim.date !== expected.date || claim.checkedOn !== expected.checkedOn ||
        claim.url !== expected.url || claim.locator?.url !== expected.locator.url ||
        claim.locator?.label !== expected.locator.label || claim.scope !== expected.scope ||
        claim.sequence !== expected.sequence || claim.text !== expected.text) return;
  }
  if (entry.basis.kind === "mature_chain") {
    const { boundaryClaimId, start, end, count, precursorCount } = entry.basis;
    const boundary = claims.find(c => c.id === boundaryClaimId);
    if (!boundary || boundary.placeholder || boundary.tier !== "reference" || !boundary.checkedOn ||
        !boundary.url?.startsWith("https://www.uniprot.org/uniprotkb/") ||
        !new RegExp(`positions ${start}[-–]${end}\\b`).test(boundary.text) ||
        count !== end - start + 1 || end > precursorCount) return;
  }
  return entry;
}

export const insulinParentClaim = "insulin-uniprot";

/** Apply an explicitly filed delta only to its expected mature B chain. */
export function applyInsulinDelta(sequence: string, changes: readonly Change[]) {
  const positions = new Set<number>();
  if (sequence.length !== 30 || !changes.length) return;
  for (const { position, from, to } of changes) {
    if (!Number.isInteger(position) || positions.has(position) || sequence[position - 1] !== from ||
      !/^[ACDEFGHIKLMNPQRSTVWY]?$/.test(to) || from === to) return;
    positions.add(position);
  }
  const residues = [...sequence];
  for (const { position, to } of changes) residues[position - 1] = to;
  return residues.join("");
}

/** A bounded editorial queue, not claims of absent scientific evidence. */
export const structuralReviewQueue: Readonly<Record<string, string>> = {};
