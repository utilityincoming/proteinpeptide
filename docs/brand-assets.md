# Protein Peptide asset manifest

The [brand guide](/src/app/brand/page.tsx) at `/brand` offers SVG downloads, live examples and six PNG downloads. All paths below are relative to the site origin.

## Identity

| File | Use |
| --- | --- |
| /brand/mark-16.svg | One tick, below 20px, including browser tabs |
| /brand/mark-24.svg | Three ticks, 20–31px, including the 28px header and footer |
| /brand/mark-32.svg | Three ticks, 32px and up |
| /brand/mark-mono.svg | 32 geometry, currentColor throughout |
| /brand/mark-on-ink.svg | Reversed colors for ink backgrounds |
| /brand/mark.svg and /brand/wordmark.svg | Default mark and horizontal lockup |
| /brand/tile-{16,32,48,72,180,192,512}.svg | Tile artwork including rounded 32 and 48 and circular 72 |
| /brand/tile-maskable-512.svg | Mark box centered inside the inner 60% |
| /favicon.ico | Opaque 16, 32 and 48px frames |
| /icon.svg | 32px tile |
| /apple-icon.png | 180px tile with a centered 70% mark box |
| /icon-192.png and /icon-512.png | Manifest icons for any use |
| /icon-maskable-512.png | Maskable icon |
| /manifest.webmanifest | Paper background #f5f8fc, theme #101d32 |

Run `npx tsx scripts/brand.tsx` to regenerate from the mark paths. Run `npx tsx --test scripts/brand.test.tsx` to check optical boundaries, SVG output and favicon pixels. The class directory uses paired stubs at 16px. The homepage and 40px class headings use the full glyphs from `ClassIcon.tsx`.

## Sharing

| Surface | PNG route | Dimensions |
| --- | --- | --- |
| Home | /opengraph-image | 1200 × 630 |
| Compound | /compounds/semaglutide/opengraph-image | 1200 × 630 |
| Comparison | /compare/semaglutide-vs-tirzepatide/opengraph-image | 1200 × 630 |
| Guide | /topics/ferritin-subunits/opengraph-image | 1200 × 630 |
| Vertical | /brand/vertical.png | 1080 × 1350 |
| Email | /brand/email.png | 600 × 120 |

Replace the example slugs with the record, canonical pair or topic slug. Class pages, the glossary and research history also use the guide layout. The record data line uses catalog residue count and market status. The ticks represent the highest cited tier.

The renderer measures local font outlines before drawing them into SVG. Sharp produces the PNGs. To rebuild the static Source Sans 3 weight from the bundled variable font, install FontTools with Brotli support and run the following command.

```sh
fonttools varLib.instancer src/app/fonts/source-sans-3-latin.woff2 wght=600 -o src/app/fonts/source-sans-3-card.woff2
```

Run `npm run check:cards` to verify dimensions and outer margins for every record, guide and class, the two long-name examples, paired names and the remaining formats.
