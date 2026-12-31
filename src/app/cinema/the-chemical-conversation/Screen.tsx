"use client";

import { useEffect, useRef, useState } from "react";
import { duration, movements, shotSeconds } from "@/lib/cinema-volume-two";
import { Frame } from "./Frame";
import s from "./conversation.module.css";

export function Screen() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [commentary, setCommentary] = useState(false);
  const start = useRef(0);
  const index = Math.min(Math.floor(time / shotSeconds), movements.length-1);
  const shot = movements[index];

  useEffect(() => {
    if (!playing) return;
    let handle: number;
    const tick = (now: number) => {
      const next = Math.max(0, (now-start.current)/1000);
      setTime(Math.min(duration, next));
      if (next >= duration) setPlaying(false);
      else handle = requestAnimationFrame(tick);
    };
    const pause = () => { if (document.hidden) setPlaying(false); };
    document.addEventListener("visibilitychange", pause);
    handle = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(handle);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playing]);

  function seek(seconds: number) {
    setPlaying(false);
    setTime(seconds);
  }
  function toggle() {
    if (!playing) {
      const from = time >= duration ? 0 : time;
      setTime(from);
      start.current = performance.now() - from*1000;
    }
    setPlaying(!playing);
  }
  return <section id="screen" aria-label="Film 007" className={s.screen}>
    <Frame index={index} fraction={time / shotSeconds - index} />
    <div className={s.transport}>
      <button type="button" onClick={toggle}>{playing ? "Pause" : time === duration ? "Replay" : time ? "Resume" : "Play film"}</button>
      <input type="range" aria-label="Film position in seconds" min="0" max={duration} step=".1" value={time}
        onChange={e => seek(e.currentTarget.valueAsNumber)} />
      <span>00:{String(Math.floor(time)).padStart(2,"0")} / 00:{duration}</span>
    </div>
    <div className={s.cues}>
      {movements.map((m,i) => <button key={m.title} aria-pressed={index === i}
        onClick={() => seek(i*shotSeconds + shotSeconds*.8)}>0{i+1} · {m.title}</button>)}
      <button aria-pressed={commentary} onClick={() => setCommentary(!commentary)}>Director’s commentary</button>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p><strong>{shot.title}.</strong> {shot.caption}</p>
      {commentary && <p className={s.note}>{shot.commentary} <a href={"#plate-" + (index+1)}>See the evidence ↓</a></p>}
    </div>
    <small>Select a movement for a still frame.</small>
  </section>;
}
