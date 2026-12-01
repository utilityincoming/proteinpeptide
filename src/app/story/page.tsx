import type { Metadata } from "next";
import { EditorialFaq } from "@/components/EditorialFaq";
import { MonographLink } from "@/components/MonographLink";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "From insulin discovery to peptide synthesis",
  description:
    "Four milestones in insulin discovery, protein sequencing, and peptide synthesis.",
  alternates: { canonical: "/story" },
};

const beats = [
  {
    year: "1923",
    question: "Who contributed to the discovery of insulin?",
    answer:
      "Frederick Banting and Charles Best carried out early insulin experiments in John Macleod’s laboratory. James Collip helped purify the insulin extract for clinical use.",
    text: "The Nobel Prize in Physiology or Medicine was awarded jointly to Frederick Grant Banting and John James Rickard Macleod for the discovery of insulin.",
    source: "Nobel Prize in Physiology or Medicine 1923, summary.",
    href: "https://www.nobelprize.org/prizes/medicine/1923/summary/",
    compound: "insulin",
  },
  {
    year: "1955",
    question: "Who first synthesized oxytocin?",
    answer:
      "Vincent du Vigneaud’s team synthesized oxytocin, a hormone made up of nine amino acids.",
    text: "The Nobel Prize in Chemistry was awarded to Vincent du Vigneaud for his work on biochemically important sulphur compounds, especially for the first synthesis of a polypeptide hormone.",
    source: "Nobel Prize in Chemistry 1955, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1955/summary/",
    compound: "oxytocin",
  },
  {
    year: "1958",
    question: "Who determined the sequence of insulin?",
    answer:
      "Frederick Sanger and his colleagues determined the order of amino acids in insulin. Their work showed that a protein has a defined sequence.",
    text: "The Nobel Prize in Chemistry was awarded to Frederick Sanger for his work on the structure of proteins, especially that of insulin.",
    source: "Nobel Prize in Chemistry 1958, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1958/summary/",
    compound: "insulin",
  },
  {
    year: "1984",
    question: "What did solid-phase peptide synthesis change?",
    answer:
      "Robert Bruce Merrifield developed a way to assemble peptides on a solid support, making it easier to automate the repeated steps.",
    text: "The Nobel Prize in Chemistry was awarded to Robert Bruce Merrifield for his development of methodology for chemical synthesis on a solid matrix.",
    source: "Nobel Prize in Chemistry 1984, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1984/summary/",
    compound: null,
  },
] as const;

export default function StoryPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <EditorialFaq path="/story" entries={beats} />
      <p className="font-sans text-[0.7rem] font-semibold tracking-[0.16em] text-nitrogen uppercase">
        The story
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
        From insulin discovery to peptide synthesis
      </h1>
      <p className="mt-6 text-[1.125rem] leading-relaxed text-ink-soft">
        Insulin research helped scientists learn how to determine the order of
        amino acids in a protein. Around the same time, chemists learned to build
        short amino acid chains. These four Nobel Prize milestones trace the
        development of both techniques.
      </p>

      <figure className="mt-8">
        <Image
          src="/story/iletin-packaging.jpg"
          width={836}
          height={690}
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 767px) calc(100vw - 64px), 704px"
          alt="Three cylindrical Iletin insulin packages with wooden caps and printed Lilly labels."
          className="h-auto w-full rounded-xl border border-rule"
        />
        <figcaption className="mt-2 font-sans text-sm text-muted">
          Eli Lilly’s Iletin insulin packaging, about 1930. The label names both
          Lilly and the University of Toronto.{" "}
          <a
            href="https://www.si.edu/object/u-10-iletin-insulin-lilly-5cc-50-units:nmah_716728"
            className="text-nitrogen underline underline-offset-4"
          >
            Smithsonian National Museum of American History (CC0)
          </a>
          .
        </figcaption>
      </figure>

      <ol className="mt-14">
        {beats.map((beat, index) => (
          <li key={beat.year} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-x-8">
            <div className="flex flex-col items-center">
              <span className="font-serif text-[1.35rem] leading-none tracking-tight text-nitrogen tabular-nums sm:text-2xl">
                {beat.year}
              </span>
              {index < beats.length - 1 ? (
                <span aria-hidden className="mt-3 w-px flex-1 bg-gradient-to-b from-nitrogen/70 to-rule" />
              ) : (
                <span aria-hidden className="mt-3 h-3 w-3 rounded-full bg-nitrogen" />
              )}
            </div>
            <div className={index < beats.length - 1 ? "pb-12" : ""}>
              <h2 className="font-serif text-2xl leading-tight text-ink">{beat.question}</h2>
              <p className="mt-3 font-serif text-[1.15rem] leading-relaxed text-ink-soft italic">
                {beat.compound ? <>
                  {beat.answer.slice(0, beat.answer.indexOf(beat.compound))}
                  <MonographLink slug={beat.compound}>{beat.compound}</MonographLink>
                  {beat.answer.slice(beat.answer.indexOf(beat.compound) + beat.compound.length)}
                </> : beat.answer}
              </p>
              {beat.year === "1923" && (
                <p className="mt-2 font-sans text-sm">
                  <a
                    href="https://www.sciencehistory.org/education/scientific-biographies/frederick-banting-charles-best-james-collip-and-john-macleod/"
                    className="text-nitrogen underline decoration-nitrogen/30 underline-offset-2 hover:decoration-nitrogen"
                  >
                    Science History Institute’s account of the insulin team
                  </a>
                </p>
              )}
              <div className="mt-4 border-l-2 border-nitrogen/40 bg-paper-raised px-4 py-3">
                <p className="text-[1.02rem] leading-relaxed text-ink">{beat.text}</p>
                <footer className="mt-2 font-sans text-sm text-muted">
                  <a
                    data-primary-source=""
                    href={beat.href}
                    className="underline decoration-rule underline-offset-2 hover:decoration-ink"
                  >
                    {beat.source}
                  </a>
                </footer>
              </div>

            </div>
          </li>
        ))}
      </ol>

      <section className="mt-14 border-t border-rule pt-6">
        <h2 className="font-serif text-2xl text-ink">How to read the catalog</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
          The catalog groups records by compound type. Each claim gives the
          date and type of its source. A reference entry might establish what
          a compound is, while a clinical source can describe how it was
          studied or used in people.
        </p>
        <p className="mt-4 font-sans text-sm">
          <Link href="/#record" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-ink">
            Open the record
          </Link>
          <span className="text-muted"> · </span>
          <Link href="/method" className="text-ink underline decoration-rule underline-offset-2 hover:decoration-ink">
            How we cite claims
          </Link>
        </p>
      </section>
    </article>
  );
}
