import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editorial standards and trust",
  description:
    "How Protein Peptide decides what goes on a page: reference and education only, provenance kept separate from freshness, and placeholders labeled until checked.",
  alternates: { canonical: "/trust" },
};

const linkStyle =
  "text-nitrogen underline decoration-nitrogen/40 underline-offset-4 hover:decoration-nitrogen";

const principles = [
  {
    id: "scope",
    title: "Reference and education, not medical advice",
    body: "The catalog records what proteins and peptides are and what their cited sources say. It does not give dosing, recommend products, or offer medical advice. Approval and research-use labels describe a compound's regulatory standing; they are not endorsements.",
  },
  {
    id: "provenance",
    title: "Provenance and freshness are kept apart",
    body: "Each claim carries an evidence tier for where it came from and a source date for when that source was issued. The two never collapse into one score: a 2019 clinical citation outranks a 2024 community report, and both stay on the page so a reader can weigh them.",
  },
  {
    id: "placeholders",
    title: "Unverified citations are labeled, not hidden",
    body: "Where a quotation has not yet been checked against its original document, the claim is marked a placeholder citation and stays visible. The label is removed only once the wording has been confirmed against the source.",
  },
  {
    id: "stubs",
    title: "A record with no sourced claim stays a stub",
    body: "A compound is a stub until at least one claim names a source. Stubs assert no biology beyond their editorial overview, so an entry never implies evidence it does not have.",
  },
  {
    id: "sources",
    title: "Sources are named and linked",
    body: "Every cited claim names its source, with a link where one is available, so a reader can go to the original record rather than take the page's word for it. Registry identity comes from public references such as UniProtKB and PubChem; clinical lines quote regulatory labels and the primary literature.",
  },
] as const;

export default function TrustPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="mt-2 font-serif text-4xl leading-tight text-ink">
        Editorial standards and trust
      </h1>
      <p className="mt-6 text-[1.075rem] leading-relaxed text-ink-soft">
        This catalog is built so that every factual claim can be traced to a
        named source and weighed on its own. These are the standards behind what
        appears on a page.
      </p>

      <ol className="mt-10 space-y-8">
        {principles.map((principle) => (
          <li key={principle.id} id={principle.id} className="scroll-mt-24 border-t border-rule pt-6">
            <h2 className="font-serif text-2xl text-ink">{principle.title}</h2>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
              {principle.body}
            </p>
          </li>
        ))}
      </ol>

      <section className="mt-10 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
        <h2 className="font-serif text-2xl text-ink">The standard behind the tiers</h2>
        <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
          Evidence tiers follow{" "}
          <a
            href="https://americanpeptide.org/standards/evidence-tier/0.1.1"
            className={linkStyle}
          >
            Evidence Tier Schema 0.1.1
          </a>
          . For how each tier is applied to a specific claim, see{" "}
          <Link href="/method" className={linkStyle}>
            how we cite claims
          </Link>
          . For the terms used on a record, see the{" "}
          <Link href="/glossary" className={linkStyle}>
            illustrated glossary
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
