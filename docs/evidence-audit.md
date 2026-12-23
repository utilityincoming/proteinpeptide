# Evidence data audit

Generated 2026-12-23 by `npm run report:evidence`. Edit `scripts/evidence-reports.ts` instead of this file.

Run `npm run check:evidence` for the rules alone. An error fails the command and CI. A warning is an editorial lead.

## Schema

The types live in `src/lib/compound.ts`. Records come from `src/lib/catalog.ts`, `src/lib/catalog-stubs.ts` and `src/lib/research.ts`.

- `source` and `url` hold the citation. The identifier is read from those two fields and `locator`.
- `date` holds the publication date, or the lookup date when the source name says "Registry lookup".
- `checkedOn` holds the passage check. It is separate from both.
- `limitation` holds the caveat. No separate conflict field exists.
- Residue count, sequence and molar mass are read from claim text by `src/lib/molecular-data.ts`.

## Totals

| Part | Records | Claims | Status |
| --- | --- | --- | --- |
| Proteins | 66 | 227 | approved 17, reference 49 |
| U.S. peptide product records | 32 | 119 | approved 31, discontinued 1 |
| Research-use-only peptides | 27 | 104 | research use only 27 |

| Tier | Claims | Records |
| --- | --- | --- |
| REF | 145 | 122 |
| CLIN | 225 | 121 |
| PRE | 80 | 77 |
| 3P | 0 | 0 |
| VEN | 0 | 0 |
| COMM | 0 | 0 |

The 3P, VEN and COMM rules guard future entries. No filed claim uses those tiers today, so the caveat rule has nothing to check yet. Its unit tests use sample records.

| Date type | Claims | Oldest | Latest |
| --- | --- | --- | --- |
| Registry lookup | 117 | 2026-11-20 | 2026-12-13 |
| Publication or label | 333 | 1978-05 | 2026-12-01 |
| Passage check | 450 | 2026-11-28 | 2026-12-16 |

| Molecular detail | Records |
| --- | --- |
| Residue count | 91 |
| Residue notation | 34 |
| Sequence that can be aligned | 22 |
| Precursor length only | 4 |
| Molar mass | 46 |
| Mass basis · Unmodified chain | 8 |
| Mass basis · Modified compound | 15 |
| Mass basis · Mass without a chain to check | 23 |
| Mass basis · No cited mass | 79 |

## Findings

### warning · status-source (26)

- `hgh` · Filed as approved without an FDA or DailyMed citation
- `semaglutide` · Filed as approved without an FDA or DailyMed citation
- `interferon-alfa` · Filed as approved without an FDA or DailyMed citation
- `insulin-aspart` · Filed as approved without an FDA or DailyMed citation
- `insulin-glulisine` · Filed as approved without an FDA or DailyMed citation
- `insulin-detemir` · Filed as approved without an FDA or DailyMed citation
- `insulin-degludec` · Filed as approved without an FDA or DailyMed citation
- `palifermin` · Filed as approved without an FDA or DailyMed citation
- `becaplermin` · Filed as approved without an FDA or DailyMed citation
- `interferon-beta` · Filed as approved without an FDA or DailyMed citation
- `sermorelin` · Filed as discontinued without an FDA or DailyMed citation
- `lixisenatide` · Filed as approved without an FDA or DailyMed citation
- `glucagon` · Filed as approved without an FDA or DailyMed citation
- `goserelin` · Filed as approved without an FDA or DailyMed citation
- `triptorelin` · Filed as approved without an FDA or DailyMed citation
- `histrelin` · Filed as approved without an FDA or DailyMed citation
- `nafarelin` · Filed as approved without an FDA or DailyMed citation
- `ganirelix` · Filed as approved without an FDA or DailyMed citation
- `cetrorelix` · Filed as approved without an FDA or DailyMed citation
- `cosyntropin` · Filed as approved without an FDA or DailyMed citation
- `desmopressin` · Filed as approved without an FDA or DailyMed citation
- `teriparatide` · Filed as approved without an FDA or DailyMed citation
- `calcitonin` · Filed as approved without an FDA or DailyMed citation
- `setmelanotide` · Filed as approved without an FDA or DailyMed citation
- `bremelanotide` · Filed as approved without an FDA or DailyMed citation
- `afamelanotide` · Filed as approved without an FDA or DailyMed citation

### warning · mass-disulfide (1)

- `insulin-aspart` · Cited mass 5832 matches 2 separate chains (5831.6) with no disulfide bonds

The `status-source` list does not question the filed status. It marks records where a reader cannot check that status from a cited label or FDA document.

## Metadata the schema does not hold

These are proposals. No field has been added and no record needs migrating. Each would be optional and would need a cited source.

| Detail | Held today | Possible field | Value |
| --- | --- | --- | --- |
| Chain count | Read from notation when every chain is listed | `chains?: { name; residues }[]` on `Compound` | Separates insulin's two chains from single-chain peptides. Covers assembled proteins such as hemoglobin. |
| Modifications and conjugations | Prose or notation in a claim | `modifications?: { kind; position?; claimId }[]` on `Compound` | Explains why a mass differs from the plain chain. Covers fatty acids, PEG, amide caps and disulfide bonds. |
| Approval and discontinuation dates | Prose in some label claims | `regulatoryEvents?: { event; date; claimId }[]` on `Compound` | Gives the status label a date and a source. |
| Assay type | Nothing. No 3P or VEN claim is filed | `assay?: { method; sample?; lab? }` on `Claim` | Tells an HPLC purity figure from a mass spectrometry identity check. Add it with the first such claim. |
| Salt or free base | Nothing | `massForm?: "free" \| "salt"` on `Claim` | Vendors often quote the acetate or trifluoroacetate mass. |

## Records

| Record | Status | Tiers | Claims | Oldest lookup | Reviewed | Residues | Molar mass (g/mol) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Human growth hormone](https://proteinpeptide.com/compounds/hgh) | approved | REF, CLIN | 3 | none | 2026-12-16 | 191 | none |
| [IGF-1](https://proteinpeptide.com/compounds/igf-1) | approved | REF, CLIN | 6 | 2026-11-20 | 2026-12-16 | 70 | none |
| [Tesamorelin](https://proteinpeptide.com/compounds/tesamorelin) | approved | REF, CLIN, PRE | 5 | 2026-12-12 | 2026-12-14 | 44 | none |
| [Octreotide](https://proteinpeptide.com/compounds/octreotide) | approved | REF, CLIN | 4 | none | 2026-12-15 | none | none |
| [Insulin](https://proteinpeptide.com/compounds/insulin) | approved | REF, CLIN | 3 | 2026-11-20 | 2026-12-16 | 51 | none |
| [Semaglutide](https://proteinpeptide.com/compounds/semaglutide) | approved | REF, CLIN, PRE | 7 | 2026-12-12 | 2026-12-16 | 31 | none |
| [Erythropoietin](https://proteinpeptide.com/compounds/epo) | approved | REF, CLIN | 3 | 2026-11-20 | 2026-12-13 | none | none |
| [Filgrastim](https://proteinpeptide.com/compounds/filgrastim) | approved | REF, CLIN | 3 | 2026-11-20 | 2026-12-13 | none | none |
| [Epidermal growth factor](https://proteinpeptide.com/compounds/egf) | reference | REF, CLIN | 2 | 2026-11-20 | 2026-12-13 | none | none |
| [Follistatin](https://proteinpeptide.com/compounds/follistatin) | reference | REF, CLIN | 3 | 2026-11-20 | 2026-12-16 | none | none |
| [Interferon alfa](https://proteinpeptide.com/compounds/interferon-alfa) | approved | REF, CLIN | 2 | 2026-11-20 | 2026-12-16 | none | none |
| [Insulin lispro](https://proteinpeptide.com/compounds/insulin-lispro) | approved | REF, CLIN | 6 | none | 2026-12-16 | 51 | none |
| [Insulin aspart](https://proteinpeptide.com/compounds/insulin-aspart) | approved | REF, CLIN | 7 | 2026-11-24 | 2026-12-16 | 51 | 5832 |
| [Insulin glulisine](https://proteinpeptide.com/compounds/insulin-glulisine) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-14 | none | 5823 |
| [Insulin glargine](https://proteinpeptide.com/compounds/insulin-glargine) | approved | REF, CLIN | 11 | none | 2026-12-16 | 53 | none |
| [Insulin detemir](https://proteinpeptide.com/compounds/insulin-detemir) | approved | REF, CLIN | 7 | 2026-11-24 | 2026-12-16 | none | 5917 |
| [Insulin degludec](https://proteinpeptide.com/compounds/insulin-degludec) | approved | REF, CLIN | 4 | 2026-11-24 | 2026-12-14 | none | 6104 |
| [Darbepoetin alfa](https://proteinpeptide.com/compounds/darbepoetin) | approved | REF, CLIN | 3 | none | 2026-12-13 | 165 | none |
| [Pegfilgrastim](https://proteinpeptide.com/compounds/pegfilgrastim) | approved | REF, CLIN | 3 | none | 2026-12-13 | none | none |
| [Palifermin](https://proteinpeptide.com/compounds/palifermin) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-13 | none | none |
| [Becaplermin](https://proteinpeptide.com/compounds/becaplermin) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-13 | none | none |
| [Interferon beta](https://proteinpeptide.com/compounds/interferon-beta) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-13 | none | none |
| [Lanreotide](https://proteinpeptide.com/compounds/lanreotide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-14 | 8 | 1096.3 |
| [Pasireotide](https://proteinpeptide.com/compounds/pasireotide) | approved | REF, CLIN | 4 | 2026-11-24 | 2026-12-15 | 6 | 1047.2 |
| [Sermorelin](https://proteinpeptide.com/compounds/sermorelin) | discontinued | REF, CLIN, PRE | 4 | 2026-11-24 | 2026-12-16 | 29 | 3357.9 |
| [Liraglutide](https://proteinpeptide.com/compounds/liraglutide) | approved | CLIN | 8 | none | 2026-12-16 | none | none |
| [Dulaglutide](https://proteinpeptide.com/compounds/dulaglutide) | approved | REF, CLIN | 7 | none | 2026-12-14 | none | none |
| [Exenatide](https://proteinpeptide.com/compounds/exenatide) | approved | REF, CLIN | 8 | 2026-11-24 | 2026-12-16 | 39 | 4187 |
| [Lixisenatide](https://proteinpeptide.com/compounds/lixisenatide) | approved | REF, CLIN | 4 | 2026-11-24 | 2026-12-14 | none | 4858 |
| [Tirzepatide](https://proteinpeptide.com/compounds/tirzepatide) | approved | REF, CLIN, PRE | 7 | 2026-12-12 | 2026-12-16 | 39 | none |
| [Glucagon](https://proteinpeptide.com/compounds/glucagon) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-16 | none | 3482.7 |
| [Leuprolide](https://proteinpeptide.com/compounds/leuprolide) | approved | CLIN | 2 | none | 2026-12-16 | none | none |
| [Goserelin](https://proteinpeptide.com/compounds/goserelin) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-14 | none | 1269.4 |
| [Triptorelin](https://proteinpeptide.com/compounds/triptorelin) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-16 | none | 1311.4 |
| [Histrelin](https://proteinpeptide.com/compounds/histrelin) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-16 | none | 1323.5 |
| [Nafarelin](https://proteinpeptide.com/compounds/nafarelin) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-16 | none | 1322.5 |
| [Ganirelix](https://proteinpeptide.com/compounds/ganirelix) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-16 | none | 1570.3 |
| [Cetrorelix](https://proteinpeptide.com/compounds/cetrorelix) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-16 | none | 1431 |
| [Oxytocin](https://proteinpeptide.com/compounds/oxytocin) | approved | REF, CLIN | 3 | none | 2026-12-13 | 9 | none |
| [Cosyntropin](https://proteinpeptide.com/compounds/cosyntropin) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-16 | none | 2933.4 |
| [Desmopressin](https://proteinpeptide.com/compounds/desmopressin) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-15 | none | 1069.2 |
| [Teriparatide](https://proteinpeptide.com/compounds/teriparatide) | approved | REF, CLIN | 4 | 2026-11-24 | 2026-12-16 | none | 4118 |
| [Abaloparatide](https://proteinpeptide.com/compounds/abaloparatide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-15 | 34 | 3961 |
| [Calcitonin](https://proteinpeptide.com/compounds/calcitonin) | approved | REF, CLIN | 2 | 2026-11-24 | 2026-12-14 | none | 3431.9 |
| [Etelcalcetide](https://proteinpeptide.com/compounds/etelcalcetide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-16 | none | 1048.3 |
| [Teduglutide](https://proteinpeptide.com/compounds/teduglutide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-15 | none | 3752.1 |
| [Linaclotide](https://proteinpeptide.com/compounds/linaclotide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-15 | none | 1526.8 |
| [Plecanatide](https://proteinpeptide.com/compounds/plecanatide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-15 | none | 1681.9 |
| [Setmelanotide](https://proteinpeptide.com/compounds/setmelanotide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-16 | 8 | 1117.3 |
| [Bremelanotide](https://proteinpeptide.com/compounds/bremelanotide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-14 | 7 | 1025.2 |
| [Afamelanotide](https://proteinpeptide.com/compounds/afamelanotide) | approved | REF, CLIN | 3 | 2026-11-24 | 2026-12-14 | 13 | 1646.8 |
| [CJC-1295](https://proteinpeptide.com/compounds/cjc-1295) | research use only | REF, CLIN, PRE | 5 | 2026-11-23 | 2026-12-16 | 30 | 3647.2 |
| [Ipamorelin](https://proteinpeptide.com/compounds/ipamorelin) | research use only | REF, CLIN, PRE | 3 | 2026-11-23 | 2026-12-14 | 5 | 711.9 |
| [GHRP-2](https://proteinpeptide.com/compounds/ghrp-2) | research use only | REF, CLIN, PRE | 3 | 2026-12-12 | 2026-12-16 | 6 | 818 |
| [GHRP-6](https://proteinpeptide.com/compounds/ghrp-6) | research use only | REF, CLIN, PRE | 4 | 2026-11-23 | 2026-12-16 | 6 | 873 |
| [Hexarelin](https://proteinpeptide.com/compounds/hexarelin) | research use only | REF, CLIN, PRE | 4 | 2026-11-23 | 2026-12-16 | 6 | 887 |
| [AOD-9604](https://proteinpeptide.com/compounds/aod-9604) | research use only | REF, CLIN, PRE | 5 | 2026-11-23 | 2026-12-16 | 16 | 1815.1 |
| [hGH fragment 176–191](https://proteinpeptide.com/compounds/hgh-fragment-176-191) | research use only | REF, PRE | 3 | 2026-11-23 | 2026-12-14 | 16 | 1799.1 |
| [IGF-1 LR3](https://proteinpeptide.com/compounds/igf-1-lr3) | research use only | REF, PRE | 4 | none | 2026-12-12 | 83 | none |
| [IGF-1 DES](https://proteinpeptide.com/compounds/igf-1-des) | research use only | PRE | 2 | none | 2026-12-12 | none | none |
| [Kisspeptin-10](https://proteinpeptide.com/compounds/kisspeptin-10) | research use only | REF, CLIN, PRE | 5 | 2026-11-23 | 2026-12-16 | 10 | 1302.4 |
| [Melanotan II](https://proteinpeptide.com/compounds/melanotan-ii) | research use only | REF, CLIN, PRE | 4 | 2026-11-23 | 2026-12-16 | 7 | 1024.2 |
| [BPC-157](https://proteinpeptide.com/compounds/bpc-157) | research use only | REF, CLIN, PRE | 3 | 2026-11-23 | 2026-12-16 | 15 | 1419.5 |
| [TB-500](https://proteinpeptide.com/compounds/tb-500) | research use only | REF, PRE | 3 | 2026-11-23 | 2026-12-14 | 7 | 889 |
| [Thymosin alpha-1](https://proteinpeptide.com/compounds/thymosin-alpha-1) | research use only | REF, CLIN, PRE | 5 | 2026-11-23 | 2026-12-15 | 28 | 3108.3 |
| [LL-37](https://proteinpeptide.com/compounds/ll-37) | research use only | REF, CLIN, PRE | 3 | 2026-11-23 | 2026-12-16 | 37 | 4493 |
| [Selank](https://proteinpeptide.com/compounds/selank) | research use only | REF, CLIN, PRE | 5 | 2026-11-23 | 2026-12-16 | 7 | 751.9 |
| [Semax](https://proteinpeptide.com/compounds/semax) | research use only | REF, CLIN, PRE | 4 | 2026-11-23 | 2026-12-16 | 7 | 813.9 |
| [Epitalon](https://proteinpeptide.com/compounds/epitalon) | research use only | REF, CLIN, PRE | 5 | 2026-11-23 | 2026-12-16 | 4 | 390.35 |
| [DSIP](https://proteinpeptide.com/compounds/dsip) | research use only | REF, CLIN | 3 | 2026-11-23 | 2026-12-16 | 9 | 848.8 |
| [MOTS-c](https://proteinpeptide.com/compounds/mots-c) | research use only | REF, CLIN, PRE | 3 | 2026-11-23 | 2026-12-16 | 16 | 2174.6 |
| [Humanin](https://proteinpeptide.com/compounds/humanin) | research use only | REF, CLIN, PRE | 5 | none | 2026-12-16 | 24 | none |
| [SHLP2](https://proteinpeptide.com/compounds/shlp2) | research use only | REF, CLIN, PRE | 4 | none | 2026-12-16 | 26 | none |
| [Cagrilintide](https://proteinpeptide.com/compounds/cagrilintide) | research use only | REF, CLIN, PRE | 3 | none | 2026-12-14 | 37 | none |
| [Survodutide](https://proteinpeptide.com/compounds/survodutide) | research use only | REF, CLIN, PRE | 4 | none | 2026-12-15 | 29 | none |
| [Mazdutide](https://proteinpeptide.com/compounds/mazdutide) | research use only | REF, CLIN, PRE | 4 | none | 2026-12-14 | 34 | none |
| [Retatrutide](https://proteinpeptide.com/compounds/retatrutide) | research use only | REF, CLIN, PRE | 4 | none | 2026-12-14 | 39 | none |
| [GHK-Cu](https://proteinpeptide.com/compounds/ghk-cu) | research use only | REF, CLIN, PRE | 4 | 2026-12-12 | 2026-12-16 | 3 | none |
| [Adiponectin](https://proteinpeptide.com/compounds/adiponectin) | reference | REF, CLIN, PRE | 5 | 2026-12-13 | 2026-12-16 | 226 | none |
| [Leptin](https://proteinpeptide.com/compounds/leptin) | reference | REF, CLIN, PRE | 4 | 2026-12-13 | 2026-12-16 | 146 | none |
| [KIT ligand](https://proteinpeptide.com/compounds/kit-ligand) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 248 | none |
| [Thrombopoietin](https://proteinpeptide.com/compounds/thrombopoietin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 332 | none |
| [Brain-derived neurotrophic factor](https://proteinpeptide.com/compounds/bdnf) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 119 | none |
| [Nerve growth factor](https://proteinpeptide.com/compounds/ngf) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 120 | none |
| [Prolactin](https://proteinpeptide.com/compounds/prolactin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 199 | none |
| [Relaxin-1](https://proteinpeptide.com/compounds/relaxin-1) | reference | REF, CLIN, PRE | 4 | 2026-12-13 | 2026-12-16 | none | none |
| [Fibroblast growth factor 23](https://proteinpeptide.com/compounds/fgf23) | reference | REF, CLIN, PRE | 4 | 2026-12-13 | 2026-12-16 | 227 | none |
| [Parathyroid hormone](https://proteinpeptide.com/compounds/parathyroid-hormone) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 84 | none |
| [IGFBP-1](https://proteinpeptide.com/compounds/igfbp-1) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 234 | none |
| [IGFBP-3](https://proteinpeptide.com/compounds/igfbp-3) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 264 | none |
| [Fibroblast growth factor 1](https://proteinpeptide.com/compounds/fgf1) | reference | REF, CLIN, PRE | 4 | 2026-12-13 | 2026-12-16 | 140 | none |
| [Fibroblast growth factor 2](https://proteinpeptide.com/compounds/fgf2) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 146 | none |
| [Fibroblast growth factor 21](https://proteinpeptide.com/compounds/fgf21) | reference | REF, CLIN, PRE | 5 | 2026-12-13 | 2026-12-16 | 181 | none |
| [Resistin](https://proteinpeptide.com/compounds/resistin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 90 | none |
| [Anti-Müllerian hormone](https://proteinpeptide.com/compounds/amh) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 109 | none |
| [Sex hormone-binding globulin](https://proteinpeptide.com/compounds/shbg) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 373 | none |
| [Angiotensinogen](https://proteinpeptide.com/compounds/angiotensinogen) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 452 | none |
| [Renin](https://proteinpeptide.com/compounds/renin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 340 | none |
| [Apolipoprotein A-I](https://proteinpeptide.com/compounds/apoa1) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 243 | none |
| [Apolipoprotein E](https://proteinpeptide.com/compounds/apoe) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 299 | none |
| [Thyroxine-binding globulin](https://proteinpeptide.com/compounds/tbg) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 395 | none |
| [Transthyretin](https://proteinpeptide.com/compounds/transthyretin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 127 | none |
| [GM-CSF](https://proteinpeptide.com/compounds/gm-csf) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 127 | none |
| [Interleukin-3](https://proteinpeptide.com/compounds/il-3) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 133 | none |
| [Neurotrophin-3](https://proteinpeptide.com/compounds/nt-3) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 119 | none |
| [Neurotrophin-4](https://proteinpeptide.com/compounds/nt-4) | reference | REF, CLIN, PRE | 4 | 2026-12-13 | 2026-12-16 | 130 | none |
| [Placenta growth factor](https://proteinpeptide.com/compounds/plgf) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 203 | none |
| [Vascular endothelial growth factor B](https://proteinpeptide.com/compounds/vegf-b) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 186 | none |
| [Lactoferrin](https://proteinpeptide.com/compounds/lactoferrin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 691 | none |
| [Transferrin](https://proteinpeptide.com/compounds/transferrin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 679 | none |
| [Serum albumin](https://proteinpeptide.com/compounds/albumin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 585 | none |
| [Vitamin D-binding protein](https://proteinpeptide.com/compounds/vitamin-d-binding-protein) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 458 | none |
| [Myoglobin](https://proteinpeptide.com/compounds/myoglobin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 153 | none |
| [Neuroglobin](https://proteinpeptide.com/compounds/neuroglobin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 151 | none |
| [Catalase](https://proteinpeptide.com/compounds/catalase) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 526 | none |
| [Superoxide dismutase 1](https://proteinpeptide.com/compounds/sod1) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 153 | none |
| [Cardiac troponin I](https://proteinpeptide.com/compounds/cardiac-troponin-i) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 209 | none |
| [Cardiac troponin T](https://proteinpeptide.com/compounds/cardiac-troponin-t) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 297 | none |
| [Ferritin heavy chain](https://proteinpeptide.com/compounds/ferritin-heavy) | reference | REF, CLIN, PRE | 4 | 2026-12-13 | 2026-12-16 | 183 | none |
| [Ferritin light chain](https://proteinpeptide.com/compounds/ferritin-light) | reference | REF, CLIN, PRE | 4 | 2026-12-13 | 2026-12-16 | 174 | none |
| [Mitochondrial ferritin](https://proteinpeptide.com/compounds/mitochondrial-ferritin) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 193 | none |
| [Hemoglobin alpha chain](https://proteinpeptide.com/compounds/hemoglobin-alpha) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 141 | none |
| [Hemoglobin beta chain](https://proteinpeptide.com/compounds/hemoglobin-beta) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 146 | none |
| [Superoxide dismutase 2](https://proteinpeptide.com/compounds/sod2) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 198 | none |
| [Superoxide dismutase 3](https://proteinpeptide.com/compounds/sod3) | reference | REF, CLIN, PRE | 3 | 2026-12-13 | 2026-12-16 | 222 | none |
