# Molecular architecture atlas

The canonical /molecular-atlas provides a searchable collection of the 125 diagrams introduced in PRs 249, 252, 255, 256, 258, 261, 262, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275 and 276. It uses the same source-position renderer and architecture validation as monographs. The six PR 258 additions carry separately checked structural provenance.

The filters use the existing molecular classes, actual number of displayed chains, and filed annotation kinds (disulfides, cyclic links, marked residues/modifications and structural notes). Search matches names, aliases, filed notation, numbering and annotation labels. One displayed chain does not imply a linear or unmodified molecule. GHK-Cu depicts its ligand backbone, and PDB 3LRI is scope-limited to the deposited chain A.

All 125 cards and links are present in the initial HTML; filters operate on this bounded collection in the browser, with no new query routes, request-time search, URL query strings, or new custom analytics events. The atlas has one canonical sitemap entry and collection metadata pointing to existing monographs. The molecular reference inspector and tools page link to the atlas; the global navigation and existing research discovery event definitions remain unchanged. Individual feature and sequence links target filed reference claims directly. The eighteen architecture cohorts remain separate for analytics.

The shared renderer remains a schematic, not a 3D model. No mass calculation, generated structural prediction, or medical recommendation is introduced.

Tests cover exact atlas membership, filters, claim targets, initial HTML, metadata and links. The optional browser check is `node scripts/check-atlas-filters.mjs` against a production build with Playwright already installed.

## Molecular discovery intelligence (PR 259)

- **Topology:** the new facet distinguishes filed head-to-tail closure, side-chain cyclic links, and intra- or interchain disulfides. Categories may overlap. "No filed closure annotation" is an evidence limitation, not a statement of linearity or absence. Insulin analogs without individual filed bond annotations do not inherit the parent insulin annotation.
- **Exact motifs:** space-separated, case-insensitive, whole residue tokens from the reviewed backbone are matched contiguously. Positions are local to each displayed track. Only the explicitly filed head-to-tail ring can wrap across its conventional start, and a motif cannot traverse any position twice. Disulfide links and side-chain bridges do not create new sequence continuities; chains are never concatenated. This is a lexical match, not a homology, activity, or structural similarity score.
- **Provenance:** source type and recorded sequence-check date are displayed beside each existing claim link. Versioned labels, dated labels, registry lookups and other filed references are not ranked by quality or freshness.
- **Relationships:** the 146 existing indexed comparison pages supply 292 reciprocal links on 99 cards. These distinguish an available residue alignment from a side-by-side schematic. No new pair is indexed or inferred. The original comparison directory remains available.

All controls combine locally and clear together. No motif or filter text is sent in analytics or added to URLs. All 45 cards, recorded topology, source types and related links are present before JavaScript; only filtering and match positions require it. No new clinical or molecular claims are introduced.

PR 260 adds the offline [structural coverage intelligence report](structural-coverage-report.md) covering all 125 catalog records. The report now accounts for all 125 illustrated records; no offline candidates remain. Generate JSON with `npm run report:coverage`; refresh the committed review inventory with `npm run report:coverage -- --write`, and verify it with `npm run check:coverage`.

PR 261 adds seven registry-defined named peptides, with distinct free-peptide termini and a source-specific N-acetyl annotation for thymosin alpha-1. The atlas links to the existing indexed Selank–Semax comparison without inferring an alignment; exact motif search can identify their shared filed tokens.

PR 262 adds eleven [therapeutic peptide architectures](therapeutic-peptide-architecture.md), including an externally attached cysteine distinct from the numbered peptide backbone. External disulfides are a separate topology filter, and exact motifs never traverse the attachment. All records in the peptide identity review lane have now been reviewed.

PR 264 adds five [mature protein architectures](mature-protein-architecture.md). The sequence, precursor coordinates and filed disulfides are reviewed independently from mass, proteoform or 3D claims. The PTH parent-fragment comparison uses mature positions 1–34, without establishing clinical equivalence.

PR 265 adds four [neurotrophic growth factor architectures](neurotrophic-growth-factor-architecture.md), each with a single mature chain and three cited disulfides. Six existing indexed comparisons align the six corresponding disulfide cysteines before comparing intervening tokens; no assembly geometry or 3D superposition is inferred.

PR 266 adds [comparative FGF architecture](comparative-fgf-architecture.md): FGF1, FGF2 and intact FGF23. Only the existing FGF1/FGF2 pair receives a residue alignment. FGF23 processing is annotated without splitting the intact chain.

PR 267 adds [IGF-binding protein architecture](igf-binding-protein-architecture.md) and the existing IGFBP-1/IGFBP-3 comparison. Rule-based disulfide annotations are distinguished from experimental evidence.

PR 268 adds [globin architecture](globin-architecture.md): four reference chains and six existing indexed comparisons. The separate [remaining-catalog review manifest](architecture-review/README.md) is offline, not part of the public atlas.

PR 269 adds [ferritin and antioxidant architecture](ferritin-redox-architecture.md): six reference chains, with separate scope for metal binding and assembly. It also introduces the [vascular signaling guide](/topics/vascular-signaling-and-melanocortins).

PR 270 adds [circulating protein architecture](circulating-protein-architecture.md), including seven carrier chains, filed disulfides and ligand-contact positions. Only the lactoferrin/transferrin comparison receives a global token alignment. Intrachain links now reuse non-overlapping lanes with sufficient schematic headroom.

PR 271 adds [hematopoietic signaling architecture](hematopoietic-signaling-architecture.md): four chain schematics, including distinct KIT ligand soluble-chain coordinates and FDA GSRS-supported IL-3. Six reviewed dual-diagram comparisons are available without creating new indexed routes or inferring sequence alignment.

PR 272 adds [cardiac contractile architecture](cardiac-contractile-architecture.md), with exact reference chains, evidence-specific modification labels and a side-by-side comparison. The existing cardiac-troponin guide now references both canonical sequence records.

PR 273 adds [endocrine regulatory architecture](endocrine-regulatory-architecture.md): the processed AMH C-terminal chain and mature renin. No new indexed comparisons or alignments are introduced. Adiponectin and resistin remain offline pending feature-table review.

PR 274 adds [registry-scoped molecular identity](registry-scoped-molecular-identity.md): salmon calcitonin, the TB-500 fragment, Humanin and SHLP2 reference sequences, recombinant filgrastim and canonical FS315. Five existing indexed comparisons gain dual schematics without a residue alignment. No new indexable routes.

PR 276 completes [the 125-record molecular atlas](atlas-completion.md). The final 14 chain schematics use selected reviewed UniProt entries or FDA GSRS product records. No new comparison routes are indexed.

PR 277 refines the shared schematic renderer without changing the 125-record catalog. Long displayed chains use spaced residue-position ticks instead of densely overlapping residue dots; multichain schematics share a position scale and allocate independent vertical headroom for their filed links. Atlas cards group extensive annotations in native disclosures (all links remain in the initial HTML); narrow screens keep a single column until the medium breakpoint. Comparison tables expose a keyboard-focusable scroll region. Geometry is tested across every reviewed architecture. No source, feature, alignment or indexable route changes are introduced.

PR 279 adds a cross-catalog molecular identity guard and shared scope presentation. Existing names and aliases are checked for cross-record normalized collisions; referential counts, chain names, source URLs, precursor boundaries and source claims are compared against the resolved architectures. Palifermin and becaplermin retain their existing catalog precursor counts (194 and 241), but the interface explicitly identifies these as parent FGF7 and PDGF-B precursor counts rather than product backbone counts (140 and 218). Both link to the already filed parent reference. The inspector displays the same selected form and numbering as the atlas, and atlas search includes the recorded form. No new source, sequence, measured mass, route or clinical assertion is introduced.

## Molecular relationships

The curated registry in `src/lib/molecular-relationships.ts` resolves 19 explicit edges against both endpoints' checked sequence claims and any additional reference passages. Sequence-based edges verify the displayed residue tokens; assembly and shared-reference edges cite their specific source text. This is a catalog-derived projection, not a new external source review, evolutionary inference or evidence of clinical equivalence. No edges are inferred from class membership or comparison availability. Invalid references and changed sequence checks suppress the affected edge and fail integrity checks. The atlas exposes each edge once; monographs expose it bidirectionally and comparison pages expose it only for the exact pair when an architecture panel exists. No sitemap or indexability expansion is introduced.

## Registry identifier discovery

The atlas and catalog search share exact, case-insensitive lookup for explicitly filed UniProtKB accessions, PubChem CIDs, GSRS UNIIs and PDB entry codes. Prefixes (for example `CID 56843331`) require an exact type and value, even for misses; known bare identifiers take priority over general text. All other searches preserve existing text and motif behavior. Identifiers are projected only from named, checked reference claims with matching registry URLs (GSRS UUID links retain the explicitly named UNII); each displayed identifier links to its supporting claim. The initial projection covers 122 records and 136 per-record references. Octreotide, insulin lispro and insulin glargine retain their existing label-based evidence but no identifier in this projection. Parent protein entries for palifermin, becaplermin, filgrastim and the HGH fragment are separately scoped, as is the native EPO entry. The shared HGH accession returns both the parent and fragment records rather than collapsing them into one identity. No identifier is assigned based on sequence resemblance or class membership; an accession is a source record, not an assertion of formulation, chemical or clinical equivalence. The catalog-search response and molecular-reference record expose the same projection without changing route or indexing policy.

## Connected discovery views

The atlas accepts a namespaced URL fragment (`#atlas-search?record=insulin` or `#atlas-search?query=PDB+3LRI`) to restore record focus, exact identifier queries, motif tokens and existing filters. Changes replace the fragment without issuing a new route or creating indexed query pages. Search controls come first, followed by the existing comparison and relationship directories; a focused record uses the full result width. The initial server HTML still contains every record and all citation links; hydration applies the requested view. A specific record focus can be removed independently, and typing a new query broadens discovery by clearing record focus. Monographs and architecture comparisons link to their individual atlas records; registry references offer exact lookup links without changing the citation destination. Atlas cards expose reciprocal links for the 19 checked relationships (38 directions); other comparisons retain their existing comparison paths and are not presented as molecular ancestry. The shared URL codec bounds input, ignores unrelated fragment keys and preserves exact identifier and motif semantics. No scientific data or route/indexability changes are introduced.

The sitemap link audit treats only the atlas view namespace as structured: each generated record/query fragment must resolve to the rendered search region and a filed record or registry identifier present in the atlas HTML. All other fragment links must resolve to literal HTML IDs.

## Scientific knowledge graph

The atlas also exposes a [versioned JSON knowledge graph](scientific-knowledge-graph.md) with 537 nodes and 852 edges. It connects displayed architecture, registry and precursor references, explicitly documented molecular relationships, and checked REF claim nodes. Editorial class membership is separate from scientific relationships. The graph is a reproducible catalog projection; no new external review or inferred identity is introduced.
