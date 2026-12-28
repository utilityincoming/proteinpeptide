# Molecular architecture pilot

Eight records now show schematic sequence positions, cited structural features, and a source-linked molecular weight where one is filed.

| Record | Backbone | Source-linked structural features | Cited molar mass (g/mol) |
| --- | --- | --- | --- |
| Human growth hormone | 191 mature residues | Two disulfides, mature numbering separate from precursor | ~22,125 |
| IGF-1 | 70 mature residues | Three native disulfides | 7,649 |
| Insulin | 21 + 30 residues | One intrachain and two interchain disulfides | 5,808 |
| Oxytocin | 9 residues | 1–6 disulfide and C-terminal amidation | 1,007.2 |
| Semaglutide | 31 residues | Aib2, C18 diacid linker on Lys20 | 4,113.58 |
| Tirzepatide | 39 residues | Aib2/Aib13, C20 diacid linker on Lys20, C-terminal amidation | 4,813.53 |
| BPC-157 | 15 residues | Filed backbone | 1,419.5 |
| GHK-Cu | 3 ligand residues | Copper(II) complex, no inferred coordination geometry | Not filed for this molecular form |

The table is a pilot scope record, not a second molecular data store. New source claims live in `src/lib/architecture-claims.ts` and enter the normal catalog review path. `src/lib/molecular-architecture.ts` maps each feature to a reference claim and verifies the residue at each indexed position before rendering. Existing evidence links, identifiers, and clinical findings remain intact.

The sequence-position schematic is not a folded molecular structure. It does not depict atom-level coordination, bond lengths, side-chain geometry, salts, product formulations, or biological outcomes. Mass values describe the cited form only; the HGH label reports an approximate value. GHK-Cu does not get an unverified mass inferred from free GHK or an alternative coordination or charge representation.

The first two long-chain sequences come from published reference sequence figures/tables and are checked against the filed mature counts and cysteine positions. The HGH paper reports partial experimental peptide coverage and the IGF-1 paper compares a shorter mutant to the full wild-type sequence; neither is represented as an independent full-sequence experimental determination.

Tests verify pilot coverage, residue identity at annotated positions, claim references, mass extraction, and visible claim anchors. Do not add a new pilot annotation without a matching filed source.
