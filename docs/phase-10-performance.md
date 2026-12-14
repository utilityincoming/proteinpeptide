# Phase 10 mobile load measurements

Compared the production build of `6931f36` with the optimized build on localhost. Each route opened in a fresh Chromium context with mobile emulation at 390 × 844, without throttling or interaction. Samples cover the initial navigation and three seconds after load. Bytes sum the encoded body sizes from Navigation Timing and Resource Timing. Request counts include the document and all resource entries.

| Route | Requests before → after | Encoded bytes before → after | LCP in ms before → after |
| --- | ---: | ---: | ---: |
| Home | 32 → 15 | 292,126 → 245,079 | 364 → 280 |
| Insulin record | 33 → 22 | 306,262 → 277,688 | 296 → 272 |
| Comparison selector | 43 → 20 | 361,940 → 275,678 | 288 → 236 |
| Research tools | 28 → 17 | 263,345 → 234,733 | 184 → 236 |

These are single lab observations. LCP varied in both directions. The layout shift observer recorded zero on all eight initial loads. This sample cannot establish field Core Web Vitals or interaction latency. Measure real visits and selected comparisons separately.

## Tradeoffs and checks

- Disabling automatic prefetch for navigation, homepage shortcuts and guide lists reduces speculative requests. Following an uncached link may take longer.
- The comparison document alone fell from 75,461 to 37,003 encoded bytes. Names and the directory of comparison links remain in the initial HTML. Each newly selected record requires a static JSON request. Loaded records stay available while the comparison page remains mounted. A failed request can be retried independently.
- The production HTTP suite checks that the uncompressed selector stays under 450,000 bytes, allowing growth from 343,812 bytes. It checks every catalog slug for a matching response with a noindex header. Revisit the budget if the comparison directory grows substantially.
- Mobile Chromium checks covered the empty selector, independent retry, order, removal, browser history and a four-record URL after reload.
