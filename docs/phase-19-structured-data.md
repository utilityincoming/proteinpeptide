# Phase 19 structured data audit

The merged build at `aa681e3` had 997 sitemap URLs. The homepage, class directory, glossary, method and trust pages had only sitewide Organization and WebSite markup. The two FAQ pages had standalone JSON-LD that the HTTP test parser skipped. The new parser reads both standalone nodes and graphs.

## Local production build

| Page type | Pages |
| --- | ---: |
| MedicalWebPage for compounds and comparisons | 922 |
| CollectionPage for directories, topics and classes | 66 |
| WebPage for tools and editorial policies | 7 |
| FAQPage for basics and story | 2 |

Each sitemap URL has one matching page node. Descriptions match HTML metadata and modification dates match the sitemap. The 996 non-home pages have ordered breadcrumbs ending at their own URL. The HTTP suite checks destination paths and fragment IDs, as well as canonical URLs, indexability directives and unique titles and descriptions.

The class directory links to all 15 class collections. All 11 questions and answers on the two FAQ pages matched the rendered article text. No scientific review dates changed.

## Search Console follow-up

On December 15, 2026, the live [semaglutide record](https://proteinpeptide.com/compounds/semaglutide) used MolecularEntity and MedicalWebPage. The local sitemap audit found no Drug, Product, Offer or AggregateRating types. These checks cannot establish whether Google has recrawled a page or cleared an earlier enhancement issue.

After deployment, compare the indexed and live versions of the semaglutide URL in URL Inspection. Check the crawl date and rendered JSON-LD before requesting validation for an existing product issue. Search appearance and rich results remain at Google’s discretion.
