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
