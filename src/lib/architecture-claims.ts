import type { Claim } from "./compound";

// The molecular architecture pilot uses the same filed claims as the catalog.
// Molecular weights describe the cited molecular form, not a formulation or dose.
export const architectureClaims: Readonly<Record<string, readonly Claim[]>> = {
  "hgh": [
    {
      "id": "hgh-mature-sequence",
      "tier": "reference",
      "source": "Hepner et al., Proteome Science, Table 3. PMID 15707495.",
      "date": "2005-02-11",
      "checkedOn": "2026-12-27",
      "scope": "Table 3, reference sequence of mature somatropin; experimental peptide coverage was 86%",
      "url": "https://pubmed.ncbi.nlm.nih.gov/15707495/",
      "locator": { "label": "Full-text Table 3", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC549540/pdf/#page=9" },
      "text": "Table 3 lists the reference 191-residue somatropin chain. The mass spectrometry experiment covered 86% of that sequence.",
      "sequence": "Phe-Pro-Thr-Ile-Pro-Leu-Ser-Arg-Leu-Phe-Asp-Asn-Ala-Met-Leu-Arg-Ala-His-Arg-Leu-His-Gln-Leu-Ala-Phe-Asp-Thr-Tyr-Gln-Glu-Phe-Glu-Glu-Ala-Tyr-Ile-Pro-Lys-Glu-Gln-Lys-Tyr-Ser-Phe-Leu-Gln-Asn-Pro-Gln-Thr-Ser-Leu-Cys-Phe-Ser-Glu-Ser-Ile-Pro-Thr-Pro-Ser-Asn-Arg-Glu-Glu-Thr-Gln-Gln-Lys-Ser-Asn-Leu-Glu-Leu-Leu-Arg-Ile-Ser-Leu-Leu-Leu-Ile-Gln-Ser-Trp-Leu-Glu-Pro-Val-Gln-Phe-Leu-Arg-Ser-Val-Phe-Ala-Asn-Ser-Leu-Val-Tyr-Gly-Ala-Ser-Asp-Ser-Asn-Val-Tyr-Asp-Leu-Leu-Lys-Asp-Leu-Glu-Glu-Gly-Ile-Gln-Thr-Leu-Met-Gly-Arg-Leu-Glu-Asp-Gly-Ser-Pro-Arg-Thr-Gly-Gln-Ile-Phe-Lys-Gln-Thr-Tyr-Ser-Lys-Phe-Asp-Thr-Asn-Ser-His-Asn-Asp-Asp-Ala-Leu-Leu-Lys-Asn-Tyr-Gly-Leu-Leu-Tyr-Cys-Phe-Arg-Lys-Asp-Met-Asp-Lys-Val-Glu-Thr-Phe-Leu-Arg-Ile-Val-Gln-Cys-Arg-Ser-Val-Glu-Gly-Ser-Cys-Gly-Phe"
    },
    {
      "id": "hgh-disulfide",
      "tier": "reference",
      "source": "Brems et al., Journal of Biological Chemistry. PMID 2180927.",
      "date": "1990-04-05",
      "checkedOn": "2026-12-27",
      "scope": "Abstract, mature human growth hormone disulfide positions",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2180927/",
      "text": "The mature growth hormone chain contains two disulfide links: Cys53–Cys165 and Cys182–Cys189."
    },
    {
      "id": "hgh-mass",
      "tier": "reference",
      "source": "DailyMed, Humatrope (somatropin), section 11. SPL version 45.",
      "date": "2026-08-20",
      "checkedOn": "2026-12-27",
      "scope": "Section 11, molecular description and molecular weight",
      "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a774e1ae-3997-49ee-8b0e-99a2b315d409&version=45",
      "locator": { "label": "Section 11 · Description", "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a774e1ae-3997-49ee-8b0e-99a2b315d409&version=45#section-11" },
      "text": "The Humatrope description gives somatropin an approximate molecular weight 22125 g/mol."
    },
  ],
  "igf-1": [
    {
      "id": "igf1-mature-sequence",
      "tier": "reference",
      "source": "De Wolf et al., Protein Science, Figure 1. PMID 8931138.",
      "date": "1996-11",
      "checkedOn": "2026-12-27",
      "scope": "Figure 1, wild-type IGF-1 comparison sequence, not the mini-IGF-1 mutant",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8931138/",
      "locator": { "label": "Full-text Figure 1", "url": "https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/pro.5560051106#page=2" },
      "text": "Figure 1 depicts the 70-residue wild-type human IGF-1 chain as the reference for the shorter mutant.",
      "sequence": "Gly-Pro-Glu-Thr-Leu-Cys-Gly-Ala-Glu-Leu-Val-Asp-Ala-Leu-Gln-Phe-Val-Cys-Gly-Asp-Arg-Gly-Phe-Tyr-Phe-Asn-Lys-Pro-Thr-Gly-Tyr-Gly-Ser-Ser-Ser-Arg-Arg-Ala-Pro-Gln-Thr-Gly-Ile-Val-Asp-Glu-Cys-Cys-Phe-Arg-Ser-Cys-Asp-Leu-Arg-Arg-Leu-Glu-Met-Tyr-Cys-Ala-Pro-Leu-Lys-Pro-Ala-Lys-Ser-Ala"
    },
    {
      "id": "igf1-disulfide",
      "tier": "reference",
      "source": "Iwai et al., Journal of Biochemistry. PMID 2628430.",
      "date": "1989-12",
      "checkedOn": "2026-12-27",
      "scope": "Abstract, disulfide linkage determination",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2628430/",
      "text": "The native IGF-1 disulfide links are Cys6–Cys48, Cys18–Cys61 and Cys47–Cys52."
    },
    {
      "id": "igf1-mass",
      "tier": "reference",
      "source": "DailyMed, Increlex (mecasermin), section 11. SPL version 6.",
      "date": "2025-10-31",
      "checkedOn": "2026-12-27",
      "scope": "Section 11, molecular description and molecular weight",
      "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=d5b2b0e1-c523-468d-9a0b-4ae4e4a8dbce&version=6",
      "locator": { "label": "Section 11 · Description", "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=d5b2b0e1-c523-468d-9a0b-4ae4e4a8dbce&version=6#section-11" },
      "text": "The Increlex description lists a single 70-residue chain with three intramolecular disulfide bonds and molecular weight 7649 g/mol."
    },
  ],
  "insulin": [
    {
      "id": "insulin-mass",
      "tier": "reference",
      "source": "DailyMed, Humulin R (insulin human), section 11. SPL version 35.",
      "date": "2026-06-16",
      "checkedOn": "2026-12-27",
      "scope": "Section 11, molecular description and molecular weight",
      "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f&version=35",
      "locator": { "label": "Section 11 · Description", "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f&version=35#section-11" },
      "text": "The Humulin R description lists the molecular formula C257H383N65O77S6, molecular weight 5808 g/mol (5.808 kDa)."
    },
  ],
  "oxytocin": [
    {
      "id": "oxytocin-architecture",
      "tier": "reference",
      "source": "PubChem CID 439302. Registry lookup.",
      "date": "2026-12-27",
      "checkedOn": "2026-12-27",
      "scope": "Biologic description (sequence, amidation and 1–6 disulfide) and computed molecular properties",
      "url": "https://pubchem.ncbi.nlm.nih.gov/compound/439302",
      "text": "PubChem CID 439302 describes oxytocin with molecular formula C43H66N12O12S2, molecular weight 1007.2 g/mol. Its Cys1–Cys6 disulfide closes the ring and Gly9 has a C-terminal amide.",
      "sequence": "H-Cys-Tyr-Ile-Gln-Asn-Cys-Pro-Leu-Gly-NH2"
    },
  ],
  "semaglutide": [
    {
      "id": "semaglutide-mass",
      "tier": "reference",
      "source": "DailyMed, Wegovy (semaglutide) injection and tablets, section 11. SPL version 19.",
      "date": "2026-06-18",
      "checkedOn": "2026-12-27",
      "scope": "Section 11, molecular description and molecular weight",
      "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b&version=19",
      "locator": { "label": "Section 11 · Description", "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b&version=19#section-11" },
      "text": "The Wegovy description gives the modified compound the molecular formula C187H291N45O59, molecular weight 4113.58 g/mol."
    },
  ],
  "tirzepatide": [
    {
      "id": "tirzepatide-mass",
      "tier": "reference",
      "source": "DailyMed, Zepbound (tirzepatide) injection, section 11. SPL version 44.",
      "date": "2026-12-17",
      "checkedOn": "2026-12-27",
      "scope": "Section 11, molecular description and molecular weight",
      "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b&version=44",
      "locator": { "label": "Section 11 · Description", "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b&version=44#section-11" },
      "text": "The Zepbound description lists the molecular formula C225H348N48O68, molecular weight 4813.53 g/mol. The chain has Aib at positions 2 and 13, a C-terminal amide and a lipid linker on Lys20."
    },
  ],
};
