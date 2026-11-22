import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Protein, and the discovery of peptide science",
  description:
    "Why a protein and a peptide stay separate on this record, told through four Nobel citations: insulin, its structure, the first polypeptide hormone synthesis, and solid-phase synthesis.",
};

const beats = [
  {
    year: "1923",
    title: "A protein hormone becomes a medicine",
    text: "The Nobel Prize in Physiology or Medicine was awarded jointly to Frederick Grant Banting and John James Rickard Macleod for the discovery of insulin.",
    source: "Nobel Prize in Physiology or Medicine 1923, summary.",
    href: "https://www.nobelprize.org/prizes/medicine/1923/summary/",
    compound: { href: "/compounds/insulin", label: "Insulin on this record" },
  },
  {
    year: "1955",
    title: "A peptide hormone can be made",
    text: "The Nobel Prize in Chemistry was awarded to Vincent du Vigneaud for his work on biochemically important sulphur compounds, especially for the first synthesis of a polypeptide hormone.",
    source: "Nobel Prize in Chemistry 1955, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1955/summary/",
    compound: { href: "/compounds/oxytocin", label: "Oxytocin on this record" },
  },
  {
    year: "1958",
    title: "The chain can be read",
    text: "The Nobel Prize in Chemistry was awarded to Frederick Sanger for his work on the structure of proteins, especially that of insulin.",
    source: "Nobel Prize in Chemistry 1958, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1958/summary/",
    compound: { href: "/compounds/insulin", label: "The same protein, now a sequence" },
  },
  {
    year: "1984",
    title: "Synthesis becomes a method",
    text: "The Nobel Prize in Chemistry was awarded to Robert Bruce Merrifield for his development of methodology for chemical synthesis on a solid matrix.",
    source: "Nobel Prize in Chemistry 1984, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1984/summary/",
    compound: { href: "/compounds/octreotide", label: "A designed peptide on this record" },
  },
] as const;

export default function StoryPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
        The story
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        A protein is read. A peptide is made.
      </h1>
      <p className="mt-6 text-[1.125rem] leading-relaxed text-ink-soft">
        The value of this record is the split. A protein is a molecule with its
        own page. A peptide is a molecule with its own page. Neither is a
        grade of the other. What changed in the last century is that both
        became legible: a long chain could be sequenced, and a short chain
        could be synthesized and then designed.
      </p>
      <p className="mt-4 text-[1.075rem] leading-relaxed text-ink-soft">
        That is the science worth keeping straight. The market talks about
        proteins and peptides as if one were a fragment, a trend, or a weaker
        claim. The sentences below are the prizes that mark the turn. Each one
        quotes the Nobel summary and nothing past it.
      </p>

      <ol className="mt-12 space-y-10">
        {beats.map((beat) => (
          <li key={beat.year} className="border-t border-rule pt-6">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] text-muted uppercase">
              {beat.year}
            </p>
            <h2 className="mt-2 font-serif text-2xl text-ink">{beat.title}</h2>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-ink">{beat.text}</p>
            <p className="mt-2 font-sans text-sm text-muted">
              <a
                href={beat.href}
                className="underline decoration-rule underline-offset-2 hover:decoration-ink"
              >
                {beat.source}
              </a>
            </p>
            <p className="mt-3 font-sans text-sm">
              <Link
                href={beat.compound.href}
                className="text-nitrogen underline decoration-nitrogen/30 underline-offset-2 hover:decoration-nitrogen"
              >
                {beat.compound.label}
              </Link>
            </p>
          </li>
        ))}
      </ol>

      <section className="mt-14 border-t border-ink pt-6">
        <h2 className="font-serif text-2xl text-ink">What the catalog does with that</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
          Proteins come first: insulin, growth hormone, erythropoietin, the
          growth factors. Prescribed peptides come next, including the ones
          synthesis made possible, from oxytocin to the incretin drugs.
          Research-use-only names stay in their own part, as stubs, until a
          sentence has a source. A newer note does not climb above an older
          one.
        </p>
        <p className="mt-4 font-sans text-sm">
          <Link href="/#record" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-ink">
            Open the record
          </Link>
          <span className="text-muted"> · </span>
          <Link href="/method" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-ink">
            How a claim is filed
          </Link>
        </p>
      </section>
    </article>
  );
}
