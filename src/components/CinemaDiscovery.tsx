import Link from "next/link";
import { collection, conversation, letters } from "@/lib/cinema";
import { CinemaPrint } from "./CinemaPrint";
import { cinemaNote } from "@/lib/cinema-discovery";

const feature = "/cinema/protein-synthesis-1971";
const theater = feature + "#theater";

export function CinemaNote({ slug }: { slug?: string }) {
  const prompt = slug === undefined
    ? "Which tRNA holds the growing chain after a peptide bond forms? Watch the handoff in frame 03."
    : cinemaNote(slug)?.prompt;
  if (!prompt) return null;
  return (
    <aside id="cinema-note" aria-label="Molecular Cinema" className="my-4 scroll-mt-40 border-l-2 border-reference pl-4">
      <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-reference">
        <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true" fill="currentColor">
          <path d="M0 0h22v16H0zM2 2v2h3V2zm5 0v2h3V2zm5 0v2h3V2zm5 0v2h3V2zM2 12v2h3v-2zm5 0v2h3v-2zm5 0v2h3v-2zm5 0v2h3v-2zM9 5v6l5-3z" fillRule="evenodd"/>
        </svg>
        Molecular Cinema · 001
      </p>
      <p className="mt-2 max-w-lg text-base leading-snug text-ink">{prompt}</p>
      <Link prefetch={false} href={theater} className="inline-flex min-h-11 items-center text-sm font-semibold text-nitrogen underline underline-offset-4">
        Explore bacterial translation →
      </Link>
    </aside>
  );
}

export function SignalNote({ slug }: { slug?: string }) {
  const question = slug === "desmopressin"
    ? "Desmopressin is a vasopressin analogue. Follow the natural hormone from the pituitary to the kidney."
    : "Oxytocin and vasopressin both contain a disulfide bridge. Look for the loop in the copper symbol for vasopressin.";
  return <aside className="mt-4 border-l-2 border-reference pl-4 text-base" aria-label="Film 007">
    <p className="font-mono text-xs uppercase tracking-wider text-reference">Molecular Cinema · Volume II</p>
    <p className="mt-2 max-w-lg">{question}</p>
    <Link className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline" prefetch={false}
      href={"/cinema/" + conversation.slug + "#screen"}>Film {conversation.number} · {conversation.title} →</Link>
    <div><Link className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline" prefetch={false}
      href={"/cinema/" + letters.slug + "#compare"}>Film {letters.number} · Compare oxytocin and vasopressin →</Link></div>
  </aside>;
}

export function CinemaStrip() {
  const total = new Set(collection.flatMap(f => f.structures.map(m => m.id))).size;
  return (
    <aside id="cinema-strip" aria-label="Molecular Cinema" className="mt-5 scroll-mt-28 bg-[#171a17] p-4 text-[#f8f3e4] sm:pr-6">
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="w-20 shrink-0 self-start sm:w-44 sm:self-center"><CinemaPrint /></div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#efbc79]">Molecular Cinema · Film 001</p>
          <p className="mt-1 font-serif text-2xl leading-tight">How does a chain grow?</p>
          <div className="mt-1 -ml-24 flex flex-wrap gap-x-6 sm:ml-0 text-sm font-semibold">
            <Link prefetch={false} href={feature + "#screen"} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#efbc79] focus-visible:outline-2 focus-visible:outline-[#efbc79]">
              Watch the 1971 film →
            </Link>
            <Link prefetch={false} href={theater} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#efbc79] focus-visible:outline-2 focus-visible:outline-[#efbc79]">
              Step through translation →
            </Link>
          </div>
        </div>
      </div>
      <details className="mt-3 border-t border-white/30 text-sm">
        <summary className="cursor-pointer py-3 font-semibold">Structure index · {total} distinct models across {collection.length} films</summary>
        {collection.map(film => (
          <div key={film.slug} className="grid gap-x-4 border-t border-white/20 py-2 sm:grid-cols-[minmax(13rem,2fr)_3fr]">
            <Link href={"/cinema/" + film.slug + "#screen"} prefetch={false}
              className="inline-flex min-h-11 items-center gap-3 font-semibold underline underline-offset-4">
              <span className="font-mono text-[#efbc79]">{film.number}</span>{film.title}
            </Link>
            <div className="flex flex-wrap gap-x-4">
              {film.structures.map(model => <Link key={model.id} prefetch={false}
                href={"/cinema/" + film.slug + "#model-" + model.id}
                aria-label={"PDB " + model.id + " · " + model.stage + " · Film " + film.number}
                className="inline-flex min-h-11 min-w-11 items-center font-mono text-[#f6d29f] underline underline-offset-4">
                {model.id}
              </Link>)}
            </div>
          </div>
        ))}
      </details>
    </aside>
  );
}
