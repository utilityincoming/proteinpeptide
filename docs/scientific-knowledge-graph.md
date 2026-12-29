# Scientific knowledge graph

Endpoint: [molecular-graph.json](https://proteinpeptide.com/molecular-graph.json). JSON, schema version 1. Static public data response with a noindex header; not an additional indexed page. Discoverable from the atlas, research tools, molecular reference and llms.txt. The full graph is not sent in the atlas client payload.

The graph is deterministically projected from the existing catalog at build time. It has no wall-clock generation date: each compound carries its filed lastReviewed date, and each reference carries the original publication date and checkedOn date. No external lookup, new clinical assertion or inferred molecular relationship occurs here.

## Nodes

| Type | Count | Identity and scope |
| --- | ---: | --- |
| compound | 125 | Stable catalog slug, public record URL, name, aliases, kind, record review date and selected architecture counts/numbering/form where resolved |
| catalog_class | 15 | Existing editorial filing category and class URL, not an inferred biological ontology |
| registry_identifier | 135 | Namespace and accession/identifier. Shared identifiers are one node with separate record edges; no implied equivalence |
| reference_claim | 262 | Record-scoped checked REF claim ID, exact public claim URL, source name and HTTPS URL, date, checkedOn, optional checked scope and locator |

## Edges

| Type | Count | From → to |
| --- | ---: | --- |
| catalog_membership | 125 | Compound → editorial class |
| checked_reference | 262 | Compound → its checked REF claim |
| sequence_reference | 125 | Compound → its resolved displayed backbone claim |
| annotation_reference | 133 | Compound → its filed annotation claim, with grouped annotation kinds and labels |
| precursor_reference | 52 | Compound → its checked precursor claim, scoped as mapped, reported or parent protein; not the displayed count |
| registry_reference | 136 | Compound → registry identifier, with source scope and one checked claim ID |
| molecular_relationship | 19 | Compound → compound with the original relationship kind, summary and checked evidence from both endpoints |

Total: 537 nodes, 852 edges. The displayed chain counts exclude attached moieties according to the existing architecture; geometry and complete sequence notation remain in the atlas and catalog. Clinical, preclinical and other tiers remain in the catalog, not in this graph. Relationship direction is **filed order only**, not ancestry, causality or pharmacologic equivalence.

## Contract

The top-level object contains schemaVersion, datasetUrl, catalogUrl, atlasUrl, scope, summary, nodes and edges. Node IDs are opaque, stable, type-prefixed strings (for example compound:hgh, identifier:uniprot:P01241, claim:hgh:hgh-uniprot-identity). Edge IDs are composed from type, from and to separated by a vertical bar. All from/to/evidence IDs resolve within nodes; node and edge arrays are sorted by ID. Evidence arrays reference checked reference_claim nodes, not registry identifier nodes. Publication date precision is preserved. Omitted optional fields mean no value is projected from the catalog, not that a property is biologically absent.

The shared HGH accession has two separate registry_reference edges: the mature growth-hormone record and the fragment record's parent-protein reference. No pairwise comparison is automatically promoted to a molecular_relationship. The graph report fails on dangling or duplicate nodes and edges, missing or mismatched reference ownership, invalid relationship scope, count inconsistencies, or unresolved checked structural/relationship evidence. Catalog and graph endpoint projections are checked in CI, including the noindex response and the rendered export link.
