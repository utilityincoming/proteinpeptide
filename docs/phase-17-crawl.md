# Phase 17 crawl audit

On December 15, 2026, the production sitemap matched the local production build at merge `76e8b1d` on a second fetch. The first fetch had older modification dates for the 18 comparisons in batch 39. All 997 URLs were present in both responses. The live robots file allowed crawling and listed the HTTPS sitemap.

The live [semaglutide record](https://proteinpeptide.com/compounds/semaglutide) and [afamelanotide comparison](https://proteinpeptide.com/compare/afamelanotide-vs-melanotan-ii) returned HTTP 200 with self-referencing canonicals and index, follow directives. The comparison included its batch 39 question.

## Internal discovery

These figures use links in the initial HTML of local production builds. Each source and destination count once. The discovery check excludes downloads, query URLs and nofollow links.

| Measure | Merged build | With expanded lists |
| --- | ---: | ---: |
| Sitemap pages within two links of home | 997 | 997 |
| Comparisons linked from both records | 172 | 797 |
| Comparisons linked from one record | 318 | 0 |
| Comparisons linked from neither record | 307 | 0 |
| Direct links from participating records to comparisons | 662 | 1,594 |

The comparison directory already provided a path from home. Readers starting on a compound page can now reach every eligible comparison from Related compounds. The first six entries stay visible. Further comparisons appear alphabetically in a native disclosure with route prefetch disabled.

## Verification

Run `npm run build`, start the production server with `node_modules/.bin/next start -p 3951`, then run `python3 scripts/test_seo.py`. The sitemap test checks both incoming record links for every comparison along with canonicals, robots directives, metadata, fragments and homepage reachability.

No Search Console export was available. Google’s selected canonicals and indexing status remain unknown. After deployment, inspect the two live samples above and [adiponectin vs apolipoprotein A-I](https://proteinpeptide.com/compare/adiponectin-vs-apoa1), which previously lacked both direct record links. Check the last crawl date against deployment before interpreting a cached result.
