# Comparative molecular architecture

PR 254 extends the existing comparison monographs with side-by-side source-linked diagrams where **both** architecture configurations resolve and the pair is reviewed. At launch this covers 71 existing reviewed pairs, including 37 indexed pairs discoverable from the Molecular Atlas. No pair changes its canonical path, review status or indexation. The page uses independently normalized schematics and explicit residue counts; the existing length tracks, evidence coverage, comparison table and standard-residue interactive alignment remain in place.

## Residue comparison
25 of the eligible pairs also have a token comparison. The explicit groups are the six filed incretin analog backbones, the three GHRH analogs, the three HGH/fragment records, the three IGF variants, and the bremelanotide/Melanotan II pair. The group is a computational comparison scope, not a claim of common biological action or evolutionary homology. For the other 46 pairs, show both sourced architectures without a new token alignment.

- Global comparisons use the existing scoring (match +2, mismatch −1, gap −2) over complete tokens, retaining nonstandard residues such as Aib and D-Phe as one residue each.
- HGH/fragment comparisons use the filed 176–191 window, displaying positions on each original chain. AOD-9604 and the native fragment differ at position 1 (Tyr versus Phe); the other 15 tokens match.
- IGF comparisons use the filed domain mapping: DES lacks three N-terminal residues; the deposited LR3 chain A has a 13-residue extension with the two filed domain substitutions. Local chain positions remain explicit. The mapping applies only to the deposited chain.
- A matching residue token does not establish matching terminal chemistry, lipidation or ring chemistry. Bremelanotide/Melanotan II is the seven-token match example: the filed free acid and amide annotations differ.
- Features are directly linked to each record's checked reference claims. A missing annotation is never treated as chemical absence. No inferred mass, folding, efficacy or equivalence.

The prior analytics events and eight-record pilot / sixteen-record expansion definitions remain unchanged. Diagram additions advance the publication date only on eligible comparison pages; no new evidence review or source-check date is implied.

Tests validate the exact 71/25/37 coverage, token round-trip and positions, specific fragment/variant mappings, links to local claim anchors, and the existing indexed comparison set. Full rendered/browser regression checks are separate from the data tests.

Optional responsive browser check: `node scripts/check-comparative-architecture.mjs` against a production build with Playwright installed.
