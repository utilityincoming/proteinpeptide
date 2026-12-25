import { PrimerNav } from "@/app/basics/PrimerNav";
import { ClaimSource } from "@/components/ClaimSource";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { contentDates } from "@/lib/content-dates";
import { nullResultClaim, nullResultSections, type NullResult } from "@/lib/null-results";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMetadata(
  "Evidence conflicts and null results",
  "Peptide and protein trials that found no significant difference, or that disagree with each other, with the figures and limits of each study.",
  "/null-results",
);

const updated = contentDates[metadata.openGraph.url];
const link = "text-nitrogen underline underline-offset-4";

const reading = [
  {
    title: "No significant difference is not proof of no effect",
    body: "A small trial can miss a real effect. Read the confidence interval, which gives the range of effects that fit the data. For a ratio, a range that includes 1 fits both benefit and harm.",
  },
  {
    title: "It is not proof that two treatments match",
    body: "Showing that treatments are equivalent takes a trial designed for that question, with a margin set in advance.",
  },
  {
    title: "The main outcome comes first",
    body: "Trials name a main outcome before they begin. Other measures and later subgroup findings can suggest a new question. They need their own trial to answer it.",
  },
];

function Entry({ entry }: { entry: NullResult }) {
  const { record } = nullResultClaim(entry.compound, entry.studies[0].claim);
  return (
    <section id={entry.id} tabIndex={-1} aria-labelledby={`${entry.id}-title`}
      className="mt-6 scroll-mt-28 rounded-xl border border-rule bg-paper-raised p-5 sm:p-7">
      <h3 id={`${entry.id}-title`} className="font-serif text-2xl leading-snug text-ink">{entry.title}</h3>
      <dl className="mt-4 max-w-3xl space-y-4 leading-relaxed">
        {([["Question", entry.asked], ["What the evidence shows", entry.found], ["Limits", entry.limit]] as const).map(([term, text]) => (
          <div key={term}>
            <dt className="text-sm font-semibold text-ink">{term}</dt>
            <dd className="mt-1 text-ink-soft">{text}</dd>
          </div>
        ))}
      </dl>
      {entry.studies.map(study => {
        const { claim } = nullResultClaim(entry.compound, study.claim);
        return (
          <div key={study.claim} className="mt-6 border-t border-rule pt-5">
            <div role="region" aria-label={`${study.name}, results`} tabIndex={0} className="overflow-x-auto">
              <table className="w-full min-w-[38rem] text-left text-sm">
                <caption className="pb-2 text-left text-base font-semibold text-ink">{study.name}</caption>
                <thead className="border-b border-rule text-muted">
                  <tr>
                    {["Outcome", entry.treatedLabel, entry.controlLabel, "Comparison"].map(label => (
                      <th key={label} scope="col" className="py-2 pr-4 align-bottom font-semibold">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {study.rows.map(row => (
                    <tr key={row.outcome} className="border-b border-rule align-top last:border-0">
                      <th scope="row" className="py-3 pr-4 font-semibold text-ink">{row.outcome}</th>
                      <td className="py-3 pr-4 tabular-nums">{row.treated}</td>
                      <td className="py-3 pr-4 tabular-nums">{row.control}</td>
                      <td className="py-3 tabular-nums">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3"><ClaimSource claim={claim} /></div>
            <Link prefetch={false} href={`/compounds/${record.slug}#claim-${claim.id}`}
              className={`inline-flex min-h-11 items-center text-sm ${link}`}>
              Read this claim on the {record.name} record
            </Link>
          </div>
        );
      })}
    </section>
  );
}

export default function NullResultsPage() {
  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <EditorialJsonLd metadata={metadata} type="WebPage" parent={{ name: "Evidence guides", path: "/topics" }} />
      <h1 className="max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-5xl">Evidence conflicts and null results</h1>
      <p className="mt-3 text-sm text-muted">Last updated <time dateTime={updated}>{updated}</time></p>
      <p className="mt-6 max-w-3xl text-[1.075rem] leading-relaxed text-ink-soft">
        Some trials find no significant difference, and some disagree with earlier work. Those results matter as much as the positive ones. This page collects examples already cited in the catalog. It is a selection and does not cover every such trial.
      </p>
      <PrimerNav links={[
        { id: "reading", label: "How to read them" },
        ...nullResultSections.map(({ id, title }) => ({ id, label: title })),
      ]} />
      <section id="reading" tabIndex={-1} className="mt-10 scroll-mt-28">
        <h2 className="font-serif text-3xl text-ink">How to read a null result</h2>
        <ul className="mt-5 grid gap-5 sm:grid-cols-3">
          {reading.map(item => (
            <li key={item.title}>
              <h3 className="font-serif text-xl leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
      {nullResultSections.map(section => (
        <section key={section.id} id={section.id} tabIndex={-1} className="mt-14 scroll-mt-28">
          <h2 className="font-serif text-3xl text-ink">{section.title}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{section.intro}</p>
          {section.entries.map(entry => <Entry key={entry.id} entry={entry} />)}
        </section>
      ))}
      <p className="mt-12 max-w-3xl leading-relaxed text-ink-soft">
        Figures come from the abstract of each paper, or from the journal’s correction where one is shown. See the{" "}
        <Link href="/method" className={link}>evidence method</Link> for how claims are graded, and the{" "}
        <Link href="/trust#corrections" className={link}>corrections policy</Link> to report an error.
      </p>
    </article>
  );
}
