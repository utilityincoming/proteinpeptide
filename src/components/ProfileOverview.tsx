import Link from "next/link";
import type { Claim, Compound } from "@/lib/compound";
import { CLASS_META, SUBSTANCE_KIND_LABEL } from "@/lib/compound";
import { classPath } from "@/lib/class-hubs";
import { molecularData } from "@/lib/molecular-data";
import type { profileLayout } from "@/lib/profile-layout";
import { JournalCorrection } from "./ClaimSource";
import { TierBadge } from "./TierBadge";
import { evidenceDate } from "@/lib/evidence-copy";

type Layout = ReturnType<typeof profileLayout>;

export function ProfileDetails({ compound, layout }: { compound: Compound; layout: Layout }) {
  const { count } = molecularData(compound);
  if (layout.lead === "identity") return null;
  return (
    <aside className="min-w-0 rounded-xl border border-rule bg-paper-raised p-5 font-sans text-base sm:p-6">
      {layout.lead === "clinical" && (
        <>
          <h2 className="font-serif text-2xl">Molecular identity</h2>
          <dl className="mt-2 divide-y divide-rule text-ink-soft [&>div]:flex [&>div]:justify-between [&>div]:gap-3 [&>div]:py-2.5 [&_dd]:text-right [&_dd]:font-semibold">
            <div><dt>Type</dt><dd>{SUBSTANCE_KIND_LABEL[compound.kind]}</dd></div>
            <div><dt>Residues</dt><dd>{count ?? "Not recorded"}</dd></div>
            <div><dt>Class</dt><dd><Link href={classPath(compound.molecularClass)} className="text-nitrogen hover:underline">{CLASS_META[compound.molecularClass].label}</Link></dd></div>
          </dl>
          <a href="#architecture" className="inline-block py-2 font-semibold text-nitrogen hover:underline">Explore structure →</a>
        </>
      )}
      {layout.tiers.length > 0 && (
        <>
          <h2 className={layout.lead === "clinical" ? "mt-4 font-serif text-xl" : "font-serif text-2xl"}>Cited evidence</h2>
          {layout.tiers.map(({ tier, meta, claims }) => (
            <a key={tier} href={`#tier-${tier}`} className="flex min-h-11 items-center justify-between gap-2 border-b border-rule font-semibold text-nitrogen hover:underline">
              {meta.label}
              <span className="text-sm font-normal text-ink-soft">{claims.length} {claims.length === 1 ? "claim" : "claims"} →</span>
            </a>
          ))}
          <Link className="mt-4 inline-block text-sm font-semibold text-nitrogen hover:underline" href="/method#evidence-tiers">How to read the tiers →</Link>
        </>
      )}
    </aside>
  );
}

export function FindingCard({ finding }: { finding: Claim }) {
  const step = finding.id === "semaglutide-step1";
  return (
    <section aria-labelledby="summary-title" className="min-w-0 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 font-sans text-sm">
        <TierBadge tier={finding.tier} />
        <a href={`#claim-${finding.id}`} className="font-semibold text-nitrogen hover:underline">{step ? "STEP 1" : "View claim"} →</a>
      </div>
      <h2 id="summary-title" className="mt-3 font-serif text-2xl leading-tight sm:text-[1.7rem]">
        {step ? <><span className="sr-only">Evidence summary · </span>Weight change at 68 weeks</> : "Evidence summary"}
      </h2>
      <p className="mt-3 leading-relaxed text-ink-soft">{finding.highlight ?? finding.summary ?? finding.text}</p>
      {step && (
        <figure className="mt-4 font-sans text-sm">
          <figcaption className="font-semibold">Mean change from baseline</figcaption>
          {([["Semaglutide", 14.9], ["Placebo", 2.4]] as const).map(([label, reduction]) => (
            <div key={label} className="mt-2">
              {label}
              <div className="flex items-center gap-3">
                <div aria-hidden="true" className="h-3 flex-1 overflow-hidden rounded-sm bg-rule">
                  <div className={label === "Placebo" ? "h-full bg-muted" : "h-full bg-nitrogen"} style={{ width: `${100 * reduction / 15}%` }} />
                </div>
                <strong className="w-14 text-right tabular-nums">−{reduction}%</strong>
              </div>
            </div>
          ))}
        </figure>
      )}
      {finding.limitation && (
        <div className="mt-4 border-l-2 border-reference bg-reference/5 px-4 py-3 font-sans text-base text-ink-soft">
          <h3 className="font-semibold text-reference">Limits of the evidence</h3>
          <p>{finding.limitation}</p>
        </div>
      )}
      <p className="mt-4 font-sans text-sm text-muted">
        <a className="text-nitrogen underline" href={`#claim-${finding.id}`}>{finding.source}</a>{" "}
        {evidenceDate(finding)}
      </p>
      <JournalCorrection claim={finding} />
    </section>
  );
}

export function ResidueGrid({ tokens }: { tokens: string[] }) {
  return (
    <ol aria-label="Residues in sequence order" className="grid grid-cols-6 gap-1 font-sans sm:grid-cols-8 sm:gap-1.5">
      {tokens.map((token, index) => (
        <li key={index} className={`rounded-md px-0.5 py-1 text-center font-semibold [overflow-wrap:anywhere] bg-nitrogen-wash text-nitrogen ${token.length > 8 ? "col-span-3" : token.length > 3 ? "col-span-2" : ""}`}>
          <span className="block text-xs font-normal text-muted">{index + 1}</span>{token}
        </li>
      ))}
    </ol>
  );
}
