# Phase 14 search visibility

On December 14, 2026, the production sitemap contained 997 distinct URLs. The build from PR #95 had 46 topic guides with unique titles, but none linked directly to another topic. Every topic title repeated “Evidence comparison” before the site name.

## Changes

The guides now link to related questions through 50 bidirectional connections. For example, readers can move from adult hemoglobin subunits to oxygen transport and then to globins in different tissues. The comparison directory remains the full index.

The new titles drop the repeated suffix. Seven titles and four search descriptions distinguish nearby questions. The main areas to monitor are:

| Reader question | Intended page |
| --- | --- |
| How do GHRH analogs differ from GHRPs? | /topics/ghrh-vs-ghrp |
| Which residues do the peptides share? | /topics/growth-hormone-sequences |
| Which clinical outcomes did investigators measure? | /topics/growth-hormone-secretagogues |
| How do insulin analog sequences differ? | /topics/insulin-analogs |
| How do insulin concentrations and effects change over time? | /topics/insulin-time-action |
| What can a direct comparison of two drugs show? | /compare/semaglutide-vs-tirzepatide |
| Which metabolic trials support direct comparisons? | /topics/glp-1-agonists |
| What can separate placebo groups establish? | /topics/metabolic-trial-design |

## Measurement

The production-build crawl in scripts/test_seo.py checks titles, descriptions, canonicals, robots directives, links and reachability within two clicks of the homepage. A crawl cannot establish Google's indexing decisions.

No Search Console export was available for this pass. Once there are enough impressions, compare 28 days after recrawl with the preceding 28 days. In Performance, filter by query and inspect the Pages tab for the groups above. Check whether multiple URLs alternate for the same intent and whether combined clicks decline. Use URL Inspection to compare selected and declared canonicals before consolidating pages. Keep separate questions distinct when a query has multiple legitimate meanings.
