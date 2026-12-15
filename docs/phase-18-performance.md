# Phase 18 directory performance

Compared production builds from merge `b13ec38` and this change on localhost. The metabolic class page previously listed each of its 276 comparisons twice. It now offers a jump link above the filterable record table and one complete comparison list below it. The comparison selector keeps its examples. Class record links, source citations and the All tools navigation link now fetch their destinations on demand. An uncached click may take longer.

## Mobile lab results

| Route | Requests before → after | Encoded bytes before → after | Background route requests before → after | Median LCP in ms before → after |
| --- | ---: | ---: | ---: | ---: |
| /classes/metabolic | 44 → 17 | 445,106 → 232,363 | 29 → 3 | 312 → 240 |
| /sources | 56 → 15 | 621,383 → 329,141 | 40 → 0 | 288 → 380 |

For each build and route, open three fresh mobile Chromium contexts at 390 × 844 without throttling. Sample largest contentful paint and layout shifts three seconds after load. Scroll ten times by 800 pixels with 220 ms between steps, then wait 1.4 seconds. Sum encoded body sizes across the navigation and resource timing entries. Count requests containing `_rsc=` as background route requests. Request counts and bytes were identical across the three runs for each configuration.

The metabolic HTML fell from 446,004 to 175,350 uncompressed bytes. Both builds retained 24 distinct compound destinations and 276 distinct comparison destinations there, plus all 382 claim links on the sources page. The sources document itself grew from 96,621 to 96,794 encoded bytes. Its savings came from fewer background requests.

Initial layout shift was zero in every run. Sources LCP ranged from 276–660 ms before and 308–568 ms after. These small samples show lower transfer during browsing. They cannot establish a consistent improvement in paint timing, interaction latency or field Core Web Vitals.

## Checks

The production HTTP suite compares all class page comparison links with the sitemap and fails on missing or repeated destinations. Mobile Chromium checks covered the jump link, opening a comparison, filtering for semaglutide, opening its record and following a citation to its claim.
