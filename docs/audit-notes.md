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

## Follow-on audit · content and integrity

Source lines below refer to topics/six-guides at ccb1e54. Production branch origin/main at c3a8643 contains PR #72 and nine guides. The two additional local commits add six other guides and tests. No local or remote Git tags exist. Use fbab45c (first audit baseline) for the commit inventory, c3a8643^1 (6309238) for the merged optimization diff and c3a8643 for the two local commits. The history report separates those diffs. The optimization diff does not change the comparison page, header measurement or shortcut component. Avoid attributing those behaviors to that merge.

### Phase 1 · repairs

1. src/app/compare/[slugs]/page.tsx:76–100 sets title, description and canonical without social overrides. src/app/layout.tsx:41–52 supplies website defaults. Share the actual lede at compare/[slugs]/page.tsx:130–134,198 with metadata. Match src/app/compounds/[slug]/page.tsx:39–47 for article metadata and check the rendered Twitter title. See scripts/test_seo.py:138–165.
2. src/app/compare/[slugs]/page.tsx:193–220 puts H1, lede, guides, summary and visual before the breadcrumb. The brief gives conflicting placements. Prefer its explicit final order of breadcrumb, H1, lede, guides, body, consistent with src/components/CompoundView.tsx:319–326. Guides already follow the lede.
3. src/app/page.tsx:15–36 retains part totals but slices class rows. src/components/RecordIndex.tsx:19–34,146–168,173–188 uses the displayed length for the class badge. Carry totals independently of preview and filter counts. src/lib/catalog.ts:356–368,396–411 distinguishes global classes from part subsets. src/components/ClassTable.tsx:34–36 already separates matches and total.
4. src/app/sitemap.ts:9–22 assigns a build timestamp to static pages. src/lib/content-dates.ts is absent. Require traceable copy dates by path, including guides and classes. Preserve record and comparison review dates. No fallback to the current clock.
5. src/proxy.ts:3–13 already returns 308. The previous local sweep covered all 430 reversed indexable pairs. src/app/layout.tsx:74–85 and src/components/SiteNav.tsx:20–28 measure the rendered header with ResizeObserver. Consumers are src/app/globals.css:116 and src/components/CompoundView.tsx:346. Prior resize checks matched actual heights. Reproduce before changing. src/components/CatalogPalette.tsx:53 already space-separates shortcuts. src/components/ComparisonState.tsx:83–94 lacks route-based styling and aria-current, unlike src/components/SiteNav.tsx:33–51. Cover /compare and /compare/* independently of saved selection.

### Phase 2 · integrity

1. scripts/check-integrity.mjs is absent. Check public data from src/lib/catalog.ts:340–348 against these consumers.
   - Identity links come from src/components/CompoundView.tsx:211–213,293–300 and src/lib/structured-data.ts:69–76. The REF-only filters differ in URL criteria.
   - The residue field is molecularData().count in src/lib/molecular-data.ts:75–112 and src/components/CompoundView.tsx:250–253. src/app/catalog.json/route.ts:7–20 exports claims and sequences without a dedicated residueCount or identitySources field.
   - Compare src/lib/structured-data.ts:159–175 and src/app/sitemap.ts:20–22 independently against both record reviews. Both use src/lib/compare-pairs.ts:25–27.
   - Check registry provenance against src/lib/compound.ts:12–21,68–93 and src/lib/structured-data.ts:69–76. Distinguish a registry entry from a paper mentioning an identifier.
   - Compare rendered cited tiers at src/components/CompoundView.tsx:41–56 against src/lib/compound.ts:263–286. Ignore placeholders and empty tier headings.
2. IGF-1 DES is blocked for a numeric count. src/lib/catalog-stubs.ts:459–469 (PMID 3390164) reports missing Gly-Pro-Glu. src/lib/research.ts:369–373 (PMID 2005410) reports rat tracer clearance. Neither gives a total or full sequence. Do not subtract three from another record. Both claims are PRE. src/lib/compound.test.ts:207–211 explicitly protects this. The 1988 paper supports a PRE identity observation. A REF-only identity field requires separate evidence. Keep tier unchanged. Resolved December 25, 2026. The GSRS entry AG0WVP88OA lists the full 67-residue human chain.
3. package.json:8–15 and .github/workflows/ci.yml:17–29 own build, scripts and CI. Neither new check exists. The previous browser suite runs outside the repository. A rendered voice check needs built output or a separate rendering step. Avoid recursive build calls.
4. src/app/compare/[slugs]/page.tsx:57–70,176–179,252–264 searches for generic phrases and always includes the row. Require a cited named target and a claim link. Hide a doubly empty row.
5. src/app/page.tsx:65 counts definitions. src/lib/compound.ts:12–21,285–286 separates definitions from usage. The production-mode export contains only REF, CLIN and PRE claims.

### Phase 3 · coverage

1. src/components/CompoundView.tsx:315,376–387 selects the first claim with a limitation. See src/lib/compound.ts:68–86,274–286 and src/lib/research.ts:7–30. Ten of 78 built records lack the block. They are octreotide, insulin, epo, filgrastim, insulin-lispro, darbepoetin, pegfilgrastim, liraglutide, dulaglutide and leuprolide. This list follows catalog order. No traffic ranking was established. Check each strongest claim, limitation and tier separately.
2. src/lib/guides.ts:14–85 contains nine merged guides, including growth-hormone-secretagogues at 72–77. Lines 87–134 contain six local guides on different questions. Lines 137–147 require indexable pairs and featured summaries. src/app/topics/[topic]/page.tsx:8–40,57–74 renders description before question. Preserve existing URLs. Distinguish the GHRH/GHRP split, insulin time-action and fragment versus analog from existing coverage. Verify support for jurisdiction, registry and half-life topics before drafting. Do not assume missing measurements or jurisdictional rules.
3. src/app/llms.txt/route.ts:14–26 has no Topics section. Generate links from guides, as src/app/sitemap.ts:12–13 does. Six additional distinct guides produce 21 locally versus 15 from main alone. Avoid duplicate slugs.
4. src/components/GuideLinks.tsx:4–11 matches exact pairs and src/app/compare/[slugs]/page.tsx:199 renders them. Only 46 of 430 local indexable pages have guide navigation. Use src/lib/compare-pairs.ts:4–23 for same-class candidates and scripts/test_seo.py:48–79 for backlinks. The two-record interferon class has one pair and zero same-class siblings. Do not manufacture links. Distinguish the 430 indexable pairs from arbitrary cross-class comparisons.

### Phase 4 · voice

1. scripts/check-voice.mjs is absent. Register at package.json:8–15 and .github/workflows/ci.yml:17–29. No tracked MDX files. Include rendered text from TSX and imported data, including src/lib/guides.ts:14–134, src/components/CompoundView.tsx:376–387 and src/app/compare/[slugs]/page.tsx:130–135,193–220. Skip markup, scripts and code punctuation.
2. Preserve source locations through rendering. Report each banned phrase, exclamation and body sentence over 40 words with file and line. Distinguish verbatim source titles at src/lib/compound.ts:75–78 and src/components/CompoundView.tsx:382–384. Stop for quoted hits before edits. No voice or integrity gate was implemented or run during orientation.
