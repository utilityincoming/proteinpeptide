import { profileLessons } from "@/lib/profile-lessons";
import type { Compound } from "@/lib/compound";

export function ProfileLesson({ compound }: { compound: Compound }) {
  const lesson = profileLessons[compound.slug];
  if (!lesson) return null;
  const study = compound.claims.find(c => c.id === lesson.study && !c.placeholder);
  if (!study?.url) throw new Error(`Missing study for ${compound.slug} lesson`);
  return (
    <section id="lesson" aria-labelledby="lesson-title" className="mb-6 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-4 sm:p-6">
      <h2 id="lesson-title" className="font-serif text-2xl leading-tight sm:text-3xl">{lesson.title}</h2>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-7">
        <div className="space-y-3 leading-relaxed text-ink-soft">
          <p>{lesson.introduction}</p>
          <p>{lesson.setup}</p>
          <dl className="divide-y divide-rule border-y border-rule">
            {lesson.findings.map(([label, finding]) => (
              <div key={label} className="py-3">
                <dt className="font-semibold text-ink">{label}</dt>
                <dd>{finding}</dd>
              </div>
            ))}
          </dl>
          <p>{lesson.takeaway}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-nitrogen underline underline-offset-4">
            {lesson.references.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
            <a href={study.url}>Study abstract · PubMed {study.id.slice(5)}</a>
            <a href={`#claim-${study.id}`}>Study details and limits</a>
          </div>
        </div>
        <div className="self-start rounded-lg bg-nitrogen-wash p-4 leading-relaxed sm:p-5">
          <h3 className="font-serif text-xl">Try it in a new setting</h3>
          <p className="mt-2">{lesson.challenge}</p>
          <p className="mt-4 text-sm text-muted">Choose an answer to check your reasoning.</p>
          {lesson.choices.map(([answer, feedback]) => (
            <details key={answer} name="lesson-choice" className="mt-2 rounded-lg border border-rule bg-paper px-3">
              <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">{answer}</summary>
              <p className="pb-3">{feedback}</p>
            </details>
          ))}
          <h3 className="mt-5 font-serif text-xl">Put it in your own words</h3>
          <p className="mt-1">{lesson.explain}</p>
        </div>
      </div>
    </section>
  );
}
