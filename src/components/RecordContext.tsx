import { Cited } from "@/components/Cited";
import Link from "next/link";
import { CLASS_META, PART_META, type Compound } from "@/lib/compound";
import { classPath } from "@/lib/class-hubs";

import { methodology } from "@/lib/methodology";
import { profileLayout } from "@/lib/profile-layout";

type Crumb = { label: string; href: string };

export function Breadcrumbs({ compound }: { compound: Compound }) {
  const crumbs: Crumb[] = [
    { label: "Catalog", href: "/#record" },
    { label: PART_META[compound.part].label, href: `/#${compound.part}` },
    {
      label: CLASS_META[compound.molecularClass].label,
      href: classPath(compound.molecularClass),
    },
  ];

  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted">
        {crumbs.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-x-1.5">
            <Link prefetch={false}
              href={crumb.href}
              className="underline decoration-rule underline-offset-2 hover:text-nitrogen hover:decoration-nitrogen"
            >
              {crumb.label}
            </Link>
            <span aria-hidden className="text-rule">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="text-ink-soft">
          {compound.name}
        </li>
      </ol>
    </nav>
  );
}

export function TrustFooter({ showPlaceholders, sources }: { showPlaceholders: boolean; sources: ReturnType<typeof profileLayout>["sources"] }) {
  return (
    <aside id="sources" className="mt-10 scroll-mt-36 max-sm:[html:not(:has(:target))_&]:[content-visibility:auto] max-sm:[contain-intrinsic-height:auto_380px] rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
      <h2 className="font-serif text-2xl">Sources</h2>
      <ul className="my-3 divide-y divide-rule text-sm">
        {sources.map(({ key, href, title }) => (
          <li key={key} className="py-2.5 [overflow-wrap:anywhere]">
            <Cited>{href ? <a href={href} className="text-nitrogen underline underline-offset-2">{title}</a> : title}</Cited>
          </li>
        ))}
      </ul>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Cited entries are grouped by evidence tier. Dates distinguish documents from registry lookups.
        {showPlaceholders && " A placeholder citation still needs checking against the original document."}
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link prefetch={false} href="/method" className="font-semibold text-nitrogen underline underline-offset-4">
          How we cite claims
        </Link>
        <Link prefetch={false} href="/method#evidence-tiers" className="font-semibold text-nitrogen underline underline-offset-4">
          Evidence Tier Schema {methodology.tierSchema}
        </Link>
        <Link prefetch={false} href="/trust" className="font-semibold text-nitrogen underline underline-offset-4">
          Editorial standards
        </Link>
      </p>
    </aside>
  );
}
