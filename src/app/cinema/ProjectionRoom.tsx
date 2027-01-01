"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import type { CommentaryTrack } from "@/lib/cinema-commentary";
import type { ScientificFilm } from "@/lib/cinema";
import { ScreeningRoom } from "./ScreeningRoom";
import { useProjectorSound } from "./ProjectorSound";
import { ArchiveScreen } from "./ArchiveScreen";
import s from "./projection.module.css";

const Short = dynamic(() => import("./SilentFilm").then(mod => mod.SilentFilm));
type Entry = { volume: "I" | "II" | "III" } & Pick<ScientificFilm, "slug" | "title" | "number" | "study" | "annotations" | "video"> & { track: CommentaryTrack };

export function ProjectionRoom({ program: collection }: { program: Entry[] }) {
  const [edition, setEdition] = useState<"all" | "pair" | "trilogy" | "second" | "motors" | "motion">("all");
  const pair = collection.filter(f => f.study === "relay" || f.study === "silence");
  const trilogy = collection.filter(f => pair.includes(f) || f.study === "fade");
  const second = collection.filter(f => f.volume === "II");
  const motors = collection.filter(f => f.study === "motor" || f.study === "rotor");
  const motion = collection.filter(f => motors.includes(f) || f.study === "force");
  const program = edition === "motion" ? motion : edition === "motors" ? motors : edition === "second" ? second : edition === "trilogy" ? trilogy : edition === "pair" ? pair : collection;
  const [index, setIndex] = useState(-1);
  const [first, setFirst] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const sound = useProjectorSound();
  const section = useRef<HTMLElement>(null);
  const current = program[index];
  const commentary = { track: current?.track, enabled, toggle: () => setEnabled(!enabled) };
  const originals = collection.findIndex(f => f.video.provider === "original");
  const { release } = sound;
  const advance = useCallback(() => {
    if (index + 1 === program.length) release();
    setIndex(index + 1);
  }, [index, program.length, release]);

  function select(start: number, selection: typeof edition = "all") {
    setEdition(selection);
    if (start < 0) release();
    setIndex(start);
    setFirst(start);
    requestAnimationFrame(() => {
      section.current?.focus({preventScroll: true});
      section.current?.scrollIntoView({block: "start"});
    });
  }

  return <section className={s.projection} id="projection" ref={section} tabIndex={-1}
    aria-labelledby="projection-heading" data-study={current?.study}>
    <div className={s.marquee}>
      <small>Volumes I–III / Continuous screening</small>
      <svg viewBox={"0 0 " + program.length * 26 + " 35"} aria-hidden="true">
        {program.map(({number,study}, i) => <g key={number} data-study={study}>
          <rect x={i*26} y="4" width="21" height="27" fill="var(--accent)" opacity={current && current.number !== number ? .35 : 1} />
          {[7,23].map(y => <rect key={y} x={i*26+4} y={y} width="13" height="5" fill="#101412" />)}
        </g>)}
      </svg>
    </div>
    <h2 id="projection-heading">Projection Room</h2>
    {current ? <ScreeningRoom title={"Film " + current.number + " · " + current.title}>
      <div className={s.transport}>
        <button type="button" disabled={index === first} onClick={() => setIndex(index - 1)}>← Previous</button>
        <span aria-live="polite">{index - first + 1} / {program.length - first}</span>
        <button type="button" onClick={advance}>{index + 1 === program.length ? "Finish" : "Next →"}</button>
        <button type="button" onClick={() => select(-1)}>Stop</button>
      </div>
      {current.video.provider === "youtube"
        ? <ArchiveScreen commentary={commentary} key={current.slug} id={current.video.id} title={current.title} advance={advance} />
        : <Short track={current.track} commentary={commentary} key={current.slug} study={current.study} shots={current.annotations}
            duration={current.video.duration} projection={{ paired: edition === "pair", sound, lines: current.video.narration, advance }} />}
      {sound.controls}
      <Link className={s.notes} prefetch={false} href={"/cinema/" + current.slug}>Leave for film notes →</Link>
    </ScreeningRoom> : <>
      {index === program.length && edition === "all" && <Link href="/cinema/the-audience#credits">Closing credits · Films 001–017 →</Link>}
      {index === program.length && <p role="status">{edition === "motion" ? "End of the Motor Trilogy." : edition === "motors" ? "End of A Step and a Turn." : edition === "second" ? "End of Volume II." : edition === "trilogy" ? "End of The Signal Trilogy." : edition === "pair" ? "End of Signal & Silence." : "End of the collection."} Thank you for watching.</p>}
      <p>Watch the complete program or start with the original shorts. Films 001 and 002 connect to YouTube and use its audio and available captions. Narration uses your browser’s voice.</p>
      {sound.controls}
      <div className={s.launch}>
        <button type="button" onClick={() => select(0)}>Play all {collection.length}</button>
        <button type="button" onClick={() => select(originals)}>Originals only · {collection.reduce((seconds, f) => seconds + (f.video.provider === "original" ? f.video.duration : 0), 0)} s</button>
        {pair.length === 2 && <button type="button" onClick={() => select(0, "pair")}>Signal &amp; Silence · 009 + 010</button>}
        <button type="button" onClick={() => select(0, "second")}>Play Volume II · {second.length} films</button>
        <button type="button" onClick={() => select(0, "motors")}>A Step and a Turn · 013 + 014</button>
        <button type="button" onClick={() => select(0, "motion")}>The Motor Trilogy · 013–015</button>
        {trilogy.length === 3 && <button type="button" onClick={() => select(0, "trilogy")}>The Signal Trilogy · 009–011</button>}
      </div>
    </>}
  </section>;
}
