# Remaining molecular architecture review — offline only

This manifest is a development artifact, not a catalog or scientific publication. All 125 records now have a source-scoped public schematic; the offline backlog is empty. The same publication gates apply to future additions.

`remaining.json` holds sequence and notation candidates, checked catalog reference leads, source accessions and blockers. Source-specific records can be outdated or conflicting. A draft's absence of a link means no reviewed feature, not absent connectivity; no mass, glycoform or cofactor occupancy is inferred. No model-derived 3D geometry has been imported. A source transcription is not proof of structural annotation.

## Publication gates

- Validate accession/version, molecular form and boundary mapping against primary sources; resolve alternate starts, processing, assembly and links. For product-specific forms, use direct product evidence.
- Move only reviewed records into the live architecture/provenance registry and remove corresponding manifest entries. Update coverage and evidence reports, regression/SEO tests and mobile rendering checks.
- Require successful CI and Vercel preview before merge.

The local review build can be generated with `node scripts/render-architecture-review.mjs` (outputs a standalone HTML file under the temporary directory path printed by the script). It never writes to Next.js public assets. The generated page is an internal review aid, not a representation of native conformations.
