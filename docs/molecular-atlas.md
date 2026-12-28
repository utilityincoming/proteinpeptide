# Molecular architecture atlas

The canonical /molecular-atlas provides a searchable collection of the 45 diagrams introduced in PRs 249, 252, 255, 256 and 257. It uses the same source-position renderer and architecture validation as monographs. The six PR 257 additions carry separately checked structural provenance.

The filters use the existing molecular classes, actual number of displayed chains, and filed annotation kinds (disulfides, cyclic links, marked residues/modifications and structural notes). Search matches names, aliases, filed notation, numbering and annotation labels. One displayed chain does not imply a linear or unmodified molecule. GHK-Cu depicts its ligand backbone, and PDB 3LRI is scope-limited to the deposited chain A.

All 45 cards and links are present in the initial HTML; filters operate on this bounded collection in the browser, with no new query routes, request-time search, URL query strings, or new custom analytics events. The atlas has one canonical sitemap entry and collection metadata pointing to existing monographs. The molecular reference inspector and tools page link to the atlas; the global navigation and existing research discovery event definitions remain unchanged. Individual feature and sequence links target filed reference claims directly. The five architecture cohorts remain separate for analytics.

The shared renderer remains a schematic, not a 3D model. No mass calculation, generated structural prediction, or medical recommendation is introduced.

Tests cover exact atlas membership, filters, claim targets, initial HTML, metadata and links. The optional browser check is `node scripts/check-atlas-filters.mjs` against a production build with Playwright already installed.
