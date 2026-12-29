# Research discovery measurement (PR 251)

## Scope
The existing Vercel Web Analytics integration remains the only analytics provider. New events use categorical, allowlisted properties and the existing organic-arrival flag. They are enabled wherever the site's existing Vercel analytics is enabled. Review only production-host data when evaluating changes. No user-entered search text, link URLs, compound names, claim IDs, new cookies, visitor IDs or new storage keys are added to these custom event properties. The SDK's normal page-view context remains unchanged.

| Event | Properties (in addition to organic) | Meaning |
| --- | --- | --- |
| research_discovery_click | from_type, to_type, placement | Activation of a marked discovery link, including keyboard and middle-click. Counts link activations, not successful destination visits. |
| research_section_jump | page_type, section | Activation of the existing compound record section navigation. Not passive scrolling. |
| research_architecture_reference | page_type, reference_type | Activation of an internal claim link from the molecular architecture figure (feature, sequence or mass). |
| research_disclosure_open | page_type, disclosure | A marked details element opens (more discovery links or backbone sequence). Closing is not counted. Repeat opens count. |

Existing organic_landing, comparison_open and primary_source_click event definitions, their storage and first-source engagement semantics are unchanged. A discovery click is not a primary-source click. The new events don't establish a person-level journey or prove a successful navigation.

## Evaluation plan
- After merge, confirm production ingestion for each of the four event names and verify that only approved categorical fields appear. Test the compound → trial → guide and compound → comparison → shared study pathways once; do not generate synthetic traffic at scale.
- Use 28 complete UTC days after verified ingestion, the production hostname only, with full-week comparisons where possible. Use production pageviews for the eligible page types as the denominator; report event activations per 100 eligible pageviews, not unique-reader conversion rates.
- Break discovery clicks down by from_type, to_type and placement. Compare preview with expanded-list activity and study/guide links. Report disclosure opens and section jumps separately, and examine existing primary-source clicks as an independent engagement measure.
- Review structure jumps, architecture sequence opens and internal reference activations against pageviews of the eight architecture pilot records; section jumps include all compound pages, so do not attribute all of them to the pilot.
- PR 252 adds a separate 16-record architecture cohort. Keep the original eight-record pilot denominator unchanged; report the expansion as its own cohort, starting from its deployment. Do not pool pre-expansion and post-expansion pageviews.
- PR 255 adds an eight-record structural coverage cohort. Measure it separately from the initial eight and the 16-record expansion; do not change historical denominators or event definitions.
- PR 256 adds a seven-record source-transcription cohort. Report separately, preserve historical denominators, and leave event definitions unchanged.
- If there are fewer than 100 eligible pageviews or the event counts are sparse, report raw counts as directional and extend the observation window; do not infer effectiveness from small counts. Use the findings to decide whether to change placement or expand the pilot, not to broaden comparison indexation.
- No A/B test or historical baseline for these new event names exists; the initial window establishes the baseline. No automated reporting or live dashboard was configured in this change.

## Verification
Unit tests verify the allowed routes, placements, section/reference categories, open-only disclosures and rejection of external/unknown destinations. The production HTTP suite checks that the marked links exist in rendered pages. A real Vercel production event delivery check is separate from local tests; don't claim ingestion until observed.

PR 258 adds a separate `chemistry` architecture cohort without altering the prior cohort definitions or event schema. The atlas now has 45 illustrated records and 79 links to already indexed comparisons.

PR 259 adds local atlas topology, provenance and exact motif filters plus reciprocal links to the existing 79 indexed comparisons. No new events or properties are emitted; motif queries, results, residues and filters are not added to analytics or URLs.

PR 261 adds the `named` architecture cohort: atlas membership grows to 52, with 80 existing indexed comparison links and 160 reciprocal links. No changes to clinical review semantics, existing discovery events or filter properties.

PR 262 adds the separate `therapeutic` cohort (11 records, 63 total atlas records). There are 94 existing indexed comparisons and 188 reciprocal links. Keep cohort denominators and deployment windows separate; there is no new event or pair indexation.

PR 264 adds the separate `mature` architecture cohort (five canonical mature protein chains; 68 total atlas entries). The 96 existing indexed comparisons provide 192 reciprocal links. Keep deployment windows separate; no new discovery event or indexation.

PR 265 adds the separate `neurotrophic` cohort (four records; 72 total atlas entries). 102 existing indexed comparisons provide 204 reciprocal links. Keep deployment windows separate; no new event or indexation.

PR 266 adds the `fgf` cohort (three records; 75 total atlas entries). 103 existing indexed comparisons provide 206 reciprocal links. No new event or indexation.

PR 267 adds the `igfbp` cohort (two records; 77 total atlas entries). 104 existing indexed comparisons provide 208 reciprocal links. No new event or indexation.

PR 268 adds the `globin` cohort (four records; 81 total atlas entries). 110 existing indexed comparisons provide 220 reciprocal links. No new event or indexation.

PR 269 adds the `redox` architecture cohort and `/topics/vascular-signaling-and-melanocortins` using existing guide discovery events; no new custom event or user-entered query collection.

PR 270 adds the `carrier` architecture cohort to existing architecture discovery surfaces; no new analytics events or indexable pairs.

PR 271 adds the `hematopoietic` cohort to existing discovery surfaces. Reviewed side-by-side comparisons retain their existing indexation policy; no new events or inferred alignments.

PR 272 adds the `cardiac` cohort and the existing cardiac troponin comparison to structural discovery. No new indexable routes or custom events.

PR 273 adds the `regulatory` cohort (two records; 102 total atlas entries). Keep the cohort separate from prior releases. No new indexed comparisons or custom discovery events.

PR 274 adds the `identity` cohort (six records; 108 total atlas entries). 126 existing indexed comparisons provide 252 reciprocal links. No new indexation or custom events.

PR 275 extends the `identity` cohort with three registry-defined protein records (111 total atlas entries). Keep the original six-record baseline separate in longitudinal reporting. 135 existing indexed comparisons provide 270 reciprocal links; no new indexation or custom events.

PR 276 completes the identity cohort with 14 additional records (23 total); the complete atlas covers 125 catalog entries. Existing analytics definitions and baseline remain unchanged.
