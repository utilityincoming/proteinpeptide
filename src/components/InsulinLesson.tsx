import Link from "next/link";
import { INSULIN_CHAINS, LISPRO_CHAINS } from "@/lib/molecular-data";
import type { Claim } from "@/lib/compound";
import { ClaimSource } from "./ClaimSource";
import { TierBadge } from "./TierBadge";

export function InsulinLesson({ humanSource, lisproSource }: { humanSource: Claim; lisproSource: Claim }) {
  const human = INSULIN_CHAINS[1].sequence.slice(24);
  const lispro = LISPRO_CHAINS[1].sequence.slice(24);
  return (
    <section id="insulin-lesson" aria-labelledby="insulin-lesson-title" className="my-8 scroll-mt-24 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
      <h2 id="insulin-lesson-title" className="font-serif text-2xl text-ink">Find the two reversed residues</h2>
      <p className="mt-2 text-ink-soft">Compare the last six residues of the mature B chains. Which two positions differ?</p>
      <table className="mt-4 border-collapse text-left font-sans text-sm">
        <thead>
          <tr>
            <th scope="col" className="pr-2 font-semibold text-muted sm:pr-4">Mature chain</th>
            {Array.from({ length: 6 }, (_, i) => (
              <th key={i} scope="col" className="p-1 text-center font-mono text-xs text-muted sm:px-2">B{25 + i}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[["Insulin", human], ["Insulin lispro", lispro]].map(([name, sequence]) => (
            <tr key={name} className="border-t border-rule">
              <th scope="row" className="py-2 pr-2 font-medium text-ink sm:pr-4">{name}</th>
              {[...sequence].map((residue, i) => <td key={i} className="p-1 text-center font-mono sm:px-2">{residue}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <details className="mt-4 rounded-lg border border-rule px-3 py-2">
        <summary className="min-h-11 cursor-pointer py-3 font-sans font-semibold text-nitrogen">Reveal the positions and check the sources</summary>
        <p className="text-ink-soft">B28 and B29 are reversed. Human insulin has proline then lysine (P–K). Insulin lispro has lysine then proline (K–P).</p>
        <div className="my-4 space-y-3">
          <TierBadge tier={humanSource.tier} />
          <ClaimSource claim={humanSource} />
          <TierBadge tier={lisproSource.tier} />
          <ClaimSource claim={lisproSource} />
        </div>
      </details>
      <details className="mt-3 rounded-lg border border-rule px-3 py-2">
        <summary className="min-h-11 cursor-pointer py-3 font-sans font-semibold text-nitrogen">What can you conclude from the sequence alone?</summary>
        <p className="text-ink-soft">The sequence establishes which residues differ. A comparison of onset, duration, or outcomes requires separate clinical or pharmacology evidence.</p>
      </details>
    </section>
  );
}

export function InsulinLessonLink() {
  return (
    <Link href="/compare/insulin-vs-insulin-lispro#insulin-lesson" className="font-sans text-sm font-semibold text-nitrogen underline underline-offset-2">
      Try the insulin and lispro sequence lesson
    </Link>
  );
}
