"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import type { ScientificFilm } from "@/lib/cinema";
import { ArchiveScreen } from "@/app/cinema/ArchiveScreen";
import type { CommentaryTrack } from "@/lib/cinema-commentary";
import s from "@/app/cinema/cinema.module.css";

export function ScientificVideo({ video, title, annotations, children, track }: {
  track: CommentaryTrack;
  video: Extract<ScientificFilm["video"], { provider: "youtube" }>;
  title: string;
  annotations: ScientificFilm["annotations"];
  children: ReactNode;
}) {
  const [start, setStart] = useState<number | null>(null);
  const loadButton = useRef<HTMLButtonElement>(null);
  const [enabled, setEnabled] = useState(false);
  return <>
    {start === null ? <>
      <div className={s.screen}>
        <button ref={loadButton} type="button" onClick={() => setStart(0)}>
          {children}<span>▶ Load film</span>
        </button>
      </div>
      <div className={s.controls}>
        <span>Load the film to enable director’s commentary. Loading connects to YouTube.</span>
        <a href={"https://www.youtube.com/watch?v=" + video.id}>Watch on YouTube ↗</a>
      </div>
    </> : <ArchiveScreen key={start} id={video.id} title={title} start={start}
      commentary={{ track, enabled, toggle: () => setEnabled(!enabled) }}
      close={() => {
        setStart(null);
        requestAnimationFrame(() => loadButton.current?.focus());
      }} />}
    <h3>Viewing notes</h3>
    <p>{annotations.length === 1 ? "Select the time to load the opening." : "Approximate viewing points. Select a time to load the player at that point."}</p>
    {annotations.map(({ seconds, text }) => <div className={s.cue} key={seconds}>
      <button type="button" onClick={() => setStart(seconds)}>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</button>
      <p>{text}</p>
    </div>)}
  </>;
}
