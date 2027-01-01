"use client";

import { FrameFilm } from "./FrameFilm";
import { RotorFilm } from "./RotorFilm";
import { ForceFilm } from "./ForceFilm";
import { WaveFilm } from "./WaveFilm";
import { FinalScore } from "./FinalScore";
import { AudienceFilm } from "./AudienceFilm";
import { MotorFilm } from "./MotorFilm";
import { FadeFilm } from "./FadeFilm";
import { SilenceFilm } from "./SilenceFilm";
import { Decay } from "./Decay";
import { Trace } from "./Trace";
import { RelayFilm } from "./RelayFilm";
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
  projection?: { paired?: boolean; sound: Sound; lines: string[]; advance: () => void };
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
      {study === "photon" ? <AudienceFilm index={index} fraction={fraction} /> :
      study === "wave" ? <WaveFilm index={index} fraction={fraction} /> :
      study === "force" ? <ForceFilm index={index} fraction={fraction} /> :
      study === "rotor" ? <RotorFilm index={index} fraction={fraction} /> :
      study === "motor" ? <MotorFilm index={index} fraction={fraction} /> :
      study === "frame" ? <FrameFilm index={index} fraction={fraction} /> :
        study === "fade" ? <FadeFilm index={index} fraction={fraction} /> :
        study === "silence" ? <SilenceFilm index={index} fraction={fraction} /> :
        study === "relay" ? <RelayFilm index={index} fraction={fraction} /> :
        study === "letters" ? <LetterFilm index={index} fraction={fraction} /> :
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
    {study === "photon" && <FinalScore time={time} running={running} voice={Boolean(audio?.sound.voice)} />}
    {audio ? <>
      <ShotSound sound={audio.sound} line={audio.lines[index]} running={running} />
      {audio.sound.captions && <p data-caption="" aria-live={audio.sound.voice ? "off" : "polite"}>
        {audio.lines[index]}
      </p>}
    </> : <p aria-live="polite"><strong>Shot {index + 1}.</strong> {shot.text}</p>}
    {study === "photon" && ended && !projection && <a href="#credits">Closing credits ↓</a>}
    {study === "silence" && !projection && <Decay fraction={time/duration} />}
    {projection?.paired && <div className={s.comparison}>
      <small>Signal &amp; Silence · Illustrative cAMP levels</small>
      <Trace input={3} rate={2} progress={(study === "silence" ? 1 : 0) + time/duration} />
      <p>Amber clears twice as fast as dashed silver at the same level. The source stops at the cut.</p>
    </div>}
    {study === "relay" && !projection && <RelayExplorer time={time} seek={seek} />}
    <Commentary options={options} index={index} time={time} frozen={!running}
      pause={() => setPlaying(false)} resume={() => {
        if (ended) setTime(0);
        setPlaying(true);
      }} jump={i => seek(track.moments[i].at)} />
    <details>
      <summary>Transcript and shot selection</summary>
      {shots.map(({seconds, text}, i) => <div key={seconds} className={s.cue}>
        <button type="button" aria-label={"Seek to " + seconds + " seconds"} onClick={() => seek(seconds)}>
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
        </button>
        <p>{audio?.lines[i] ?? text}</p>
      </div>)}
    </details>
  </>;
}

const stops = [
  { at: 0, name: "V2 receptor", note: "Vasopressin binds outside the cell. Follow the seven helices down to Gs on the inside.", model: "7KH0" },
  { at: 4, name: "Gs", note: "The receptor helps Gαs release GDP. GTP takes its place. The receptor complex captures an intermediate in this exchange.", model: "7KH0" },
  { at: 8, name: "Cyclase", note: "The view turns toward the membrane. Gαs stimulates adenylyl cyclase. Find the contact between them in the crystal.", model: "1AZS" },
  { at: 12, name: "Cyclic AMP", note: "Each amber circle represents a new messenger made from ATP. Repeated turnover explains the burst. The crystal alone cannot tell us its size.", model: "1AZS" },
  { at: 16, name: "Binding sites", note: "Look for two sites on one regulatory subunit of protein kinase A. Each can hold a cyclic AMP molecule.", model: "1RGS" },
  { at: 20, name: "PKA activity", note: "Binding relieves inhibition of the kinase. The film suggests this with a turn of the contours. The crystal contains only the regulatory fragment.", model: "1RGS" },
];

function RelayExplorer({ time, seek }: { time: number; seek: (seconds: number) => void }) {
  const current = stops.reduce((active, stop) => time >= stop.at ? stop : active);
  return <div id="pathway" className={s.pathway} role="group" aria-label="Explore the signal">
    <small>Explore the signal · Select a stop to pause</small>
    <div>{stops.map(stop => <button key={stop.at} type="button" aria-pressed={current === stop}
      onClick={() => seek(stop.at)}>{stop.name}</button>)}</div>
    <p>{current.note}{" "}
      <a href={current.model === "7KH0" ? "/cinema/the-chemical-conversation#model-7KH0" : "#model-" + current.model}>
        PDB {current.model} ↓
      </a>
    </p>
  </div>;
}
