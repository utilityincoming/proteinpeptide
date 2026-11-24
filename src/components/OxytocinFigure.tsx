import Link from "next/link";

const sequence = [
  ["Cys", "Cysteine"], ["Tyr", "Tyrosine"], ["Ile", "Isoleucine"],
  ["Gln", "Glutamine"], ["Asn", "Asparagine"], ["Cys", "Cysteine"],
  ["Pro", "Proline"], ["Leu", "Leucine"], ["Gly", "Glycine"],
];

export function OxytocinFigure() {
  return (
    <figure id="molecular-figure" tabIndex={-1} className="mt-6 scroll-mt-24 rounded-xl border border-rule bg-paper-raised p-4 sm:p-6">
      <figcaption>
        <p className="font-serif text-2xl text-ink">Oxytocin’s ring and tail</p>
        <p className="mt-2 font-sans text-base leading-relaxed text-ink-soft">
          Oxytocin has nine residues. A disulfide bond between Cys 1 and Cys 6
          closes the ring. The last three residues form the tail.
        </p>
      </figcaption>

      <div className="mt-5 max-w-lg">
        <div aria-hidden className="grid grid-cols-9 text-center font-sans text-sm font-semibold text-nitrogen">
          <span className="col-span-6">Disulfide bond</span>
          <span className="col-span-3 text-reference">Tail</span>
          <span className="col-span-6 mx-[8.333%] mb-1 h-3 rounded-t-md border-x-2 border-t-2 border-nitrogen" />
        </div>
        <ol aria-label="Oxytocin residues in sequence order" className="grid grid-cols-9 gap-0.5 text-center font-mono text-xs sm:gap-1 sm:text-sm">
          {sequence.map(([residue, name], index) => (
            <li
              key={index}
              className={`rounded py-2 ${index < 6 ? "bg-nitrogen-wash text-nitrogen" : "bg-reference/10 text-reference"} ${residue === "Cys" ? "font-bold underline underline-offset-2" : ""}`}
            >
              <span aria-hidden className="block font-sans text-xs tabular-nums">{index + 1}</span>
              <span aria-hidden>{residue}</span>
              <span className="sr-only">{name}, position {index + 1}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-sans text-sm">
        <a href="https://pubchem.ncbi.nlm.nih.gov/compound/439302" className="text-nitrogen underline underline-offset-4">PubChem oxytocin record</a>
        <Link href="/#basics" className="text-nitrogen underline underline-offset-4">Compare oxytocin and human insulin</Link>
      </p>
    </figure>
  );
}
