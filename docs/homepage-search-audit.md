# Homepage suggestion loading after PR #203

The homepage previously imported the suggestion engine and list renderer on initial load and ran the ranking function with an empty list. The header already requested those modules on demand. Both inputs now use the same loader. Focus or an example chip starts code and index requests in parallel. Changing the highlighted option no longer reruns homepage ranking.

## Local production comparison

Five fresh Chromium contexts per build at 375 × 850, 2× pixel density, 2× CPU slowdown and no network throttling. Sample resource timings at network idle, then fill the homepage input with Wegovy. Measure focus to the first suggestion entering the DOM with a mutation observer. Sum encoded and decoded body sizes for script URLs ending in .js, excluding the HTML and search index.

| Metric | fb01f42 | Deferred suggestions |
| --- | ---: | ---: |
| Initial encoded JS bytes | 163,403 | 161,912 |
| Initial decoded JS bytes | 531,810 | 527,313 |
| Encoded JS bytes through first result | 163,403 | 164,332 |
| Median focus to result | 75 ms | 67 ms |
| Median largest contentful paint | 364 ms | 344 ms |
| Largest contentful paint range | 340–404 ms | 316–604 ms |

Visitors who skip search save 1,491 encoded bytes. First search adds a script request and brings the total 929 bytes above baseline. Network latency may affect that request. The samples overlap and do not establish a field timing improvement.

Run scripts/check-home-search.mjs using the optional Playwright setup in scripts/check-palette.mjs. It delays each request independently and checks the native catalog form when the suggestion script fails. Use scripts/audit-home.mjs to check the idle homepage and a scripted search across widths and color schemes.
