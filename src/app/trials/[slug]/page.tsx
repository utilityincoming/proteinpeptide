import { trialMetadata } from "@/lib/trial-metadata";
import { guideCharts } from "@/lib/guide-charts";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClaimSource } from "@/components/ClaimSource";
import { TrialChart } from "@/components/TrialChart";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { getCompound } from "@/lib/catalog";
import { trials, trialsFor } from "@/lib/trial-charts";
import { pageMetadata } from "@/lib/site";
import { contentDates } from "@/lib/content-dates";
import { participantCount } from "@/lib/evidence-copy";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return trials.map(({ slug }) => ({ slug }));
}

function trialRecord(slug: string) {
  const chart = trials.find(t => t.slug === slug);
  if (!chart) notFound();
  const records = chart.arms.map(arm => {
    const record = getCompound(arm);
    const study = record && trialsFor(arm, record.claims).find(t => t.chart === chart);
    if (!record || !study) throw new Error(`Missing checked claim for ${slug} on ${arm}`);
    return { record, finding: study.finding };
  });
  const names = records.map(({ record }) => record.name);
  if (chart.control) {
    names.splice(0, names.length, ...chart.groups.map(([label]) => label));
  } else if (names.length === 1) names.push("placebo");
  const comparison = names.join(" vs ");
  const { title, description } = trialMetadata[slug];
  const metadata = { ...pageMetadata(title, description, chart.path), title: { absolute: title } };
  return { chart, comparison, records, metadata };
}

export async function generateMetadata({ params }: Props) {
  return trialRecord((await params).slug).metadata;
}

const link = "inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4";

export default async function TrialPage({ params }: Props) {
  const { chart, comparison, records, metadata } = trialRecord((await params).slug);
  const { finding } = records[0];
  const related = trials.filter(other => other !== chart && other.arms.some(arm => chart.arms.includes(arm)));
  return (
    <article className="mx-auto max-w-5xl px-5 py-6 sm:px-8 sm:py-10">
      <EditorialJsonLd type="Article" metadata={metadata} citation={finding.url!} />
      <Link className={link} href="/clinical-research">← Clinical research directory</Link>
      <p className="mt-5 text-sm font-semibold tracking-wider text-reference uppercase">Clinical trial · {chart.comparator}</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">{chart.trial}</h1>
      <p className="mt-2 text-xl text-ink-soft">{comparison}</p>
      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
        <section id="clinical-chart" className="min-w-0 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
          <h2 className="font-serif text-2xl">{chart.title}</h2>
          <p className="mt-3 leading-relaxed">{finding.summary ?? finding.text}</p>
          <TrialChart chart={chart} url={finding.url} />
          <h3 className="mt-5 font-semibold">Limits of the evidence</h3>
          <p className="mt-1 text-ink-soft">{chart.study.chartLimit}</p>
          {finding.limitation !== chart.study.chartLimit && <p className="mt-2 text-ink-soft">{finding.limitation}</p>}
        </section>
        <section className="rounded-xl border border-rule p-5">
          <h2 className="font-serif text-2xl">Study design</h2>
          <dl className="mt-3 divide-y divide-rule">
            {[["Participants", participantCount(chart.study.participants)], ["Population", chart.study.population],
              ["Comparison", chart.study.design], ["Duration or follow-up", chart.duration], ["Endpoint", chart.study.endpoint]].map(([term, value]) =>
              <div key={term} className="py-3"><dt className="font-semibold">{term}</dt><dd className="text-ink-soft">{value}</dd></div>)}
          </dl>
          {chart.study.registries?.map(({ id, label }) => (
            <div key={id}><a data-primary-source="" className={link} href={`https://clinicaltrials.gov/study/${id}#results`}>
              {label} results · {id}
            </a></div>
          ))}
          {chart.study.registryId && <a data-primary-source="" className={link} href={`https://clinicaltrials.gov/study/${chart.study.registryId}`}>Trial registry · {chart.study.registryId}</a>}
        </section>
      </div>
      <section className="mt-8 max-w-3xl">
        <h2 className="mb-3 font-serif text-2xl">Publication and source checks</h2>
        <ClaimSource claim={finding} />
        {records.map(({record, finding: claim}) => (
          <div key={record.slug} className="mt-2 flex flex-wrap items-center justify-between gap-x-4 border-t border-rule">
            <Link className={link} href={`/compounds/${record.slug}#claim-${claim.id}`}>{record.name} evidence →</Link>
            <span className="text-sm text-muted">Passage checked {claim.checkedOn}</span>
          </div>
        ))}
        <p className="mt-3 text-sm text-muted">Trial page updated {contentDates[chart.path]} · <Link className="underline" href="/trust#contributors">Editorial credits</Link></p>
      </section>
      {guideCharts.filter(item => item.chart === chart).map(({ guide }) => (
        <p key={guide.slug}><Link href={guide.path} className={link}>{guide.title}</Link></p>
      ))}
      {related.length > 0 && <section className="mt-8">
        <h2 className="font-serif text-2xl">Other trials involving these compounds</h2>
        <p className="mt-2 text-ink-soft">These are separate studies. Differences in populations, endpoints and follow-up can affect the results.</p>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">{related.map(t => <li key={t.slug} className="border-t border-rule">
          <Link prefetch={false} className={link} href={t.path}>{t.trial} · {t.title} →</Link>
        </li>)}</ul>
      </section>}
    </article>
  );
}
