# Protein Peptide

Evidence-tiered reference for peptides and the bioactive proteins recorded alongside them (human growth hormone, insulin, IGF-1, erythropoietin, growth factors, interferons, follistatin).

Live at [proteinpeptide.com](https://proteinpeptide.com).

## Provenance model

Every factual claim on a compound page carries a provenance tier and a named source, with the source date recorded separately. A 2019 clinical citation outranks a 2024 community report, and both stay on the page. Compounds with no cited claims render as stubs. Each citation shows a derived date-status flag (`checked`, `unchecked`, `undated`, `placeholder`) so placeholder dates are never presented as source dates. Catalog search can filter by residue range and to records with verified (non-placeholder) citations.

Tiers, strongest provenance first: `reference`, `clinical`, `preclinical`, `third_party`, `vendor_reported`, `community`, following [Evidence Tier Schema 0.1.1](https://americanpeptide.org/standards/evidence-tier/0.1.1).

The catalog currently tracks **71** entries across proteins, US-prescribed peptides, and research-use-only compounds (all **71** currently carry at least one verified citation; one includes a placeholder citation alongside verified ones).

## Routes & endpoints

- `/` — Catalog index grouped by part and molecular class, with client-side search and sequence/tier filters
- `/compounds/[slug]` — Individual compound monographs and stubs (SSG)
- `/compare` — Side-by-side compound and sequence alignment comparison
- `/compare/[a]-vs-[b]` — Pair view with residue delta, highest tiers, tier/source divergence, and a keyboard-navigable residue alignment (matches, substitutions, insertions, deletions, chain boundaries; ←/→, Home/End, N/Shift+N)
- `/method`, `/trust`, `/glossary`, `/story` — Evidence methodology, disclosures, terminology, and historical background
- `/catalog-search` — Static JSON index consumed by catalog search
- `/llms.txt`, `/sitemap.xml`, `/robots.txt` — Machine-readable catalog index and crawler metadata

## Run locally

Requires **Node.js 24.x** (`engines.node` in `package.json`).

```bash
npm ci
npm run dev
```

The dev server listens on `http://localhost:3847`.

### Checks

```bash
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm test           # tsx --test src/lib/compound.test.ts
npm run build      # Production Next.js static/SSG build
```

GitHub Actions CI (`.github/workflows/ci.yml`) runs all four checks on pushes to `main` and pull requests.

## Mark

The mark is a protein square joined to a two-residue peptide chain, using the reference teal from the pages. Assets live in `public/brand/mark.svg`, `public/brand/mark-on-ink.svg`, and `public/brand/wordmark.svg`, with `src/app/icon.svg` as the site icon. The hero drawing depicts a tripeptide (`N–Cα–C` three times) with the amide bond in nitrogen blue.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, and `@vercel/analytics`. Static/SSG deployment on Vercel with no database and no authentication.

### Research engagement

In Vercel Web Analytics custom events, use the same date range and production environment for both counts. Divide the number of `primary_source_click` events filtered to `organic=true` and `first_in_session=true` by the number of `organic_landing` events and multiply by 100. This measures the percentage of measured organic landing sessions that opened a source. Drop the first-click filter to measure total clicks per 100 sessions. Segment both counts by `landing_page_type`. Click properties also identify the current page type, filed compound or pair when available, and source hostname. `comparison_open` counts visits to rendered pair pages, including direct arrivals.

A session is tab-scoped, with a 30-minute gap between measured interactions starting a new session. Organic attribution uses recognized search referrers or an explicit organic campaign medium on entry, excluding common paid-click identifiers. Hidden referrers and blocked analytics can reduce coverage. Citation clicks include filed registry, label and study references and marked original editorial sources. The custom event properties omit search terms, full outbound URLs, and visitor identifiers. Custom events require a Vercel Web Analytics plan that supports them.
