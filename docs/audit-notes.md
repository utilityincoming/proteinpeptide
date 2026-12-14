# proteinpeptide.com · Phase 0 audit

Source is utilityincoming/proteinpeptide on main at fbab45c6523f8e3407cd211a9083f9fb8f046612. All line numbers refer to this revision. Live checks sample production independently of the checkout.

## Route and data map

- The App Router has no parenthesized route groups. The root is src/app/layout.tsx:58–91. Dynamic pages live under classes/[classSlug], compare/[slugs], compounds/[slug] and topics/[topic]. Comparison pairs use a page, not a GET handler. src/proxy.ts:3–13 handles the redirect. There is no separate middleware.ts.
- src/lib/catalog.ts:22–348 assembles inline entries, src/lib/catalog-stubs.ts:628 onward and src/lib/research.ts:469–609. reviewEntry attaches claims and the existing review date. Production filters placeholders at catalog.ts:342–348. Lookup and grouping live at catalog.ts:350–368,396–411.
- src/app/sitemap.ts:9–21 generates the sitemap. scripts/ contains audit_comparisons.py, check-citations.ts and test_seo.py. The CI gate in .github/workflows/ci.yml:17–29 includes Python HTTP checks. No Playwright configuration or browser specs are checked in. The npm test command runs src/lib/compound.test.ts.

## Phase 1 · Documents and navigation

Live GET response bodies measured by curl without requesting compression were 233,115 bytes for / and 111,044 bytes for /compounds/insulin. These are production observations. Capture paired local production builds under identical conditions before and after each change.

1. **Open — comparison selection.** src/app/layout.tsx:56,70 serializes all 78 slugs. src/components/ComparisonState.tsx:25–49 validates URL and stored selections against them. Keep the existing four-item limit and history behavior. src/app/quick-jump/route.ts:13–28 already provides compound hrefs but carries extra search text.
2. **Open — homepage records.** src/app/page.tsx:15–28,69 sends every row to src/components/RecordIndex.tsx:51–59,129–196. Limit the server payload to 6–8 per part. Each part spans five classes, so preserve the individual class links at RecordIndex.tsx:176–187 and add a view-all anchor for the part. src/lib/class-hubs.ts:33–43 owns class paths. Full search already loads on interaction or active filters via src/components/useCatalogSearch.ts:11–13,19–40 and src/app/catalog-search/route.ts:7–20. Matching currently intersects with supplied rows at RecordIndex.tsx:30–42,58–59. Load complete display rows for results and expanded sections so omitted records remain reachable.
3. **Drop — sticky height.** src/app/layout.tsx:77–88 encloses the header. src/components/SiteNav.tsx:20–28 observes its size and writes offsetHeight onto the root element. Consumers include src/app/globals.css:116 and src/components/CompoundView.tsx:346. In Chromium after fonts loaded, the actual height and CSS variable agreed on both sampled pages through resizes. At widths 1440, 768, 390 and 1440 px they were 65, 89, 134 and 65 px respectively. Navigation wraps at narrow widths. No 2056 px value reproduced.
4. **Drop — canonical comparison.** src/proxy.ts:3–13 already returns 308. src/app/compare/[slugs]/page.tsx:38–45,72–115 parses and renders the pair with canonical metadata. Live /compare/liraglutide-vs-insulin returned 308 to /compare/insulin-vs-liraglutide, which returned 200 with a matching absolute canonical. See scripts/test_seo.py:120–140.
5. **Open — cited filter.** src/components/RecordIndex.tsx:32,52–79,105–116 uses hideStubs and overwrites the cited query parameter after serializing filters. src/components/CatalogFilters.tsx:47–50 uses filters.cited. src/lib/catalog-search.ts:19,38 tests verified status. Keep one control under search with one state and URL key. Preview placeholders can have tiers without verified citations, so preserve that distinction.

## Phase 2 · Metadata

1. **Open — home title.** src/app/page.tsx:11–13 inherits src/app/layout.tsx:41–46. Set a home-only absolute title under 60 characters. Preserve src/app/compounds/[slug]/page.tsx:36–45 and src/app/compare/[slugs]/page.tsx:93–98.
2. **Open — search.** src/app/layout.tsx:66–69 emits src/lib/structured-data.ts:32–49. Add SearchAction to WebSite using /?q={search_term_string}, matching src/components/RecordIndex.tsx:61–79,95–102.
3. **Open — editorial attribution.** src/components/CompoundView.tsx:319 renders src/components/CompoundJsonLd.tsx:4–9 from src/lib/structured-data.ts:100–115. Publisher exists. No named author or reviewer found in the site’s editorial material. Use a typed TODO in a new src/lib/editorial.ts and omit unknown people from output.
4. **Open — record modification date.** src/lib/structured-data.ts:109 already emits lastReviewed. Reuse the same record value for dateModified. src/lib/compound.ts:77–86,108–109 and src/lib/evidence-copy.ts:10–12 distinguish publication, lookup, passage check and review dates.
5. **Partial — comparison article.** src/app/compare/[slugs]/page.tsx:194 invokes src/lib/structured-data.ts:148–165. Both about references and the latest review date already exist on MedicalWebPage. Add Article with those references and dateModified. Preserve the page node expected by scripts/test_seo.py:146–149.
6. **Partial — sitemap.** Local production-mode generation and live XML both contained 535 URLs. All 78 compound entries already have lastmod at src/app/sitemap.ts:16–18. Add a build constant for 27 page entries at lines 10–15 and the latest record review date for 430 pairs at line 19 using src/lib/compare-pairs.ts:8–22. Drop segmentation at this size.
7. **Open — crawler copy.** Live /llms.txt matches src/app/llms.txt/route.ts:17,19. The /story path is correct. Align its label and description with History in src/components/SiteNav.tsx:12 and the insulin history at src/app/story/page.tsx:7–11,61–63. Remove the unsupported funding promise. Live /trust and src/app/trust/page.tsx:15–55 describe editorial standards without a funding disclosure.

## Phase 3 · Deferred until both gates pass

1. **Open — versioned export.** src/app/catalog-search/route.ts:9–20 and src/app/quick-jump/route.ts:13–28 are search projections. Neither exports the dataset. Use the public records from src/lib/catalog.ts:340–348, claim tiers and original fields from src/lib/compound.ts:12–19,68–110 and molecular data from src/lib/molecular-data.ts:75 onward. Add a separate versioned JSON response and link from src/app/method/page.tsx:12–23. Preserve missing fields and original date precision.
2. **Proposal only.** src/lib/guides.ts:14–97 defines nine hubs and resolves pairs. src/app/topics/[topic]/page.tsx:8–40,57–68 generates their pages and comparison links. Evaluate six additional groups against src/lib/compare-pairs.ts:4–22 and existing coverage. Pair counts alone do not establish search demand.
