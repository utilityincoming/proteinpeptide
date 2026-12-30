"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import type { ScientificFilm } from "@/lib/cinema";
import s from "@/app/cinema/cinema.module.css";

export function ScientificVideo({ video, title, annotations, children }: {
  video: Extract<ScientificFilm["video"], { provider: "youtube" }>;
  title: string;
  annotations: ScientificFilm["annotations"];
  children: ReactNode;
}) {
  const [start, setStart] = useState<number | null>(null);
  const loadButton = useRef<HTMLButtonElement>(null);
  const watch = "https://www.youtube.com/watch?v=" + video.id;
  return <>
    <div className={s.screen}>
      {start === null ? <button ref={loadButton} type="button" onClick={() => setStart(0)}>
        {children}<span>▶ Load film</span>
      </button> : <iframe key={start} ref={frame => { frame?.focus(); }} title={title}
        src={"https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=0&controls=1&cc_load_policy=1&start=" + start}
        allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
    </div>
    <div className={s.controls}>
      <span>{start === null ? "Loading connects to YouTube. Press play in the player." : "Press play for available captions. If blocked, use the external link."}</span>
      <a href={watch}>Watch on YouTube ↗</a>
      {start !== null && <button type="button" onClick={() => {
        setStart(null);
        requestAnimationFrame(() => loadButton.current?.focus());
      }}>Close player</button>}
    </div>
    <h3>Viewing notes</h3>
    <p>{annotations.length === 1 ? "Select the time to load the opening." : "Approximate viewing points. Select a time to load the player at that point."}</p>
    {annotations.map(({ seconds, text }) => <div className={s.cue} key={seconds}>
      <button type="button" onClick={() => setStart(seconds)}>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</button>
      <p>{text}</p>
    </div>)}
  </>;
}
