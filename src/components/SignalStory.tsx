import Link from "next/link";
import { StoryComparison } from "./ComparisonBuilder";

const citation = "inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen underline underline-offset-4";

export function SignalStory() {
  return (
    <details id="signal-story" className="group/story mb-7 scroll-mt-24 overflow-hidden rounded-xl border border-rule bg-paper-raised">
      <summary className="relative grid cursor-pointer list-none overflow-hidden bg-[#111c2b] text-[#fff4de] focus-visible:-outline-offset-4 sm:grid-cols-[1fr_45%] [&::-webkit-details-marker]:hidden">
        <span className="relative z-10 px-5 pt-5 sm:py-6 sm:pr-0 sm:pl-8">
          <span className="block text-xs font-semibold tracking-[0.16em] text-[#ffc381] uppercase">HTTP 300 · Multiple Choices</span>
          <span className="mt-2 block font-serif text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">This. Is. Signaling.</span>
          <span className="mt-2 block max-w-md text-sm leading-relaxed text-[#e2e7ed] sm:text-base">Two peptides reach a mountain pass. One calls for reinforcements. The other opens a gate with a whisper.</span>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#ffc381] group-hover/story:underline">
            <span className="group-open/story:hidden">Read the story</span>
            <span className="hidden group-open/story:inline">Close the story</span>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 group-open/story:rotate-180" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 6 5 5 5-5" /></svg>
          </span>
        </span>
        <span aria-hidden="true" className="min-h-32 bg-[url('/signal-pass.svg')] bg-cover bg-center sm:min-h-52" />
      </summary>
      <div className="p-5 sm:p-8">
        <p className="max-w-3xl font-serif text-xl leading-relaxed text-ink sm:text-2xl">
          The captain asks for three hundred shields. A lone scout arrives, just 37 amino acids long.
          “Where’s the army?” asks the captain. “Watch who follows me.”
        </p>
        <div className="mt-6 grid gap-5 border-y border-rule py-6 md:grid-cols-2 md:gap-10">
          <section>
            <h2 className="font-serif text-2xl">I. The rallying call</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">
              The scout is <Link href="/compounds/ll-37" className="font-semibold text-nitrogen underline">LL-37</Link>.
              In a laboratory study, human neutrophils, monocytes and T cells moved toward this peptide.
              That directed movement is called chemotaxis. The researchers found evidence that a receptor they called FPRL1 helped relay the signal.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">The experiment tracked cell movement. It cannot tell us whether a person recovers from an infection.</p>
            <a className={citation} href="https://pubmed.ncbi.nlm.nih.gov/11015447/">Yang et al. · 2000 · Cell migration</a>
          </section>
          <section>
            <h2 className="font-serif text-2xl">II. The gatekeeper</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">
              Across the pass, a messenger whispers the password. The guard opens the gate. In the cell, the gatekeeper is a receptor.
              <Link href="/compounds/afamelanotide" className="font-semibold text-nitrogen underline"> Afamelanotide</Link> activates the melanocortin 1 receptor. A molecule that activates a receptor is called an agonist.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              How potent was the messenger? In a mouse melanoma adenylate cyclase assay, researchers reported that this analog was 26 times as potent as α-MSH, the natural signal.
            </p>
            <div className="flex flex-wrap gap-x-4">
              <a className={citation} href="https://pubmed.ncbi.nlm.nih.gov/6777774/">Sawyer et al. · 1980 · Potency</a>
              <a className={citation} href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=94f53286-11dd-7fbb-e053-2a95a90a7c48">DailyMed · Receptor</a>
            </div>
          </section>
        </div>
        <details className="my-4 rounded-lg bg-paper px-4">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">The captain asks, “Does that mean 26 times the response?”</summary>
          <p className="max-w-prose pb-4 leading-relaxed">No. Potency describes how much of a substance it takes to produce a particular response. The maximum response is a different measurement. That 26-fold comparison applies only to the assay cited above.</p>
        </details>
        <p className="mb-3 max-w-3xl font-serif text-xl leading-relaxed">By dusk the pass is full of footsteps and the gate stands open. The captain writes two lines in his report. “Who came when called? How quiet a whisper could the guard hear?”</p>
        <p className="mb-3 max-w-prose text-sm text-ink-soft">Compare the two peptides’ structures and sources. The experiments measured different outcomes, so they cannot tell us which peptide is stronger.</p>
        <StoryComparison />
      </div>
    </details>
  );
}
