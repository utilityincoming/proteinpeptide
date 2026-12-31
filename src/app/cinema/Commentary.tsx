"use client";

import type { CommentaryTrack } from "@/lib/cinema-commentary";
import s from "./commentary.module.css";

export type CommentaryOptions = {
  track: CommentaryTrack;
  enabled: boolean;
  toggle: () => void;
};

function stamp(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export function FrameMarker({ point }: { point?: number[] }) {
  if (!point) return null;
  return <g data-frame-marker="" fill="none" strokeWidth="4" transform={`translate(${point[0]} ${point[1]})`}>
    <circle r="45" stroke="#101412" strokeWidth="8" />
    <circle r="45" stroke="#fff4cf" />
    <path d="M-58 0h23M35 0h23M0 -58v23M0 35v23" stroke="#fff4cf" />
  </g>;
}

export function Commentary({ options, index, time, frozen, pause, resume, jump, available = true }: {
  options: CommentaryOptions; index: number; time: number; frozen: boolean; available?: boolean;
  pause: () => void; resume: () => void; jump: (index: number) => void;
}) {
  const { enabled, toggle, track } = options;
  const cue = track.moments[index];
  return <div className={s.panel} data-commentary="">
    <div className={s.bar}>
      <button type="button" aria-expanded={enabled} onClick={toggle}>Director’s commentary {enabled ? "−" : "+"}</button>
      {enabled && available && <button type="button" onClick={frozen ? resume : pause}>
        {frozen ? "Resume film" : "Freeze frame"}
      </button>}
    </div>
    {enabled && <>
      {!available && <p>Frame controls require a ready archive player. Select a cue to read its note without moving the film.</p>}
      <div className={s.cues} role="group" aria-label="Annotated frames">
        {track.moments.map((moment, i) => <button type="button" key={moment.title}
          aria-pressed={index === i} onClick={() => jump(i)}>
          {track.relative ? ["Opening", "Middle", "Final third"][i] : stamp(moment.at)}
        </button>)}
      </div>
      <div className={s.note} aria-live="polite">
        <small>{available && frozen ? "Still · " + stamp(time) : "Commentary"} / {cue.title}</small>
        <p className={s.direction}>{cue.direction}</p>
        <p>{cue.note}</p>
      </div>
      <div className={s.evidence}>
        <small>Structural comparison · {cue.pdb}</small>
        <p>{cue.evidence}</p>
        <div className={s.bar}>
          <a href={"https://www.rcsb.org/structure/" + cue.pdb} target="_blank" rel="noreferrer">PDB {cue.pdb} ↗</a>
          <a href={"https://www.rcsb.org/3d-view/" + cue.pdb} target="_blank" rel="noreferrer">Rotate in 3D ↗</a>
          {cue.source && <a href={cue.source} target="_blank" rel="noreferrer">Scene source ↗</a>}
        </div>
      </div>
    </>}
  </div>;
}
