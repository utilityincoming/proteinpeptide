# Protein Peptide

Evidence-tiered reference for peptides and the bioactive proteins recorded with them (human growth hormone, insulin, IGF-1, erythropoietin, growth factors, interferons, follistatin).

Every factual claim on a compound page carries a provenance tier and a named source. The source date is recorded separately. A 2019 clinical citation outranks a 2024 community report, and both stay on the page. A compound with no cited claims renders as a stub.

Tiers, strongest provenance first: `reference`, `clinical`, `preclinical`, `third_party`, `vendor_reported`, `community`. The names follow [Evidence Tier Schema 0.1.1](https://americanpeptide.org/standards/evidence-tier/0.1.1).

The first monograph is human growth hormone, populated only at reference and clinical. Those citations are labeled placeholders.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on port 3847. `npm run build` produces a Vercel-compatible Next.js build. `npm test` checks stub detection and tier grouping.

## Mark

The mark is a protein square joined to a two-residue peptide chain. The teal residue uses the reference color from the pages. Files: `public/brand/mark.svg`, `public/brand/mark-on-ink.svg`, and `public/brand/wordmark.svg`. The site icon is `src/app/icon.svg`. The hero drawing is a tripeptide, N–Cα–C three times, with the amide bond in nitrogen blue.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS 4. No database, auth, or analytics.
