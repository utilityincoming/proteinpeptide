import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How a protein became a peptide",
  description:
    "The turn from a protein taken out of the body to a short chain a chemist could finish, told in four Nobel citations and nothing past them.",
};

const beats = [
  {
    year: "1923",
    title: "A protein, taken from the body",
    telling:
      "Insulin entered medicine as a substance drawn out of an animal. The prize is for the discovery. The chain itself is not yet the subject.",
    text: "The Nobel Prize in Physiology or Medicine was awarded jointly to Frederick Grant Banting and John James Rickard Macleod for the discovery of insulin.",
    source: "Nobel Prize in Physiology or Medicine 1923, summary.",
    href: "https://www.nobelprize.org/prizes/medicine/1923/summary/",
    compound: { href: "/compounds/insulin", label: "Insulin on this record" },
  },
  {
    year: "1955",
    title: "The short chain is the whole work",
    telling:
      "A polypeptide hormone was assembled. The peptide is no longer a piece broken off a protein. It is the hormone, finished by hand.",
    text: "The Nobel Prize in Chemistry was awarded to Vincent du Vigneaud for his work on biochemically important sulphur compounds, especially for the first synthesis of a polypeptide hormone.",
    source: "Nobel Prize in Chemistry 1955, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1955/summary/",
    compound: { href: "/compounds/oxytocin", label: "Oxytocin on this record" },
  },
  {
    year: "1958",
    title: "The protein is a sequence",
    telling:
      "The same insulin is read residue by residue. A protein, seen this way, is a chain. A peptide is that chain when someone keeps only the stretch they can complete.",
    text: "The Nobel Prize in Chemistry was awarded to Frederick Sanger for his work on the structure of proteins, especially that of insulin.",
    source: "Nobel Prize in Chemistry 1958, summary.",
    href: "https://www.nobelprize.org/prizes/chemistry/1958/summary/",
    compound: { href: "/compounds/insulin", label: "The same protein, now a sequence" },
  },
  {
    year: "1984",
    title: "The chain becomes a decision",
    telling:
      "Synthesis moves onto a solid support, one residue after another. After this, a peptide is chosen. The protein on the facing page is still the chain a body folded.",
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
        How a protein became a peptide.
      </h1>
      <p className="mt-6 text-[1.125rem] leading-relaxed text-ink-soft">
        It did not shrink. A protein was a substance taken from a body. Then
        it was a sequence. The short sequence, built rather than extracted,
        is a peptide. That is the turn this record is for. The two are kin,
        and they are not the same filing.
      </p>
      <p className="mt-4 text-[1.075rem] leading-relaxed text-ink-soft">
        Four prizes mark the turn. Under each one, a line says what changed.
        The sentence after it quotes the Nobel summary and stops.
      </p>

      <ol className="mt-12 space-y-10">
        {beats.map((beat) => (
          <li key={beat.year} className="border-t border-rule pt-6">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] text-muted uppercase">
              {beat.year}
            </p>
            <h2 className="mt-2 font-serif text-2xl text-ink">{beat.title}</h2>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">{beat.telling}</p>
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
        <h2 className="font-serif text-2xl text-ink">Beauty, science, demand</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
          A premium chain is not a louder claim. It is an exact one. Three
          things meet, and either way of making it can qualify.
        </p>
        <div className="mt-8 space-y-8">
          <div>
            <h3 className="font-serif text-xl text-ink">Beauty</h3>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
              The beauty is the sequence itself: residues in an order, bonds
              in a repeat, a fold the body already knew or a short chain small
              enough to see whole. Nothing is added to make it pretty. The
              chain is the form.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-xl text-ink">Science</h3>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
              Science is what makes that form reproducible. A protein made in
              a living system — first extracted, later grown in cells — is the
              organic product. A peptide assembled residue by residue is the
              synthetic product. Organic here means made by a life. It does
              not mean a softer grade. Synthetic does not mean a lesser one.
              Both are premium when the chain in the vial is the chain that
              was named.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-xl text-ink">Demand</h3>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
              Demand is a person who needs that named chain: insulin for
              glucose, growth hormone for a missing signal, a designed peptide
              where the short chain is the whole drug. Demand does not promote
              a molecule. It asks the catalog to keep the sentence that says
              what the product is for, and to leave unsaid what no source has
              said.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14 border-t border-ink pt-6">
        <h2 className="font-serif text-2xl text-ink">How the catalog keeps the turn</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
          Proteins are filed first, as the chains a body made: insulin, growth
          hormone, erythropoietin. Peptides are filed next, as the chains that
          were made, from oxytocin to the incretin drugs. A research-use-only
          name waits as a stub until a source says what it is. Nothing in that
          order is a rank. A newer note does not climb above an older one.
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
