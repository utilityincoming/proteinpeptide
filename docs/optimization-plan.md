# Optimization pass

## Phase 0 at 71263c4

Node 24.22.3, npm 11.19.1. npm ci succeeded with the writable /tmp/pp-cache after the default cache failed. Lint clean, 74 catalog and 5 voice tests passed. Production build generated 1,277 pages and checked 125 records and 7,750 possible pairs without issues. No browser script is configured. Next 16.5.1 reports rendering modes without bundle sizes.

| Cold route | gzip JS bytes | image bytes | LCP ms | CLS | interaction ms | DOM elements | axe violations |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 161818 | 0 | 1164 | 0 | 248 | 1011 | 0 |
| /compounds/semaglutide | 169154 | 0 | 828 | 0 | 152 | 861 | 0 |
| /classes | 151135 | 0 | 544 | 0 | 112 | 228 | 0 |

One local production Chromium sample each, fresh 390 × 844 contexts, DPR 2, 4× CPU slowdown, 80 ms latency, 4 Mbps down. Sum gzip sizes of fetched Next JS chunks and Resource Timing encoded img bytes before interaction. Inline SVG is part of HTML. Record DOM after load plus 1.6 seconds. Interaction is longest Event Timing interaction during palette open and Escape, a lab proxy only. Field INP unavailable. Axe WCAG 2.0/2.1 A and AA after closing. Timings vary. Playwright and axe run outside the repository.

## Architecture

- All page entry points are Server Components. Client route companions are clinical-research/Research, explore/Explorer, regulatory/Directory and molecular-reference/Inspector. Shared client islands handle navigation, analytics, search, filters, copy, selection and alignment. TrialChart and profile structure are server output.
- src/lib/catalog.ts assembles records. src/lib/compare-pairs.ts supplies static parameters and src/app/sitemap.ts. 997 URLs including 125 records, 15 classes, 46 topics and 797 comparisons. Dates already incorporate reviews and editorial updates. Only comparison card images are dynamic among the matched build paths. src/proxy.ts replaces middleware and normalizes reversed pairs. next.config.ts redirects history and sets security headers. No nonce or CSP implementation was found. No new script or style tags planned.
- src/app/layout.tsx emits the site graph and loads Latin variable Source Sans 3 and Source Serif 4 with swap. EditorialJsonLd, ToolJsonLd, CompoundJsonLd and page-specific graphs add page data. Existing images have dimensions. The desktop insulin figure is hidden on mobile. No chart library. The sequence alignment client belongs to comparisons.
- docs/phase-16-comparisons.md and phase-17-crawl.md document 797 dedicated answers and links from both parents. Preserve that work and avoid editorial demotions. The current homepage already caps previews at eight per catalog part. CompoundView already has sticky anchors. No full redesign needed.

## Ranked implementation plan

1. High impact, moderate effort. Reduce homepage nodes and speculative fetches in src/app/page.tsx and RecordIndex. Fix scoped totals, retain class paths and expansion. Split dormant palette work in CatalogPalette. Keep first input responsive.
2. High impact, moderate effort. Add explicit core and derived classification in compare-pairs, retain core sitemap parity, simplify derived routes and surface the existing pair question early. Verify unique titles, descriptions, headings and parent links. Add ItemList to existing graphs where visible lists support it.
3. Medium impact, moderate effort. Improve focus and motion in globals.css, mobile anchor navigation in CompoundView, TrialChart semantics and keyboard checks. Check widths 320, 768 and 1280.
4. Medium impact, moderate effort. Extract large sections and cover registry bounds, classes and sitemap in compound.test.ts. Run production HTTP tests and repeat lab measurements.

Build-time records change only on deploy. Avoid timed regeneration without a changing data source. Retain client-free diagrams and charts. Never redirect a swap to the reverse slug that proxy normalizes.

## Final measurements

Fresh production builds of 71263c4 and the optimized branch. The table uses medians across three cold contexts per route with the same mobile profile as Phase 0. Axe ran once per route and build. RSC requests count speculative Next route fetches before opening the palette. The local server does not provide hosted Vercel analytics. Image bytes cover fetched img resources only. The desktop hero image selected a 640px file at 1280px / DPR 1.

| Route | JS gzip bytes | Image bytes | RSC requests | LCP ms | CLS | Palette ms | DOM elements | axe violations |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| / | 161818 → 162432 | 0 → 0 | 3 → 0 | 960 → 720 | 0 → 0 | 240 → 152 | 1011 → 769 | 0 → 0 |
| /compounds/semaglutide | 169154 → 156064 | 0 → 0 | 5 → 0 | 756 → 768 | 0 → 0 | 192 → 144 | 861 → 882 | 0 → 0 |
| /classes | 151135 → 149437 | 0 → 0 | 15 → 0 | 524 → 536 | 0 → 0 | 120 → 152 | 228 → 228 | 0 → 0 |

Sitemap 997 → 997. Field INP unavailable on both builds. Palette ms is a lab interaction proxy, with a 304 ms outlier on /classes after the changes. Small timing differences are inconclusive. Homepage JS grew 614 bytes even with fewer nodes. Record navigation and accessible markup add elements. Turning off prefetch trades lower initial transfer for potentially slower first navigation.

## Shipped

- Home previews show four records per part with expansion and links to all classes. The class count now describes the current part and respects filters. Advanced filters and palette controls load when requested. The hero links to study comparisons. All three test routes stopped speculative route requests.
- The core registry requires a dedicated reviewed answer and two eligible same-class records. Core size 797, derived size 6,953. The latter retain noindex, follow, evidence and links to both records while omitting the visual comparison and sibling list. Static pages, related questions, metadata and sitemap share eligibility. The registry reuses one ordered array per module instance.
- Pair answers appear before secondary material. Swap table columns locally with a button. This preserves canonical paths and the original named residue baseline. Added visible-list ItemList markup on the homepage, comparison directory and pair articles without replacing medical entities or breadcrumbs.
- Sticky navigation includes sources and a mobile jump menu. Charts use description lists, diagrams expose their descriptions and reduced motion suppresses animation and transitions. Extracted typed catalog rows, record sections, sequence tracks and comparison attributes. Shared number formatting and typed filter parsing. All component files below 250 lines.
- Passed lint, typecheck, production build, 80 unit tests, 37 HTTP tests including sitemap-wide metadata, headings, graph, fragment and link checks, plus 999 voice checks. Source data, claims, dates, citations, evidence tiers and dependencies unchanged.
- External Chromium checks at 320, 768 and 1280 covered the palette, focus restoration, filtering and counts, record jumps, study details, swap and alignment controls. Checked top-level overflow on home, Semaglutide, class directory, metabolic class, glossary, clinical research, tools, compare directory, three pairs and a guide. Axe contrast checks found no violations in either theme on home, classes, glossary, Semaglutide, BPC-157 and Semaglutide vs Tirzepatide.

## Retained or deferred

- No URLs removed, newly noindexed or redirected. No editorial pair demotions. Revisit the tested 797 ceiling deliberately when new comparisons are reviewed. The original same-class rule alone would silently expose future unreviewed pairs.
- Static regeneration remains tied to reviewed releases. The audit window is not a data refresh schedule. Timed ISR would repeatedly render identical packaged data. The two typed key enumerations inside the frozen catalog remain untouched.
- Server charts and sequence diagrams ship no interactive renderer. Retained them in HTML with text alternatives. Alignment remains on comparison routes. Checked chunk contents on home, classes and glossary for alignment and chart markers. Existing local comparison selection stays available immediately in the header.
- No CSP mechanism was added. No new runtime packages or inline script/style elements. Kept variable fonts and existing evidence date helpers. No Dataset claim for pages that describe lists.
- Browser checks are representative. Full assistive technology coverage, exhaustive keyboard review of every page, production field INP and Google indexing require separate verification.
