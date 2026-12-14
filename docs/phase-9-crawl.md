# Phase 9 crawl audit

The merged build at `974f67f` and the live sitemap both listed 997 URLs, including 797 comparisons. The live robots file allowed crawling and pointed to the canonical sitemap. The live tools hub returned HTTP 200. The page-level checks below used a local production build.

## Findings

| Measure | Merged build | After changes |
| --- | ---: | ---: |
| Homepage | 1 | 1 |
| Pages one link from home | 50 | 50 |
| Pages two links from home | 946 | 946 |
| Unreachable sitemap pages | 0 | 0 |
| Distinct internal page-to-page links | 17,930 | 17,939 |
| Broken internal fragment targets | 0 | 0 |
| Repeated ID names | 2 | 0 |

The link count treats each ordered pair of distinct pages as one link. The crawl uses HTML anchors before JavaScript runs and excludes downloads and query URLs from discovery.

Four interactive tools initially had no compound links in their HTML. Added contextual examples that reach eight compound records directly, including four links to cited claims, and one comparison. The glossary now defines each SVG marker only in the diagram that uses it.

## Repeat the checks

Run `npm run build`, serve the build with `npx next start --hostname 127.0.0.1 --port 3951` and run `python3 scripts/test_seo.py`. CI runs the same suite. The sitemap test checks redirects, canonical URLs, indexing directives, unique IDs, internal destinations and fragments, tool links and the two-link discovery depth. A query link must resolve to a known base path but cannot establish discovery on its own.

These checks establish technical eligibility. Actual Google indexing requires Search Console data. Review Page indexing and inspect representative compound, tool and comparison URLs when data is available. Check Google's selected canonical before changing the comparison inclusion rules.
