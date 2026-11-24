import Image from "next/image";
import Link from "next/link";

const chains = [
  { name: "A", sequence: "GIVEQCCTSICSLYQLENYCN", color: "text-nitrogen", panel: "bg-nitrogen-wash" },
  { name: "B", sequence: "FVNQHLCGSHLVEALYLVCGERGFFYTPKA", color: "text-reference", panel: "bg-reference/10" },
];

export function InsulinFigure({ inRecord = false }: { inRecord?: boolean }) {
  return (
    <figure id="molecular-figure" tabIndex={-1} className="mt-6 scroll-mt-24 overflow-hidden rounded-xl border border-rule bg-paper">
      <figcaption className="px-5 pt-5 sm:px-6">
        <p className="font-serif text-2xl text-ink">Human insulin from sequence to structure</p>
        <p className="mt-2 max-w-2xl font-sans text-base text-ink-soft">
          Two chains make up human insulin. Each letter stands for one amino
          acid residue. Follow the blue A chain and green B chain from the
          sequences to the structure.
        </p>
      </figcaption>
      <div className="grid items-start gap-3 p-5 sm:p-6 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="font-sans text-base font-semibold text-ink">Sequence</p>
          {chains.map(({ name, sequence, color, panel }) => (
            <div key={name} className={`rounded-lg px-3 py-3 ${panel} ${color}`}>
              <p className="font-sans text-sm font-semibold">Chain {name} · {sequence.length} residues</p>
              <p aria-hidden className="mt-1 font-mono text-sm leading-relaxed break-all">{sequence}</p>
              <p className="sr-only">Residues in sequence order: {Array.from(sequence).join(", ")}.</p>
            </div>
          ))}
          <p className="font-sans text-sm text-muted">Two disulfide bonds link the chains.</p>
        </div>
        <div className="rounded-lg bg-paper-raised p-3">
          <p className="font-sans text-base font-semibold text-ink">Crystal structure</p>
          <Image
            src="/figures/insulin-3i40.png"
            width={840}
            height={490}
            sizes={`(min-width: 1024px) ${inRecord ? 296 : 385}px, (min-width: 768px) ${inRecord ? "630px" : "calc(100vw - 138px)"}, (min-width: 640px) calc(100vw - 140px), calc(100vw - 106px)`}
            loading={inRecord ? "eager" : "lazy"}
            alt="Projected backbone traces of human insulin, with chain A in blue and chain B in green."
            className="h-auto w-full rounded-md bg-figure-paper"
          />
        </div>
      </div>
      <p className="border-t border-rule px-5 py-3 font-sans text-sm leading-relaxed text-ink-soft sm:px-6">
        Backbone traces from X-ray diffraction data,{" "}
        <a href="https://www.rcsb.org/structure/3I40" className="text-nitrogen underline underline-offset-4">RCSB PDB 3I40</a>.
        {" "}
        {inRecord ? (
          <Link href="/#basics" className="text-nitrogen underline underline-offset-4">Compare insulin and oxytocin</Link>
        ) : (
          <Link href="/compounds/insulin#molecular-figure" className="text-nitrogen underline underline-offset-4">Read the insulin record</Link>
        )}.
      </p>
    </figure>
  );
}
