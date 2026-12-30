"use client";

import { useEffect, useState } from "react";
import type { ScientificFilm } from "@/lib/cinema";
import { receptorPrint } from "./ReceptorPrint";
import s from "./cinema.module.css";

export function RecognitionFilm({ shots, duration }: { shots: ScientificFilm["annotations"]; duration: number }) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ended = time === duration;
  useEffect(() => {
    if (!playing || ended) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = (now - previous) / 1000;
      previous = now;
      if (!document.hidden) setTime(t => Math.min(duration, t + delta));
    }, 40);
    return () => clearInterval(timer);
  }, [playing, ended, duration]);
  function seek(t: number) {
    setPlaying(false);
    setTime(t);
  }
  const index = shots.reduce((n, shot, i) => time >= shot.seconds ? i : n, 0);
  const shot = shots[index];
  const fraction = (time - shot.seconds) / ((shots[index + 1]?.seconds ?? duration) - shot.seconds);
  const [x,y] = [[435, 85], [483, 224], [515, 365]][index];
  const zoom = 1 + .65 * Math.sin(Math.PI * fraction) ** 2;
  const running = playing && time < duration;
  return <>
    <small>Silent · 24 seconds · Illustrated camera study</small>
    <svg className={s.reel} viewBox="0 0 960 540" aria-hidden="true">
      <g transform={`translate(${x} ${y}) scale(${zoom}) translate(${-x} ${-y})`}>
        {receptorPrint}
        <circle cx={x} cy={y} r="66" fill="none" stroke="#fffbe5" strokeWidth="3" strokeDasharray="6 6" />
      </g>
    </svg>
    <div className={s.controls}>
      <button type="button" onClick={() => {
        if (ended) setTime(0);
        setPlaying(!running);
      }}>{running ? "Pause" : time === duration ? "Replay" : "Play"}</button>
      <input type="range" aria-label="Film position" aria-valuetext={Math.floor(time) + " seconds"}
        min="0" max={duration} step="0.1" value={time} onChange={e => seek(e.currentTarget.valueAsNumber)} />
      <span>{Math.floor(time)} / {duration} s</span>
    </div>
    <p aria-live="polite"><strong>Shot {index + 1}.</strong> {shot.text}</p>
    <details>
      <summary>Transcript and shot selection</summary>
      {shots.map(({seconds, text}) => <div key={seconds} className={s.cue}>
        <button type="button" aria-label={"Seek to " + seconds + " seconds"} onClick={() => seek(seconds)}>
          0:{String(seconds).padStart(2, "0")}
        </button>
        <p>{text}</p>
      </div>)}
    </details>
  </>;
}
