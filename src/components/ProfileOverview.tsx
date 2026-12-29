import { Cited } from "@/components/Cited";
import { guideCharts } from "@/lib/guide-charts";
import { clinicalComparisons } from "./ClinicalStudyComparison";
import { StudyDetails, TrialChart } from "./TrialChart";
import Link from "next/link";
import type { Claim, Compound } from "@/lib/compound";
import { CLASS_META, MARKET_META, PART_META, SUBSTANCE_KIND_LABEL } from "@/lib/compound";
import { classPath } from "@/lib/class-hubs";
import { molecularData } from "@/lib/molecular-data";
import type { profileLayout } from "@/lib/profile-layout";
import { JournalCorrection } from "./ClaimSource";
import { TierBadge } from "./TierBadge";
import { provenance } from "@/lib/provenance";
import { evidenceDate } from "@/lib/evidence-copy";

type Layout = ReturnType<typeof profileLayout>;

export function MolecularFacts({ compound, molecular, compact = false }: {
  compound: Compound;
  molecular: ReturnType<typeof molecularData>;
  compact?: boolean;
}) {
  const { count, precursorCount, precursorReference } = molecular;
  return (
    <dl className={`mt-4 grid gap-px overflow-hidden rounded-lg border border-rule bg-rule [overflow-wrap:anywhere] [&>div]:bg-paper [&>div]:px-4 [&>div]:py-3 [&_dt]:text-sm [&_dt]:text-muted [&_dd]:mt-1 [&_dd]:font-semibold [&_dd]:text-ink ${compact ? "" : "sm:grid-cols-2"}`}>
      <div>
        <dt>Residue count</dt>
        <dd className="tabular-nums">
          {count === undefined ? "Not yet recorded" : `${count} residues`}
          {precursorCount !== undefined && (
            <span data-precursor-scope={precursorReference?.kind ?? "reported_precursor"} className="block text-sm font-normal text-ink-soft">
              {precursorReference ? <a href={`#claim-${precursorReference.claimId}`} className="text-nitrogen underline underline-offset-4">{precursorReference.label}</a> : "Registry precursor"} · {precursorCount} residues
            </span>
          )}
        </dd>
      </div>
      <div>
        <dt>Molecular class</dt>
        <dd><Link prefetch={false} href={classPath(compound.molecularClass)} className="text-nitrogen underline underline-offset-4">
          {CLASS_META[compound.molecularClass].label}
        </Link></dd>
      </div>
      <div>
        <dt>Catalog status</dt>
        <dd>{MARKET_META[compound.market].label}</dd>
      </div>
      <div>
        <dt>{compact ? "Type" : "Filing category"}</dt>
        <dd>{compact ? SUBSTANCE_KIND_LABEL[compound.kind] : PART_META[compound.part].label}</dd>
      </div>
    </dl>
  );
}

const evidenceGaps: Record<string, { pmid: string; reason: string }> = {
  "hgh-fragment-176-191": {
    pmid: "35783198",
    reason: "Researchers tested the fragment in human breast cancer cells grown in a laboratory. The study provides no patient outcomes.",
  },
  "igf-1-lr3": {
    pmid: "33587816",
    reason: "Researchers studied how to detect Long R3 IGF-I after administration in rats. The results cannot establish an effect in people.",
  },
  "igf-1-des": {
    pmid: "7536201",
    reason: "A human urine study estimated the combined amount of several shortened forms of IGF-I. It gives no separate estimate for des(1–3) IGF-I.",
  },
  "tb-500": {
    pmid: "42876687",
    reason: "Three patients with nerve injuries received several treatments together. Their recovery cannot be attributed to TB-500 alone.",
  },
};

export function ProfileDetails({ compound, layout }: { compound: Compound; layout: Layout }) {
  if (layout.lead === "identity") return null;
  const gap = evidenceGaps[compound.slug];
  return (
    <aside className="min-w-0 rounded-xl border border-rule bg-paper-raised p-5 text-base sm:p-6">
      {layout.lead === "clinical" && (
        <>
          <h2 className="font-serif text-2xl">Molecular identity</h2>
          <MolecularFacts compound={compound} molecular={molecularData(compound)} compact />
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
          <Link prefetch={false} className="mt-4 inline-block text-sm font-semibold text-nitrogen hover:underline" href="/method#evidence-tiers">How to read the tiers →</Link>
        </>
      )}
      {gap && !layout.tiers.some(({ tier }) => tier === "clinical") && (
        <div className="mt-4 border-t border-rule pt-4">
          <h3 className="font-semibold">Why there’s no human outcome chart</h3>
          <p className="mt-2 text-sm leading-relaxed">{gap.reason}</p>
          <a className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4"
            href={`https://pubmed.ncbi.nlm.nih.gov/${gap.pmid}/`}>Read the study on PubMed · {gap.pmid}</a>
        </div>
      )}
    </aside>
  );
}

export function FindingCard({ finding, chart }: { finding: Claim; chart?: Layout["displayChart"] }) {
  const { href } = provenance(finding);
  return (
    <section id={chart ? "clinical-chart" : "evidence-summary"} tabIndex={-1} aria-labelledby="summary-title" className="min-w-0 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <TierBadge tier={finding.tier} />
        <a href={`#claim-${finding.id}`} className="inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline">
          View claim{chart && <span className="sr-only"> for {chart.trial}</span>} →</a>
      </div>
      <h2 id="summary-title" className="mt-3 font-serif text-2xl leading-tight sm:text-[1.7rem]">
        {chart ? <><span className="sr-only">Evidence summary · </span>{chart.title}</> : "Evidence summary"}
      </h2>
      <p className="mt-3 max-w-prose text-[1.075rem] leading-relaxed text-ink">{finding.highlight ?? finding.summary ?? finding.text}</p>
      {chart && finding.url && <TrialChart chart={chart} url={finding.url} />}
      {finding.limitation && (
        <div className="mt-5 rounded-r-lg border-l-4 border-reference bg-reference/5 px-4 py-3 text-base text-ink-soft">
          <h3 className="font-semibold text-reference">Limits of the evidence</h3>
          <p className="mt-1 leading-relaxed">{finding.limitation}</p>
        </div>
      )}
      <div className="mt-5 border-t border-rule pt-4 text-sm leading-relaxed [overflow-wrap:anywhere]">
        <h3 className="font-semibold text-ink">Source</h3>
        <p className="mt-1">
          <Cited>{href ? (
            <a className="text-nitrogen underline underline-offset-4" href={href}>{finding.source}</a>
          ) : finding.source}</Cited>
        </p>
        <p className="mt-1 text-muted">{evidenceDate(finding)}</p>
        <JournalCorrection claim={finding} />
      </div>
      {chart && <StudyDetails study={chart.study} />}
      {chart && "arms" in chart && <Link prefetch={false} href={chart.path} className="flex min-h-11 items-center font-semibold text-nitrogen hover:underline">
        Read the {chart.trial} trial record →
      </Link>}
      {chart && guideCharts.filter(link => link.chart === chart).map(({ guide }) => (
        <Link key={guide.slug} href={guide.path} prefetch={false}
          className="flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">
          {guide.title}
        </Link>
      ))}
      {chart && "arms" in chart && clinicalComparisons()
        .filter(({ trials }) => trials.some(trial => trial.chart === chart))
        .map(({ slugs, first, second }) => (
          <Link key={slugs} href={`/compare/${slugs}#clinical-studies`} prefetch={false}
            className="mt-2 inline-flex min-h-11 items-center font-semibold text-nitrogen hover:underline">
            Compare {first.name} and {second.name} studies →
          </Link>
        ))}
    </section>
  );
}

export function ResidueGrid({ tokens }: { tokens: string[] }) {
  return (
    <ol aria-label="Residues in sequence order" className="grid grid-cols-6 gap-1 sm:grid-cols-8 sm:gap-1.5">
      {tokens.map((token, index) => (
        <li key={index} className={`rounded-md px-0.5 py-1 text-center font-semibold [overflow-wrap:anywhere] bg-nitrogen-wash text-nitrogen ${token.length > 8 ? "col-span-3" : token.length > 3 ? "col-span-2" : ""}`}>
          <span className="block text-xs font-normal text-muted">{index + 1}</span>{token}
        </li>
      ))}
    </ol>
  );
}
