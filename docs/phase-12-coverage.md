# Evidence coverage across 125 records

Run `NODE_ENV=production npx tsx scripts/audit-coverage.ts` to list records by distinct source count, then claim count. The report excludes placeholders and groups citations by the same document key as the citation index. Two passages from a single label count as one source. Counts describe coverage and cannot establish study quality or independence.

## First review

At `eef59a0`, seven records cited only one document. Two of those had only one claim. Both now include a trial abstract alongside the existing label.

- [Liraglutide](https://pubmed.ncbi.nlm.nih.gov/27295427/) gained the LEADER cardiovascular composite result. The estimate applies to the combined endpoint in a high-risk population.
- [Leuprolide](https://pubmed.ncbi.nlm.nih.gov/21300339/) gained a randomized comparison of pelvic pain outcomes. The leuprolide arm included hormonal add-back. The trial used a different depot formulation from the existing label. The between-group result does not establish equivalence.

The passage checks cover the abstracts indexed in Europe PMC. The existing label passages retain their prior review status.

## Gaps after the first review

- Darbepoetin, dulaglutide, octreotide and pegfilgrastim each cite one document and have no recorded passage checks. Prioritize these for label verification and additional sources.
- Insulin lispro also cites one document. Erythropoietin and filgrastim have multiple sources but no recorded passage checks.
- Liraglutide and leuprolide still have only clinical citations. IGF-1 DES has only preclinical citations. Keep the residue count unknown until a source explicitly establishes it.
- Resolved December 25, 2026. All three records now cite GSRS. Its des(1–3) entry lists the 67-residue human chain, which supplies the IGF-1 DES count.

## Second review

Checked the description and indication passages in each linked DailyMed label and the corresponding trial abstract indexed by Europe PMC. The trial results describe the studied populations. They do not expand the indications listed in the catalog.

| Record | Trial abstract | Interpretation |
| --- | --- | --- |
| Darbepoetin alfa | [TREAT](https://pubmed.ncbi.nlm.nih.gov/19880844/) | Both primary composites showed no significant difference. Stroke was more frequent with darbepoetin. The placebo group could receive rescue therapy. |
| Dulaglutide | [REWIND](https://pubmed.ncbi.nlm.nih.gov/31189511/) | The cardiovascular composite and all-cause mortality gave different results. |
| Octreotide | [PROMID](https://pubmed.ncbi.nlm.nih.gov/19704057/) | The interim report concerns tumor progression with long-acting octreotide. The acromegaly label refers to a separate use and formulation. |
| Pegfilgrastim | [Vogel et al.](https://pubmed.ncbi.nlm.nih.gov/15718314/) | The trial studied docetaxel for breast cancer. Participants who developed febrile neutropenia switched to open-label pegfilgrastim. |

Among 125 records, insulin lispro remains the only single-source entry. Erythropoietin and filgrastim remain the only entries without a recorded passage check. The three single-tier records are unchanged.

## Third review

Checked three study abstracts indexed by Europe PMC and kept their results separate from product indications.

- [Insulin lispro](https://pubmed.ncbi.nlm.nih.gov/9000704/) gained a six-month crossover trial. The episode rates include symptomatic and asymptomatic hypoglycemia. Timing relative to meals differed between treatments.
- [Erythropoietin](https://pubmed.ncbi.nlm.nih.gov/17108343/) gained the CHOIR comparison of two hemoglobin targets. Both arms received epoetin alfa. The protein description follows [UniProt P01588](https://www.uniprot.org/uniprotkb/P01588/entry). The regulatory claim follows [Epogen section 1.1, PDF page 3](https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/103234s5378lbl.pdf#page=3).
- [Filgrastim](https://pubmed.ncbi.nlm.nih.gov/1711156/) gained the small-cell lung cancer trial of recombinant methionyl G-CSF. The [CSF3 reference](https://www.uniprot.org/uniprotkb/P09919/entry) describes granulocyte production. The [FDA memorandum, PDF page 2](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2015/125553Orig1s000AdminCorres.pdf#page=2) dates from June 26, 2014 and describes the first license on February 20, 1991.

Every record now cites at least two distinct documents and has at least one recorded passage check. The audit counts 256 of 314 claims with a check date. All cited claims have check dates in 69 of 125 records. The remaining 58 claims span 56 records. These figures measure documentation coverage, not study quality.

## Fourth review

Checked 13 claims across 11 records on December 13, 2026.

| Source | Passage and scope |
| --- | --- |
| UniProt P05019 | The mature IGF-1 chain spans positions 49–118 inclusive. Its 70 residues do not establish a count for IGF-1 DES. |
| UniProt P01133 | The membrane precursor contains the EGF chain at positions 971–1023. The record now distinguishes the precursor location from the growth factor's function. |
| UniProt P19883 and P01563 | Checked follistatin binding to activin, interferon alpha-2 family membership, gene names and secretion. |
| UniProt P21781, P01127 and P01574 | Checked names, accessions and precursor lengths for FGF7, PDGF-B and interferon beta. These lengths describe the registry precursors. |
| FDA NDA 021839 | The first page of the August 30, 2005 approval letter gives the two qualifying populations for Increlex. |
| DailyMed | Checked Lantus SoloStar version 6, Victoza version 9 and Lupron Depot version 1478 against their indication sections. The unversioned Victoza page had advanced to version 11. The citation now links to the February 2023 text. |
| DailyMed Pitocin | Checked the description and postpartum indication. The [structured label XML](https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/969d5b35-0add-4c23-9605-6a5b6ab65c95.xml) identified version 16 effective May 6, 2026, although the history table listed version 15 as current. |

The audit now counts 269 checked claims out of 314. All claims have checks in 80 of 125 records. The 45 remaining claims each cite PubChem.

## Fifth review, December 14, 2026

Checked the final 45 claims against the [PubChem PUG REST service](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest). All 45 linked CIDs, molecular formulas and numeric molecular weights matched. The name comparison uses the PubChem title or a listed synonym. CID 16220016 describes salmon calcitonin specifically. The hGH fragment is listed as somatotropin (176–191).

Eleven of these claims include residue notation. Each matched a PubChem synonym with case ignored and punctuation preserved. LL-37 differs in capitalization. A listed synonym documents the notation and cannot establish the composition of a commercial product. No formulas, masses or sequences changed.

Run `NODE_ENV=production npx tsx scripts/check-pubchem.mjs` with curl and network access. This read-only check covers the 45 claims plus the previously checked GHRP-2 entry, for 46 property claims and 12 residue notations. It excludes other types of PubChem references. A mismatch requires review before changing the catalog.

The coverage report now shows check dates for all 314 cited claims across 125 records. This measures passage checks. It does not grade the quality of a study or establish clinical efficacy. IGF-1 DES, leuprolide and liraglutide still have one evidence tier each.
