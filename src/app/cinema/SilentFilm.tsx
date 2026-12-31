"use client";

import { LetterFilm } from "./LetterFilm";
import { ShotSound, useProjectorSound, type Sound } from "./ProjectorSound";
import { Commentary, FrameMarker, type CommentaryOptions } from "./Commentary";
import type { CommentaryTrack } from "@/lib/cinema-commentary";
import { InsulinFilm } from "./InsulinPrint";
import { useEffect, useState } from "react";
import { Frame } from "./the-chemical-conversation/Frame";
import type { ScientificFilm } from "@/lib/cinema";
import { ClockFilm } from "./ClockPrint";
import { RecognitionFilm } from "./RecognitionFilm";
import { ground, membrane, neutrophil, ribbon, signal } from "./DefensePrint";
import s from "./cinema.module.css";

type FilmProps = {
  track: CommentaryTrack; commentary?: CommentaryOptions;
  narration?: string[];
  projection?: { sound: Sound; lines: string[]; advance: () => void };
  study: ScientificFilm["study"]; shots: ScientificFilm["annotations"]; duration: number;
};

export function SilentFilm(props: FilmProps) {
  if (props.narration) return <NarratedFilm {...props} lines={props.narration} />;
  return <Player {...props} />;
}

function NarratedFilm({ lines, ...props }: FilmProps & { lines: string[] }) {
  const sound = useProjectorSound();
  return <>
    <Player {...props} audio={{ sound, lines }} />
    {sound.controls}
  </>;
}

function Player({ shots, duration, study, projection, track, commentary, audio = projection }: FilmProps & {
  audio?: { sound: Sound; lines: string[] };
}) {
  const [enabled, setEnabled] = useState(false);
  const options = commentary ?? { track, enabled, toggle: () => setEnabled(!enabled) };
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(Boolean(projection));
  const ended = time === duration;
  const advance = projection?.advance;
  useEffect(() => {
    if (ended && playing) advance?.();
  }, [ended, playing, advance]);

  useEffect(() => {
    if (!playing || ended) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = (now - previous) / 1000;
      previous = now;
      if (!document.hidden) setTime(t => Math.min(duration, t + delta));
    }, 40);
    const pauseHidden = () => { if (document.hidden) setPlaying(false); };
    document.addEventListener("visibilitychange", pauseHidden);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", pauseHidden);
    };
  }, [playing, ended, duration]);
  function seek(t: number) {
    setPlaying(false);
    setTime(t);
  }
  const index = shots.reduce((n, shot, i) => time >= shot.seconds ? i : n, 0);
  const shot = shots[index];
  const fraction = (time - shot.seconds) / ((shots[index + 1]?.seconds ?? duration) - shot.seconds);
  const progress = (1 - Math.cos(Math.PI * fraction)) / 2;
  const closeUp = index === 1 ? 1 + progress * .6 : 1;
  const running = playing && time < duration;
  return <>
    <small>{audio ? "Original" : "Silent"} · {duration} seconds · {study === "clock" ? "Illustrative curves" : "Illustrated camera study"}</small>
    <svg className={s.reel} viewBox="0 0 960 540" aria-hidden="true">
      {study === "letters" ? <LetterFilm index={index} fraction={fraction} /> :
        study === "conversation" ? <Frame index={index} fraction={fraction} /> :
        study === "insulin" ? <InsulinFilm index={index} progress={progress} /> :
        study === "clock" ? <ClockFilm index={index} fraction={fraction} /> : study === "defense" ? <>
        {ground}
        {index === 2 ? <>
          {signal}
          <g transform={`translate(${progress * 320} 0)`}>{neutrophil}</g>
        </> : <>
          <g transform={`translate(480 305) scale(${closeUp}) translate(-480 ${-305 + (index === 0 ? 210 * (1-progress) : 0)})`}>{membrane}</g>
          <g transform={`translate(480 305) scale(${closeUp}) translate(-480 ${-305 + (index === 0 ? -50 * (1-progress) : 11 * progress)})`}>{ribbon}</g>
        </>}
      </> : <RecognitionFilm index={index} fraction={fraction} />}
      {options.enabled && !running && <FrameMarker point={track.moments[index].point} />}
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
    {audio ? <>
      <ShotSound sound={audio.sound} line={audio.lines[index]} running={running} />
      {audio.sound.captions && <p data-caption="" aria-live={audio.sound.voice ? "off" : "polite"}>
        {audio.lines[index]}
      </p>}
    </> : <p aria-live="polite"><strong>Shot {index + 1}.</strong> {shot.text}</p>}
    <Commentary options={options} index={index} time={time} frozen={!running}
      pause={() => setPlaying(false)} resume={() => {
        if (ended) setTime(0);
        setPlaying(true);
      }} jump={i => seek(track.moments[i].at)} />
    <details>
      <summary>Transcript and shot selection</summary>
      {shots.map(({seconds, text}, i) => <div key={seconds} className={s.cue}>
        <button type="button" aria-label={"Seek to " + seconds + " seconds"} onClick={() => seek(seconds)}>
          0:{String(seconds).padStart(2, "0")}
        </button>
        <p>{audio?.lines[i] ?? text}</p>
      </div>)}
    </details>
  </>;
}
