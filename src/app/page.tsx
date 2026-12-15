import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { EvidenceDateFigure, PeptideBackbone, TierScale } from "@/components/HomeFigures";
import { ProteinPeptideGuide } from "@/components/ProteinPeptideGuide";
import { RecordIndex } from "@/components/RecordIndex";
import { classPath, hubs } from "@/lib/class-hubs";
import { catalogByPart, compounds } from "@/lib/catalog";
import { EVIDENCE_TIERS, tiersPresent } from "@/lib/compound";

export const metadata = pageMetadata(
  "Protein and peptide catalog — sequences and evidence tiers",
  "Protein and peptide identities, evidence tiers, and source dates. Research-use-only entries are listed separately.",
  "/",
);

const previewSize = 8;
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
        total: hubs.find(hub => hub.meta.id === section.meta.id)!.compounds.length,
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
      <EditorialJsonLd metadata={metadata} type="CollectionPage" />
      <section className="home-hero border-b border-rule">
        <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-12 sm:px-8 sm:py-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="max-w-xl">
            <h1 className="font-serif text-[2.7rem] leading-[1.03] text-ink sm:text-[3.4rem]">
              Protein and peptide <span className="text-nitrogen">reference catalog</span>
            </h1>
            <p className="mt-6 text-[1.1rem] leading-relaxed text-ink-soft">
              Browse protein and peptide identities, evidence tiers, and source dates. Research-use-only entries have a separate catalog section.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-sans">
              <a
                href="#record"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-nitrogen"
              >
                Browse compounds
              </a>
              <Link prefetch={false} href="/explore" className="text-sm font-semibold text-nitrogen underline underline-offset-4">Explore compounds</Link>
              <Link prefetch={false} href="/basics" className="text-sm font-semibold text-nitrogen underline underline-offset-4">
                Learn the basics
              </Link>
              <p className="basis-full text-sm text-muted">
                <span className="font-semibold text-ink">{compounds.length}</span>{" "}
                compounds ·{" "}
                <span className="font-semibold text-ink">{EVIDENCE_TIERS.length}</span> evidence tiers defined
              </p>
            </div>
          </div>

          <PeptideBackbone />
        </div>
      </section>

      <ProteinPeptideGuide />

      <div className="mx-auto grid w-full max-w-5xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section id="record" tabIndex={-1} aria-labelledby="record-title" className="min-w-0 scroll-mt-24">
          <h2 id="record-title" className="mb-4 font-serif text-3xl text-ink">Compound catalog</h2>
          <RecordIndex parts={catalogParts} />
        </section>

        <aside aria-label="Catalog reading guides" className="min-w-0 space-y-6">
          <section className="rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
            <h2 className="font-serif text-xl text-ink">How to read a record</h2>
            <p className="mt-2 font-sans text-base leading-relaxed text-muted">
              Cited entries show an evidence tier and source. Dates distinguish documents from registry lookups.
            </p>
            <Link prefetch={false} href="/method" className="mt-3 inline-block font-sans text-sm font-semibold text-nitrogen underline underline-offset-4">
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
    </div>
  );
}
