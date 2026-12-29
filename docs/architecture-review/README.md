# Remaining molecular architecture review — offline only

This manifest is a development artifact, not a catalog or scientific publication. All 38 entries remain excluded from the public atlas until individually promoted. The 87 released-candidate records and this 38-record backlog account for all 125 catalog entries.

| Stage | Count | Meaning |
| --- | ---: | --- |
| sequence-draft | 10 | Source sequence and candidate coordinates; feature review pending |
| mapped-draft | 13 | Retrieved canonical source and provisional feature mappings |
| blocked | 8 | No verified complete selected chain; explicit next source or identity blocker |
| product-sequence-draft | 2 | Product-specific sequence transcription, full form verification pending |
| identity-review | 2 | Precursor available, mature/product interpretation unresolved |
| notation-draft | 3 | Filed notation with interpretation limitations |

`remaining.json` holds sequence and notation candidates, checked catalog reference leads, source accessions and blockers. Source-specific records can be outdated or conflicting. A draft's absence of a link means no reviewed feature, not absent connectivity; no mass, glycoform or cofactor occupancy is inferred. No model-derived 3D geometry has been imported. A source transcription is not proof of structural annotation.

## Publication gates

- Validate accession/version, molecular form and boundary mapping against primary sources; resolve alternate starts, processing, assembly and links. For product-specific forms, use direct product evidence.
- Move only reviewed records into the live architecture/provenance registry and remove corresponding manifest entries. Update coverage and evidence reports, regression/SEO tests and mobile rendering checks.
- Require successful CI and Vercel preview before merge.

The local review build can be generated with `node scripts/render-architecture-review.mjs` (outputs a standalone HTML file under the temporary directory path printed by the script). It never writes to Next.js public assets. The generated page is an internal review aid, not a representation of native conformations.
