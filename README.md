# Protein Peptide

Evidence-tiered reference for peptides and the bioactive proteins recorded alongside them (human growth hormone, insulin, IGF-1, erythropoietin, growth factors, interferons, follistatin).

Live at [proteinpeptide.com](https://proteinpeptide.com).

## Provenance model

Every factual claim on a compound page carries a provenance tier and a named source, with the source date recorded separately. A 2019 clinical citation outranks a 2024 community report, and both stay on the page. Compounds with no cited claims render as stubs.

Tiers, strongest provenance first: `reference`, `clinical`, `preclinical`, `third_party`, `vendor_reported`, `community`, following [Evidence Tier Schema 0.1.1](https://americanpeptide.org/standards/evidence-tier/0.1.1).

The catalog currently tracks **71** entries across proteins, US-prescribed peptides, and research-use-only compounds (**40** monographs with cited claims and **31** stubs).

## Routes & endpoints

- `/` — Catalog index grouped by part and molecular class, with client-side search and sequence/tier filters
- `/compounds/[slug]` — Individual compound monographs and stubs (SSG)
- `/compare` — Side-by-side compound and sequence alignment comparison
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
