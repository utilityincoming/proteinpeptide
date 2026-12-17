# Evidence bracket

## Pairing decision

Use A in the header and footer. Source Serif 4 at 22px with the 28px mark and 11.2px gap leaves more space before the P than between adjacent stems in Protein. The verticals read separately at 1×. B at 20px and 15.4px spacing increased that separation further. C used Source Sans 3 at 17px, weight 600 and −0.01em tracking. Neither fallback was needed.

The 16px mark keeps a single 2.8px tick and a 2.2px stem. The 1× light and dark tab mocks use ink and reversed artwork respectively, alongside the opaque favicon on both backgrounds. The stem retained a solid pixel and the tick retained its center color. The 32px mark also rendered cleanly at 4×.

## Asset manifest

Run `npx tsx scripts/brand.tsx` from the repository root to regenerate the assets. The source geometry lives in `src/components/Mark.tsx`. No raster inputs are used.

| Path | Use |
| --- | --- |
| src/app/brand/mark-{16,24,32}.svg | Standalone optical sizes. Switch at 20 and 32px. |
| src/app/brand/mark-mono.svg | 32 geometry in currentColor |
| public/brand/mark*.svg and wordmark.svg | Public copies, default, reversed and horizontal lockup |
| public/brand/tile-{16,32,48,72,180,192,512}.svg | Ink tiles. Corner radii at 32, 48 and 72 are 7, 10.5 and 36px. |
| public/brand/tile-maskable-512.svg | Full bleed with a centered 60% mark box |
| src/app/favicon.ico | Opaque 16, 32 and 48px frames |
| src/app/icon.svg | 32px tile |
| src/app/apple-icon.png | 180px, centered 70% mark box |
| public/icon-{192,512}.png | General purpose icons |
| public/icon-maskable-512.png | Maskable icon |
| public/brand/app-icon* and apple-icon.png | Existing public URLs |
| src/app/manifest.ts | Web manifest with paper background and ink theme |

Keep the full lockup at a fixed ratio, with half a mark of clear space and a gap of 0.4 times the mark height. Minimum digital mark size is 18px for the lockup and 6mm in print. The 12px catalog motif and 16px favicon are separate uses.

## Acceptance

- Run `npx tsx --test scripts/brand.test.tsx` for optical boundaries, standalone output, opaque frames and the 16px pixel check.
- Chromium measured 28px marks, 11.1875px rendered gaps and 14px clear space on every side in both lockups at 375, 768, 1280 and 1440px.
- Axe reported zero violations for the header, footer, catalog tier figure and first Semaglutide evidence list.
- Citation brackets changed from #d4dfea to #176354 on row hover. Tier counts were 3, 3, 2, 2, 1, 1. All three catalog headings, comparison headers, disclaimer, empty search and 404 were captured.
- The combined proof pairs the Semaglutide evidence page with excerpts from the other routes. Those views remain separate in the site.
