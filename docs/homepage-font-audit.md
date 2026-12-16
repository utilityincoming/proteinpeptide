# Homepage font audit after PR #202

Chromium requested the 60,048-byte extended Source Sans 3 file on the homepage despite preload being disabled. The page contains characters outside the basic Latin files, including a Greek letter and an arrow, but neither is supplied by the extended subsets. Adding Unicode ranges to the two extended faces lets the browser skip irrelevant font requests. The font binaries and preloads are unchanged.

## Production build comparison

Each row reports initial encoded body bytes from navigation and resource timing. Both schemes gave the same byte counts. Each run fetched one hero image and neither search index before interaction.

| Width | Baseline ae731b0 | With Unicode ranges | Reduction |
| --- | ---: | ---: | ---: |
| 375 | 340,991 | 281,028 | 17.6% |
| 768 | 347,601 | 287,638 | 17.3% |
| 1280 and 1440 | 327,045 | 267,082 | 18.3% |

Font requests fell from three to two and encoded font bytes from 108,964 to 48,916. Both extended faces loaded when tested with Łódź. Comparing the font character maps with the ranges confirmed coverage of all 550 additional sans and 263 additional serif code points. Light-mode viewport screenshots matched byte for byte at 375 and 1280 pixels at 1×.

## Measurement limits

One cold Chromium context per width and scheme per build, 850px tall, 2× below 1024px and 1× otherwise. Local production server, no CPU or network throttling. Through network idle, observed layout shift was zero. Median largest contentful paint across the eight samples rose from 304 to 354 ms. The ranges overlapped (244–368 and 220–420 ms). These samples establish transfer savings but cannot establish a paint improvement or predict field Core Web Vitals.

Run `node scripts/audit-home.mjs` with the optional Playwright setup from `scripts/check-palette.mjs`. Set `BASE_URL` to the production build's homepage URL if using a different port. The two-font assertion checks the optimized build. The script also reports the longest qualifying Event Timing duration during a scripted search, with null for no reported event. This single interaction sample cannot measure field INP.
