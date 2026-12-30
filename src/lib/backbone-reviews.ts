import type { Claim } from "./compound";

type Review = {
  form: string;
  passage: string;
  reviewUrl?: string;
  claim: string;
  url: string;
  claimUrl?: string;
  text: string;
  chains: string[];
  mass?: { id: string; value: number; url: string };
};

// The first three atlas cohorts already have published claims. Pin their reviewed
// passages and displayed chains separately, without replacing the original dates.
// A bracketed token is one nonstandard residue. Chain order follows the diagram.
export const backboneReviews: Readonly<Record<string, Review>> = {
  "hgh": {
    form: "Mature human somatotropin, 191 residues",
    passage: "UniProtKB P01241 · chain 27–217",
    reviewUrl: "https://rest.uniprot.org/uniprotkb/P01241.tsv?fields=accession,sequence,ft_chain,ft_disulfid",
    claim: "hgh-mature-sequence", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC549540/pdf/#page=9",
    claimUrl: "https://pubmed.ncbi.nlm.nih.gov/15707495/",
    text: "Table 3 lists the reference 191-residue somatropin chain. The mass spectrometry experiment covered 86% of that sequence.",
    chains: ["FPTIPLSRLFDNAMLRAHRLHQLAFDTYQEFEEAYIPKEQKYSFLQNPQTSLCFSESIPTPSNREETQQKSNLELLRISLLLIQSWLEPVQFLRSVFANSLVYGASDSNVYDLLKDLEEGIQTLMGRLEDGSPRTGQIFKQTYSKFDTNSHNDDALLKNYGLLYCFRKDMDKVETFLRIVQCRSVEGSCGF"],
    mass: { id: "hgh-mass", value: 22125, url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a774e1ae-3997-49ee-8b0e-99a2b315d409&version=45#section-11" },
  },
  "igf-1": {
    form: "Mature human IGF-1, 70 residues",
    passage: "UniProtKB P05019 · chain 49–118",
    reviewUrl: "https://rest.uniprot.org/uniprotkb/P05019.tsv?fields=accession,sequence,ft_chain,ft_disulfid",
    claim: "igf1-mature-sequence", url: "https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/pro.5560051106#page=2",
    claimUrl: "https://pubmed.ncbi.nlm.nih.gov/8931138/",
    text: "Figure 1 depicts the 70-residue wild-type human IGF-1 chain as the reference for the shorter mutant.",
    chains: ["GPETLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRAPQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA"],
    mass: { id: "igf1-mass", value: 7649, url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=d5b2b0e1-c523-468d-9a0b-4ae4e4a8dbce&version=6#section-11" },
  },
  "tesamorelin": {
    form: "Tesamorelin with N-terminal hexenoyl and C-terminal amide groups",
    passage: "GSRS MQG94M5EEO · subunit 1 and terminal modifications",
    reviewUrl: "https://gsrs.ncats.nih.gov/api/v1/substances/4d617865-aeea-4d37-bbbf-dfe0031b2c1b?view=full",
    claim: "tesamorelin-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16137828",
    text: "Tesamorelin carries an N-terminal (3E)-hexenoyl group and ends in leucinamide.",
    chains: ["YADAIFTNSYRKVLGQLSARKLLQDIMSRQQGESNQERGARARL"],
  },
  "insulin": {
    form: "Mature human insulin, chains A and B",
    passage: "UniProtKB P01308 · peptides 90–110 and 25–54, disulfide features",
    claim: "insulin-uniprot", url: "https://rest.uniprot.org/uniprotkb/P01308.tsv?fields=accession,sequence,ft_peptide,ft_disulfid",
    claimUrl: "https://www.uniprot.org/uniprotkb/P01308/entry",
    text: "Human insulin is the product of INS. The mature hormone is an A chain of 21 residues and a B chain of 30 residues, joined by disulfide bonds.",
    chains: ["GIVEQCCTSICSLYQLENYCN","FVNQHLCGSHLVEALYLVCGERGFFYTPKT"],
    mass: { id: "insulin-mass", value: 5808, url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f&version=35#section-11" },
  },
  "semaglutide": {
    form: "Semaglutide backbone with a Lys20 side-chain attachment",
    passage: "PubChem CID 56843331 · depositor-supplied systematic name",
    claim: "semaglutide-identity", url: "https://pubchem.ncbi.nlm.nih.gov/compound/56843331",
    text: "Semaglutide carries a C18 diacid through a linker on Lys20 of the 31-residue chain (Lys26 in GLP-1 numbering).",
    chains: ["H[Aib]EGTFTSDVSSYLEGQAAKEFIAWLVRGRG"],
    mass: { id: "semaglutide-mass", value: 4113.58, url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b&version=19#section-11" },
  },
  "insulin-lispro": {
    form: "Human insulin analogue with Lys B28 and Pro B29",
    passage: "DailyMed · SPL version 87, section 11, B-chain substitutions",
    claim: "insulin-lispro-identity", url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87#section-10",
    claimUrl: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87",
    text: "Insulin lispro is a rapid-acting human insulin analog in which the amino acids at positions B28 and B29 are reversed relative to human insulin.",
    chains: ["GIVEQCCTSICSLYQLENYCN","FVNQHLCGSHLVEALYLVCGERGFFYTKPT"],
  },
  "insulin-aspart": {
    form: "Human insulin analogue with Asp B28",
    passage: "PubChem CID 16132418 · condensed chain notation, B chain first",
    claim: "aspart-b28", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132418",
    text: "PubChem identifies insulin aspart as the B28-Asp analog of insulin.",
    chains: ["GIVEQCCTSICSLYQLENYCN","FVNQHLCGSHLVEALYLVCGERGFFYTDKT"],
    mass: { id: "insulin-aspart-mass", value: 5825.8, url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3a1e73a2-3009-40d0-876c-b4cb2be56fc5&version=34" },
  },
  "insulin-glargine": {
    form: "Insulin glargine with Gly A21 and two additional B-chain arginines",
    passage: "DailyMed · SPL version 6, section 11, A and B chain changes",
    claim: "glargine-chain", url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3&version=6",
    text: "Relative to human insulin, insulin glargine has glycine in place of asparagine at A21 and two additional arginines at the B-chain C-terminus.",
    chains: ["GIVEQCCTSICSLYQLENYCG","FVNQHLCGSHLVEALYLVCGERGFFYTPKTRR"],
  },
  "sermorelin": {
    form: "Amidated GHRH fragment 1–29",
    passage: "PubChem CID 16132413 · condensed notation",
    claim: "sermorelin-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132413",
    text: "Sermorelin corresponds to the amidated 1–29 fragment of human growth hormone-releasing factor.",
    chains: ["YADAIFTNSYRKVLGQLSARKLLQDIMSR"],
    mass: { id: "sermorelin-pubchem", value: 3357.9, url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132413" },
  },
  "liraglutide": {
    form: "Liraglutide with a modified lysine at chain position 20",
    passage: "GSRS 839I73S42A · subunit 1 and structural modification at position 20",
    claim: "liraglutide-identity", url: "https://gsrs.ncats.nih.gov/api/v1/substances/ffb2caed-281a-46db-acd9-06944dcec5e6?view=full",
    text: "Liraglutide carries a palmitoyl group through a glutamic acid linker on Lys20 of the 31-residue chain (Lys26 in GLP-1 numbering).",
    chains: ["HAEGTFTSDVSSYLEGQAAKEFIAWLVRGRG"],
  },
  "tirzepatide": {
    form: "Amidated tirzepatide with Aib at positions 2 and 13 and a Lys20 linker",
    passage: "GSRS OYN3CCI6QE · subunit 1 and four modified positions",
    reviewUrl: "https://gsrs.ncats.nih.gov/api/v1/substances/55b0b673-89ca-4436-bb84-d46a166457dc?view=full",
    claim: "tirzepatide-identity", url: "https://pubchem.ncbi.nlm.nih.gov/compound/156588324",
    text: "Tirzepatide carries a C20 fatty diacid through a linker on Lys20 of its amidated chain.",
    chains: ["Y[Aib]EGTFTSDYSI[Aib]LDKIAQKAFVQWLIAGGPSSGAPPPS"],
    mass: { id: "tirzepatide-mass", value: 4813.53, url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b&version=44#section-11" },
  },
  "oxytocin": {
    form: "Amidated oxytocin with a Cys1–Cys6 disulfide",
    passage: "PubChem CID 439302 · condensed notation and disulfide markers",
    claim: "oxytocin-architecture", url: "https://pubchem.ncbi.nlm.nih.gov/compound/439302",
    text: "PubChem CID 439302 describes oxytocin with molecular formula C43H66N12O12S2, molecular weight 1007.2 g/mol. Its Cys1–Cys6 disulfide closes the ring and Gly9 has a C-terminal amide.",
    chains: ["CYIQNCPLG"],
    mass: { id: "oxytocin-architecture", value: 1007.2, url: "https://pubchem.ncbi.nlm.nih.gov/compound/439302" },
  },
  "setmelanotide": {
    form: "Acetylated, amidated setmelanotide with a Cys2–Cys8 disulfide",
    passage: "PubChem CID 11993702 · condensed notation and disulfide markers",
    claim: "setmelanotide-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/11993702",
    text: "A disulfide bridge links Cys2 and Cys8 in setmelanotide.",
    chains: ["RC[D-Ala]H[D-Phe]RWC"],
    mass: { id: "setmelanotide-pubchem", value: 1117.3, url: "https://pubchem.ncbi.nlm.nih.gov/compound/11993702" },
  },
  "bremelanotide": {
    form: "Bremelanotide with an Asp–Lys side-chain ring and a free acid terminus",
    passage: "PubChem CID 9941379 · condensed notation and ring markers",
    claim: "bremelanotide-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941379",
    text: "Bremelanotide contains an Asp2–Lys7 lactam ring and ends in a free carboxyl group.",
    chains: ["[Nle]DH[D-Phe]RWK"],
    mass: { id: "bremelanotide-pubchem", value: 1025.2, url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941379" },
  },
  "afamelanotide": {
    form: "Acetylated, amidated afamelanotide with norleucine and D-phenylalanine",
    passage: "PubChem CID 16197727 · condensed notation",
    claim: "afamelanotide-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/16197727",
    text: "The afamelanotide chain contains norleucine at position 4 and D-phenylalanine at position 7.",
    chains: ["SYS[Nle]EH[D-Phe]RWGKPV"],
    mass: { id: "afamelanotide-pubchem", value: 1646.8, url: "https://pubchem.ncbi.nlm.nih.gov/compound/16197727" },
  },
  "cjc-1295": {
    form: "CJC-1295 with D-Ala2 and a modified Lys30",
    passage: "GSRS 62RC32V9N7 · subunit 1 and Lys30 structural modification",
    reviewUrl: "https://gsrs.ncats.nih.gov/api/v1/substances/3c14b1f9-c4f7-495e-8db5-7e490df314f3?view=full",
    claim: "cjc-1295-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/91971820",
    text: "The CJC-1295 registry structure carries a maleimidopropionyl group on the side chain of the added C-terminal Lys30.",
    chains: ["Y[D-Ala]DAIFTQSYRKVLAQLSARKLLQDILSRK"],
    mass: { id: "cjc-1295-pubchem", value: 3647.2, url: "https://pubchem.ncbi.nlm.nih.gov/compound/91971820" },
  },
  "ipamorelin": {
    form: "Amidated ipamorelin pentapeptide",
    passage: "PubChem CID 9831659 · depositor-supplied residue notation",
    claim: "ipamorelin-pubchem", url: "https://pubchem.ncbi.nlm.nih.gov/compound/9831659",
    text: "Recorded in PubChem as CID 9831659, molecular formula C38H49N9O5, molecular weight 711.9 g/mol. The sequence recorded there is Aib-His-D-2-Nal-D-Phe-Lys-NH2.",
    chains: ["[Aib]H[D-2-Nal][D-Phe]K"],
    mass: { id: "ipamorelin-pubchem", value: 711.9, url: "https://pubchem.ncbi.nlm.nih.gov/compound/9831659" },
  },
  "ghrp-2": {
    form: "Amidated pralmorelin (GHRP-2)",
    passage: "PubChem CID 6918245 · condensed notation, D-2Nal at position 2",
    claim: "ghrp-2-pubchem", url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918245",
    text: "Recorded in PubChem as CID 6918245, molecular formula C45H55N9O6, molecular weight 818.0 g/mol. The sequence recorded there is D-Ala-D-2-Nal-Ala-Trp-D-Phe-Lys-NH2.",
    chains: ["[D-Ala][D-2-Nal]AW[D-Phe]K"],
    mass: { id: "ghrp-2-pubchem", value: 818, url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918245" },
  },
  "ghrp-6": {
    form: "Amidated GHRP-6 with D-Trp2 and D-Phe5",
    passage: "GSRS 4H7N4I6X6A · peptide name and stereochemistry",
    claim: "ghrp-6-sequence", url: "https://gsrs.ncats.nih.gov/api/v1/substances/c8515c21-f339-4a98-a4ea-0d58b4473eba?view=full",
    text: "The GSRS name for GHRP-6 specifies D-tryptophan at position 2 and D-phenylalanine at position 5.",
    chains: ["H[D-Trp]AW[D-Phe]K"],
    mass: { id: "ghrp-6-pubchem", value: 873, url: "https://pubchem.ncbi.nlm.nih.gov/compound/4345065" },
  },
  "hexarelin": {
    form: "Amidated examorelin (hexarelin)",
    passage: "PubChem CID 6918297 · MeSH entry terms and residue synonym",
    claim: "hexarelin-pubchem", url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918297",
    text: "Recorded in PubChem as CID 6918297, molecular formula C47H58N12O6, molecular weight 887.0 g/mol. The sequence recorded there is His-D-2-methyl-Trp-Ala-Trp-D-Phe-Lys-NH2.",
    chains: ["H[D-2-methyl-Trp]AW[D-Phe]K"],
    mass: { id: "hexarelin-pubchem", value: 887, url: "https://pubchem.ncbi.nlm.nih.gov/compound/6918297" },
  },
  "aod-9604": {
    form: "AOD-9604 with a Cys7–Cys14 disulfide",
    passage: "PubChem CID 71300630 · condensed notation and disulfide markers",
    claim: "aod-9604-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/71300630",
    text: "The AOD-9604 structure contains an intrachain disulfide bridge between Cys7 and Cys14.",
    chains: ["YLRIVQCRSVEGSCGF"],
    mass: { id: "aod-9604-pubchem", value: 1815.1, url: "https://pubchem.ncbi.nlm.nih.gov/compound/71300630" },
  },
  "hgh-fragment-176-191": {
    form: "Somatotropin fragment 176–191, numbered from the mature chain",
    passage: "UniProtKB P01241 · mature chain 27–217, precursor positions 202–217",
    reviewUrl: "https://rest.uniprot.org/uniprotkb/P01241.tsv?fields=accession,sequence,ft_chain,ft_disulfid",
    claim: "hgh-fragment-176-191-sequence", url: "https://www.uniprot.org/uniprotkb/P01241/entry",
    text: "Residues 176–191 of mature human somatotropin (UniProtKB P01241, 191-residue mature chain) are Phe-Leu-Arg-Ile-Val-Gln-Cys-Arg-Ser-Val-Glu-Gly-Ser-Cys-Gly-Phe. PubChem records this fragment as CID 16131230, titled Somatotropin (176-191); its formula C78H123N23O22S2 corresponds to the oxidized form carrying the intramolecular disulfide between the two cysteines, which pair as Cys182–Cys189 in the native protein.",
    chains: ["FLRIVQCRSVEGSCGF"],
    mass: { id: "hgh-fragment-176-191-pubchem", value: 1799.1, url: "https://pubchem.ncbi.nlm.nih.gov/compound/16131230" },
  },
  "igf-1-lr3": {
    form: "Long Arg3 IGF-1, chain A of PDB 3LRI",
    passage: "PDB 3LRI · chain A SEQRES and SSBOND records",
    claim: "lr3-chain-a", url: "https://files.rcsb.org/download/3LRI.pdb",
    text: "PDB 3LRI records three disulfides in chain A, linking cysteines 19–61, 31–74 and 60–65.",
    chains: ["MFPAMPLSSLFVNGPRTLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRACQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA"],
  },
  "igf-1-des": {
    form: "Des(1–3) IGF-1, 67 residues",
    passage: "GSRS AG0WVP88OA · subunit 1 and three disulfide links",
    claim: "igf-1-des-sequence", url: "https://gsrs.ncats.nih.gov/api/v1/substances/d94210ec-820f-4b69-9146-cac8b8054256?view=full",
    text: "GSRS lists a 67-residue human chain beginning Thr-Leu-Cys, with disulfide bridges linking cysteines 3–45, 15–58 and 44–49.",
    chains: ["TLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRAPQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA"],
  },
  "kisspeptin-10": {
    form: "Amidated human kisspeptin-10",
    passage: "PubChem CID 25240297 · condensed notation",
    claim: "kisspeptin-10-sequence", url: "https://pubchem.ncbi.nlm.nih.gov/compound/25240297",
    text: "The ten-residue sequence in PubChem ends in phenylalaninamide.",
    chains: ["YNWNSFGLRF"],
    mass: { id: "kisspeptin-10-pubchem", value: 1302.4, url: "https://pubchem.ncbi.nlm.nih.gov/compound/25240297" },
  },
  "melanotan-ii": {
    form: "Melanotan II with an Asp–Lys side-chain ring and an amidated terminus",
    passage: "PubChem CID 92432 · depositor-supplied cyclic peptide notation",
    claim: "melanotan-ii-pubchem", url: "https://pubchem.ncbi.nlm.nih.gov/compound/92432",
    text: "Recorded in PubChem as CID 92432, molecular formula C50H69N15O9, molecular weight 1024.2 g/mol. The sequence recorded there is Ac-Nle-Cyclo[Asp-His-D-Phe-Arg-Trp-Lys]-NH2.",
    chains: ["[Nle]DH[D-Phe]RWK"],
    mass: { id: "melanotan-ii-pubchem", value: 1024.2, url: "https://pubchem.ncbi.nlm.nih.gov/compound/92432" },
  },
  "bpc-157": {
    form: "BPC-157, 15-residue chain",
    passage: "PubChem CID 9941957 · condensed notation",
    claim: "bpc-157-pubchem", url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941957",
    text: "Recorded in PubChem as CID 9941957, molecular formula C62H98N16O22, molecular weight 1419.5 g/mol. The sequence recorded there is Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val.",
    chains: ["GEPPPGKPADDAGLV"],
    mass: { id: "bpc-157-pubchem", value: 1419.5, url: "https://pubchem.ncbi.nlm.nih.gov/compound/9941957" },
  },
  "cagrilintide": {
    form: "Cagrilintide with a Cys2–Cys7 disulfide and modified termini",
    passage: "GSRS AO43BIF1U8 · subunit 1, structural modifications and disulfide link",
    claim: "cagrilintide-identity", url: "https://gsrs.ncats.nih.gov/api/v1/substances/524748b5-2a42-4b81-822e-35062e471925?view=full",
    text: "GSRS records a disulfide bridge between Cys2 and Cys7 of the 37-residue peptide chain.",
    chains: ["KCNTATCATQRLAEFLRHSSNNFGPILPPTNVGSNTP"],
  },
  "survodutide": {
    form: "Survodutide, 29-residue main chain excluding linker residues",
    passage: "GSRS 2ALA66NS64 · systematic name and first subunit, Ac4c at position 2",
    claim: "survodutide-identity", url: "https://gsrs.ncats.nih.gov/api/v1/substances/16a3738b-e63b-ea92-8d33-77fab5605eda?view=full",
    text: "The systematic name places the lipid linker on Lys24 of the amidated 29-residue chain.",
    chains: ["H[Ac4c]QGTFTSDYSKYLDERAAKDFIKWLESA"],
  },
  "mazdutide": {
    form: "Mazdutide with Aib2 and a Lys20 side-chain attachment",
    passage: "GSRS MB76Z4IBZ5 · systematic name and structural modifications at positions 2, 20 and 34",
    claim: "mazdutide-identity", url: "https://gsrs.ncats.nih.gov/api/v1/substances/f7c54d54-5dd2-4052-90a6-61e7c9842bab?view=full",
    text: "The systematic name places the lipid linker on Lys20 of the amidated 34-residue chain.",
    chains: ["H[Aib]QGTFTSDYSKYLDEKKAKEFVEWLLEGGPSSG"],
  },
  "retatrutide": {
    form: "Retatrutide with a Lys17 side-chain attachment",
    passage: "GSRS NOP2Y096GV · systematic name for modified residues at positions 2, 13, 17 and 20",
    claim: "retatrutide-identity", url: "https://gsrs.ncats.nih.gov/api/v1/substances/52f7c547-14ed-454d-9bc2-c9137d0b5922?view=full",
    text: "The GSRS systematic name places the fatty diacid linker on the second of two adjacent lysines, Lys17.",
    chains: ["Y[Aib]QGTFTSDYSI[αMeLeu]LDKKAQ[Aib]AFIEYLLEGGPSSGAPPPS"],
  },
  "ghk-cu": {
    form: "Copper(II) complex, peptide component only",
    passage: "PubChem CID 139035031 · component compounds and copper complex synonym",
    claim: "ghk-cu-identity", url: "https://pubchem.ncbi.nlm.nih.gov/compound/139035031",
    text: "GHK-Cu is a complex of copper(II) with the tripeptide glycyl-L-histidyl-L-lysine.",
    chains: ["GHK"],
  },
};

export function matchBackboneReview(slug: string, claim: Claim, mass: Claim | undefined,
  weight: number | undefined, tracks: readonly { residues: readonly string[] }[]) {
  const review = backboneReviews[slug];
  if (!review || claim.id !== review.claim || claim.text !== review.text ||
      claim.url !== (review.claimUrl ?? review.url) || (claim.locator?.url ?? claim.url) !== review.url ||
      mass?.id !== review.mass?.id || weight !== review.mass?.value ||
      (mass?.locator?.url ?? mass?.url) !== review.mass?.url) return;
  if (tracks.length !== review.chains.length || tracks.some(({ residues }, i) =>
    residues.map(token => token.length === 1 ? token : "[" + token + "]").join("") !== review.chains[i])) return;

  const url = review.reviewUrl ?? review.url;
  return {
    form: review.form,
    basis: tracks.length > 1 ? { kind: "reviewed_chains" as const } : { kind: "sequence" as const },
    revision: url.startsWith("https://dailymed.nlm.nih.gov/") ? "versioned" as const : "registry" as const,
    review: { url, passage: review.passage, checkedOn: "2026-12-29" },
    massUrl: review.mass?.url,
  };
}
