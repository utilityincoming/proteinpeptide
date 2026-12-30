import { MolecularDiscovery } from "@/components/MolecularDiscovery";
import { ClassIcon } from "@/components/ClassIcon";
import { guides } from "@/lib/guides";
import { guideCharts } from "@/lib/guide-charts";
import { clinicalClaims } from "@/lib/clinical-research";
import { itemList } from "@/lib/item-list";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { EvidenceDateFigure, TierScale } from "@/components/HomeFigures";
import { ProteinPeptideGuide } from "@/components/ProteinPeptideGuide";
import { HomeSearch } from "@/components/HomeSearch";
import { RecordIndex } from "@/components/RecordIndex";
import { classPath } from "@/lib/class-hubs";
import { catalogByPart, compounds } from "@/lib/catalog";
import { CLASS_META, EVIDENCE_TIERS, TIER_META, tiersPresent } from "@/lib/compound";

function heroSources(format: string) {
  return [418, 420, 640, 840, 1260].map(width => {
    const suffix = width === 840 && format === "png" ? "" : "-" + width;
    return `/figures/insulin-3i40${suffix}.${format} ${width}w`;
  }).join(", ");
}

export const metadata = pageMetadata(
  "Protein and peptide catalog — sequences and evidence tiers",
  "Protein and peptide identities, evidence tiers, and source dates. Research-use-only entries are listed separately.",
  "/",
);

const featuredClasses = ["metabolic", "growth_factors", "endocrine", "globins"] as const;

const chartCount = new Set(clinicalClaims(compounds).flatMap(row => row.chart ? [row.chart.path] : [])).size;
const featuredStudy = guideCharts.find(({ guide, chart }) =>
  guide.slug === "glp-1-agonists" && chart.trial === "STEP 1"
);

const researchLinks = [
  ["Clinical charts", "Browse study results", "/clinical-research?chart=1", "M1 4H20M1 12H13M1 20H24", chartCount],
  ["Compare studies", "See trials side by side", "/compare#clinical-comparisons", "M2 2H10V22H2ZM15 2H23V22H15Z"],
  ["Evidence guides", "Browse by topic", "/topics", "M13 6Q8 2 2 4V21Q8 19 13 23Q18 19 24 21V4Q18 2 13 6V23", guides.length],
  ["Research tools", "Search and explore data", "/tools", "M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L24 24"],
] as const;

const evidenceLinks = [
  ...(featuredStudy ? [[
    "Chart",
    `${featuredStudy.chart.trial} · ${featuredStudy.chart.title}`,
    `/compounds/${featuredStudy.record.slug}#clinical-chart`,
  ] as const] : []),
  ["Comparison", "Semaglutide vs Tirzepatide", "/compare/semaglutide-vs-tirzepatide"],
  ["Guide", "GLP-1 agonists and related peptides in trials", "/topics/glp-1-agonists"],
  ["Comparison", "How does HGH differ from fragment 176–191?", "/compare/hgh-vs-hgh-fragment-176-191"],
  ["Guide", "Human insulin and insulin analog sequences", "/topics/insulin-analogs"],
  ["Basics", "What makes a peptide different from a protein?", "/basics"],
  ["Nutrition", "Complete proteins, macro math, and peptides", "/complete-proteins"],
] as const;

const previewSize = 4;
const catalogParts = catalogByPart().map(({ meta, classes }) => {
  let remaining = previewSize;
  return {
    meta,
    total: classes.reduce((sum, section) => sum + section.compounds.length, 0),
    classes: classes.map((section) => {
      const preview = section.compounds.slice(0, remaining);
      remaining -= preview.length;
      return {
        meta: section.meta,
        href: classPath(section.meta.id),
        total: section.compounds.length,
        compounds: preview.map((compound) => ({
          slug: compound.slug,
          name: compound.name,
          kind: compound.kind,
          market: compound.market,
          tiers: tiersPresent(compound),
        })),
      };
    }),
  };
});

export default function HomePage() {
  return (
    <div>
      <EditorialJsonLd metadata={metadata} type="CollectionPage" list={itemList("Browse by class",
        featuredClasses.map((id) => ({ title: CLASS_META[id].label, path: classPath(id) })))} />
      <section className="home-hero border-b border-rule">
        <div className="mx-auto grid max-w-5xl items-center gap-6 px-5 pt-8 pb-5 sm:px-8 sm:pt-12 sm:pb-9 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          <div className="flex min-w-0 flex-col">
            <HomeSearch count={compounds.length} />
            <p className="flex items-center gap-2 text-[0.75rem] font-semibold tracking-[0.08em] text-reference uppercase min-[360px]:text-xs min-[360px]:tracking-[0.12em] sm:text-sm">
              <span className="size-2 rounded-full bg-reference" aria-hidden="true" />
              An illustrated reference
            </p>
            <h1 className="mt-3 font-serif text-[clamp(1.75rem,8.7vw,3.25rem)] leading-[1.08] tracking-tight text-ink">
              Protein and peptide <span className="block text-nitrogen">catalog</span>
            </h1>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft sm:text-lg">
              Find a compound, <Link prefetch={false} href="/compare#clinical-comparisons" className="text-nitrogen underline underline-offset-4">compare studies</Link> and follow the evidence back to its source.
            </p>
          </div>
          <figure className="mx-auto w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[480px]">
            <div className="bg-[radial-gradient(var(--grid-line)_1px,transparent_1px)] bg-size-[16px_16px]">
              <picture>
                {["avif", "webp", "png"].map(format => (
                  <source key={format} media="(width < 64rem)" type={`image/${format}`}
                    width={840} height={448}
                    sizes="(min-width: 640px) 360px, 280px"
                    srcSet={[335, 420, 640, 704, 840].map(width =>
                      `/figures/insulin-mobile-${width}.${format} ${width}w`).join(", ")} />
                ))}
                <source type="image/avif" srcSet={heroSources("avif")} sizes="418px" />
                <source type="image/webp" srcSet={heroSources("webp")} sizes="418px" />
                <img src="/figures/insulin-3i40.png" srcSet={heroSources("png")} sizes="418px"
                  width={840} height={490} loading="eager" fetchPriority="high" className="h-auto w-full"
                  alt="Insulin backbone from PDB 3I40, with chain A in blue and chain B in green." />
              </picture>
            </div>
            <figcaption className="mt-2 text-center text-base text-muted">
              <a href="#molecular-figure" className="mr-4 inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline">Insulin backbone →</a>
              <a href="https://www.rcsb.org/structure/3I40" className="inline-flex min-h-11 items-center hover:underline">PDB 3I40</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="border-b border-rule bg-paper-raised">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <MolecularDiscovery />
          <section className="grid grid-cols-[1fr_auto] items-center py-3 sm:py-4 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
            <h2 className="font-serif text-xl tracking-tight">Browse by class</h2>
            <Link prefetch={false} href="/classes" className="inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen hover:underline lg:col-start-3 lg:row-start-1">
              All classes
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-1 size-4">
                <path d="M3 12h17m-7-7 7 7-7 7" />
              </svg>
            </Link>
            <div className="col-span-2 grid grid-cols-2 gap-x-3 sm:flex sm:justify-between lg:col-span-1 lg:col-start-2 lg:row-start-1">
              {featuredClasses.map((id) => (
                <Link key={id} prefetch={false} href={classPath(id)}
                  className="group flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft hover:text-nitrogen hover:underline hover:underline-offset-4 lg:text-base">
                  <ClassIcon class={id} size={20} className="w-6 shrink-0 text-nitrogen group-even:text-reference" />
                  {CLASS_META[id].label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Reserve the collapsed catalog height while mobile browsers skip offscreen layout. */}
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-10 max-lg:[content-visibility:auto] max-sm:[contain-intrinsic-height:auto_4340px] sm:px-8 sm:max-lg:[contain-intrinsic-height:auto_3400px] lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section id="record" tabIndex={-1} aria-labelledby="record-title" className="min-w-0 scroll-mt-24">
          <h2 id="record-title" className="mb-4 font-serif text-3xl text-ink">Compound catalog</h2>
          <details className="mb-2">
            <summary className="min-h-11 cursor-pointer py-2 font-semibold text-nitrogen">What the tier abbreviations mean</summary>
            <dl className="space-y-3">
              {EVIDENCE_TIERS.map(tier => {
                const { short, label, meaning } = TIER_META[tier];
                return <div key={tier}><dt className="font-semibold">{short} · {label}</dt><dd>{meaning}</dd></div>;
              })}
            </dl>
            <Link href="/method#evidence-tiers" className="inline-flex min-h-11 items-center text-nitrogen underline">Evidence tiers and method →</Link>
          </details>
          <p className="mb-4 text-sm text-muted">
            <span className="font-semibold">{EVIDENCE_TIERS.length}</span> evidence tiers defined. Research-use-only entries have a separate catalog section.
          </p>
          <RecordIndex parts={catalogParts} />
        </section>

        <aside aria-label="Catalog reading guides" className="max-lg:[content-visibility:auto] max-lg:[contain-intrinsic-height:auto_1050px] min-w-0 space-y-6">
          <section className="rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
            <h2 className="font-serif text-xl text-ink">How to read a record</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Cited entries show an evidence tier and source. Dates distinguish documents from registry lookups.
            </p>
            <Link prefetch={false} href="/method" className="mt-3 inline-block text-sm font-semibold text-nitrogen underline underline-offset-4">
              Read the evidence method
            </Link>
          </section>
          <EvidenceDateFigure />
          <TierScale />
          <Link prefetch={false} href="/story" className="group block overflow-hidden rounded-xl border border-rule bg-paper-raised hover:border-nitrogen">
            <Image
              src="/story/iletin-packaging.jpg"
              width={836}
              height={690}
              alt=""
              sizes="(min-width: 1024px) 272px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
              className="aspect-video w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-serif text-xl text-ink group-hover:text-nitrogen">From insulin discovery to peptide synthesis</h2>
            </div>
          </Link>
        </aside>
      </div>

      <div className="border-y border-rule bg-paper-raised max-lg:[content-visibility:auto] max-lg:[contain-intrinsic-height:auto_750px]">
        <div className="mx-auto max-w-5xl px-5 pb-8 sm:px-8">
          <section className="mt-6 sm:mt-9">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">Explore the evidence</h2>
              <a href="#record" className="shrink-0 py-3 text-sm font-semibold text-nitrogen hover:underline sm:text-base">Full catalog ↑</a>
            </div>
            <nav aria-label="Research shortcuts" id="research-discovery" className="my-3 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
              {researchLinks.map(([label, description, href, path, count]) => (
                <Link key={href} href={href} prefetch={false} className="group flex min-h-11 items-center gap-3 bg-paper p-4 text-nitrogen hover:bg-nitrogen-wash focus-visible:-outline-offset-4">
                  <svg aria-hidden="true" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2" className="size-6 shrink-0 text-reference">
                    <path d={path} />
                  </svg>
                  <span>
                    <span className="block font-semibold group-hover:underline">
                      {label}{count !== undefined && <span className="tabular-nums"> ({count})</span>}
                    </span>
                    <span className="block text-sm text-ink-soft">{description}</span>
                  </span>
                  <span aria-hidden="true" className="ml-auto">→</span>
                </Link>
              ))}
            </nav>
            {evidenceLinks.map(([category, label, href]) => (
              <Link key={href} href={href} prefetch={false} className="flex min-h-11 flex-col gap-1 border-b border-rule py-3 font-semibold text-nitrogen last:border-0 hover:underline sm:flex-row sm:items-center sm:gap-5 sm:text-lg">
                <span className="w-28 text-sm tracking-wide text-reference uppercase">{category}</span>
                <span>{label} →</span>
              </Link>
            ))}
          </section>
        </div>
      </div>

      <div className="max-lg:[content-visibility:auto] max-lg:[contain-intrinsic-height:auto_2400px]">
        <ProteinPeptideGuide />
      </div>

    </div>
  );
}
