# Protein Peptide

Evidence-tiered reference for peptides and the bioactive proteins recorded alongside them (human growth hormone, insulin, IGF-1, erythropoietin, growth factors, interferons, follistatin).

Live at [proteinpeptide.com](https://proteinpeptide.com).

## Provenance model

Every factual claim on a compound page carries a provenance tier and a named source, with the source date recorded separately. A 2019 clinical citation outranks a 2024 community report, and both stay on the page. Compounds with no cited claims render as stubs. Each citation shows a derived date-status flag (`checked`, `unchecked`, `undated`, `placeholder`) so placeholder dates are never presented as source dates. Catalog search can filter by residue range and to records with verified (non-placeholder) citations.

Tiers, strongest provenance first: `reference`, `clinical`, `preclinical`, `third_party`, `vendor_reported`, `community`, following Evidence Tier Schema 0.1.1.

The catalog covers proteins, U.S. peptide product records and research-use-only peptides. The [evidence data audit](docs/evidence-audit.md) lists current counts for records, tiers, dates and molecular details. The [content gap report](docs/content-gap-report.md) lists missing tiers, stale lookups and editorial candidates. The [catalog audit](CATALOG-AUDIT.md) documents the original review scope.

### Editing records

The base entries in `src/lib/catalog.ts` and `src/lib/catalog-stubs.ts` retain their slugs and claim IDs. The additional studies, sequence sources and seven new records are in `src/lib/research.ts`. Use the exported `compounds` or `getCompound` to read the assembled records. A new sequence belongs on its REF claim. Use three-letter notation with explicit termini and D-residues. Check the token count and modified positions in `src/lib/compound.test.ts`. The display and comparisons use `molecularData`.

A compound page can open with a short summary from `src/lib/compound-summaries.ts`. Every factual sentence cites a claim ID on that record, and the build fails if the ID is missing. These pages show the chart, structure and evidence before the lesson. Update `edited` when the text changes.

Record the date at the precision the source supplies. Registry lookups are labeled separately. Set `checkedOn` only for a passage you checked. The fixed catalog audit date is the baseline review date. Set `lastReviewed` on individual entries for subsequent reviews. Keep the original publication, lookup and passage dates intact. A study with a `limitation` supplies the visible evidence summary. For a featured comparison, put its canonical slug pair and the two supporting claim IDs in `src/lib/featured-pairs.ts`.

The public build omits placeholder citations. Keep `NEXT_PUBLIC_SHOW_PLACEHOLDERS` unset in production.

## Routes & endpoints

- `/` — Catalog index grouped by part and molecular class, with client-side search and sequence/tier filters
- `/compounds/[slug]` — Individual compound monographs and stubs (SSG)
- `/history` — Permanent redirect to the canonical history at `/story`
- `/compare` — Side-by-side compound and sequence alignment comparison
- `/topics/[topic]` — Evidence guides assembled from canonical comparisons in `src/lib/guides.ts`. Each pair uses the same cited answer on the guide and comparison page.
- `/compare/[a]-vs-[b]` — Pair view with a side-by-side table (class, status, highest tier, residues, mass, endpoints, caveats), evidence downloads and a keyboard-navigable residue alignment (matches, substitutions, insertions, deletions, chain boundaries; ←/→, Home/End, N/Shift+N)
- `/compounds/[slug]/evidence.json`, `/compounds/[slug]/evidence.csv` — Cited claims with their permanent claim links. Served with `noindex`.
- `/null-results` — Trials with no significant difference or conflicting results, from `src/lib/null-results.ts`
- `/method`, `/trust`, `/glossary`, `/story`, `/complete-proteins` — Evidence methodology, disclosures, terminology, historical background, and the complete-proteins primer
- `/catalog-search` — Static JSON index consumed by catalog search
- `/llms.txt`, `/sitemap.xml`, `/robots.txt` — Machine-readable catalog index and crawler metadata

### Comparison indexing

A comparison is *reviewed* when both records share a molecular class, have verified claims and have an entry in `src/lib/featured-pairs.ts`. Every reviewed pair is built as a static page with its cited answer, and guides may link to any of them.

A reviewed pair is *indexable* only when `indexingRule` in `src/lib/compare-pairs.ts` gives a reason. The pair must meet one of these rules:

- Both compounds are in the same subgroup.
- Their class has four or fewer records.
- Both records cite the same PubMed study.
- The pair is on the allowlist.

`src/lib/comparison-index.ts` holds the subgroups, the allowlist and a list of pairs excluded despite meeting a rule. Each allowlist entry and exclusion states its reason. Only indexable pairs appear in the sitemap, `/compare`, class pages, related compounds, sibling links and quick jump. The rest return `noindex, follow` with their own canonical. Keep them out of `robots.txt`, since a blocked crawler never sees the directive. A unit test caps the indexable set at 150.

### Filtered URLs

Filter parameters produce near-duplicate pages. `src/lib/facets.ts` lists each one and `next.config.ts` answers it with `X-Robots-Tag: noindex, follow`. The canonical stays on the clean page. Leave these URLs out of `robots.txt`, since a blocked crawler never sees the header. Add any new filter parameter to that file. A unit test checks the catalog filters.

### Changelogs and method version

`src/lib/methodology.ts` holds the tier schema and catalog export versions. Record and guide changelogs are built from `checkedOn`, `lastReviewed` and `src/lib/content-dates.ts`. They never describe an edit without a recorded date.

## Run locally

Requires **Node.js 24.x** (`engines.node` in `package.json`).

```bash
npm ci
npm run dev
```

The dev server listens on `http://localhost:3847`.

### Checks

```bash
npm run verify     # Full suite including build and HTTP tests (Bash, curl, Python 3.10+, port 3951)
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm test           # Catalog, evidence audit and voice unit tests
npm run check:evidence   # Citations, tiers, status flags, dates and caveats
npm run report:evidence  # Rewrite the two evidence reports in docs/
npm run build      # Production Next.js build
npm start          # Serve the production build on port 3847
```

GitHub Actions runs CI on pull requests and pushes to `main`. Vercel preview builds independently run `npm run verify` after installing dependencies. This includes the integrity check through `prebuild`, the voice audit and the HTTP suite against a temporary local server with the production metadata origin. Previews then rebuild with the Vercel adapter for deployment. Production deployments retain a single `npm run build`.

If Actions fails with zero steps, inspect the job annotation before changing code. A billing or spending limit error requires the account owner to review GitHub billing. After resolving it, rerun the failed job. A successful preview does not change the GitHub check status.

To audit indexable comparison pages after a build, run `python3 scripts/audit_comparisons.py > comparison-review.csv`. It reads the sitemap. `npm run audit:comparisons` checks the answer text of every reviewed pair. See [the audit method](COMPARISON-AUDIT.md) for interpretation.

For the HTTP checks, serve the build with `node_modules/.bin/next start --hostname 127.0.0.1 --port 3951` and run `python3 scripts/test_seo.py` in another terminal. Deploy with the Next.js preset or a Node.js 24 server. The permanent redirects and dynamic comparison routes require Next.js routing support.

## Mark

The mark is a protein square joined to a two-residue peptide chain, using the reference teal from the pages. Assets live in `public/brand/mark.svg`, `public/brand/mark-on-ink.svg`, and `public/brand/wordmark.svg`, with `src/app/icon.svg` as the site icon. The hero drawing depicts a tripeptide (`N–Cα–C` three times) with the amide bond in nitrogen blue.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, and `@vercel/analytics`. Static/SSG deployment on Vercel with no database and no authentication.

### Research engagement

In Vercel Web Analytics custom events, use the same date range and production environment for both counts. Divide the number of `primary_source_click` events filtered to `organic=true` and `first_in_session=true` by the number of `organic_landing` events and multiply by 100. This measures the percentage of measured organic landing sessions that opened a source. Drop the first-click filter to measure total clicks per 100 sessions. Segment both counts by `landing_page_type`. Click properties also identify the current page type, filed compound or pair when available, and source hostname. `comparison_open` counts visits to rendered pair pages, including direct arrivals.

A session is tab-scoped, with a 30-minute gap between measured interactions starting a new session. Organic attribution uses recognized search referrers or an explicit organic campaign medium on entry, excluding common paid-click identifiers. Hidden referrers and blocked analytics can reduce coverage. Citation clicks include filed registry, label and study references and marked original editorial sources. The custom event properties omit search terms, full outbound URLs, and visitor identifiers. Custom events require a Vercel Web Analytics plan that supports them.
