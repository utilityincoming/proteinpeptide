"use client";

import { useEffect, useState } from "react";
import s from "./theater.module.css";

const scenes = [
  {
    title: "Hold the chain",
    note: "Start near the end of a bacterial message. A tRNA at the P site holds a peptide ending in phenylalanine (Phe). The next codon, GGC, sits in the empty A site.",
    pdb: "4V51",
  },
  {
    title: "Read three bases",
    note: "A tRNA carrying glycine (Gly) pairs its anticodon with GGC. Read the message from 5′ to 3′ and the anticodon above it from 3′ to 5′. Each G faces C and each C faces G.",
    pdb: "1IBM",
  },
  {
    title: "Change hands",
    note: "Glycine’s amino group attacks the linkage holding the peptide to the P-site tRNA. A new bond joins Phe to Gly. The A-site tRNA now holds the chain, but the message has not moved.",
    pdb: "1VY4",
  },
  {
    title: "Advance one codon",
    note: "EF-G helps the ribosome advance. With the ribosome fixed in view, the message and tRNAs shift left. The empty tRNA reaches E and the chain moves from A to P.",
    pdb: "4V7B",
  },
  {
    title: "Recognize a stop",
    note: "The spent tRNA leaves. UAG sits in the A site. In this example a protein, release factor 1 (RF1), recognizes the stop codon. No new amino acid arrives.",
    pdb: "4V7P",
  },
  {
    title: "Release the peptide",
    note: "RF1 promotes hydrolysis of the bond between the chain and the P-site tRNA. The completed peptide is free. The ribosome and its remaining partners can now be recycled.",
    pdb: "4V7P",
  },
];

const last = scenes.length - 1;

function Triplet({ letters, y }: { letters: string; y: number }) {
  return <text y={y} fill="#14251e">
    {letters.split("").map((base, i) => <tspan key={i} x={(i - 1) * 23}>{base}</tspan>)}
  </text>;
}

function Adapter({ x, bases }: { x: number; bases: string }) {
  return <g transform={`translate(${x} 0)`}>
    <path d="M0 231V195Q0 175 20 175H34V151" stroke="#83d5c1" strokeWidth="15" fill="none" strokeLinejoin="round"/>
    <rect x="-42" y="215" width="84" height="32" rx="14" fill="#83d5c1"/>
    <Triplet letters={bases} y={238}/>
    <path d="M-23 249v9M0 249v9M23 249v9" stroke="#83d5c1" strokeWidth="3" strokeDasharray="3 2"/>
  </g>;
}

// In the ribosome's frame the adapters and message travel together.
// These offsets describe endpoints of schematic poses, not measured paths.
function Stage({ frame }: { frame: number }) {
  const shift = frame >= 3 ? -104 : 0;
  const transferred = frame >= 2;
  const released = frame === last;
  const move = (x: number, y = 0) => ({ transform: `translate(${x}px, ${y}px)` });
  return <svg viewBox="0 0 480 352" className={s.stage} aria-hidden="true">
    <path fill="#39463b" d="M45 203C7 145 84 64 152 77Q209 72 251 53C357 11 443 137 381 205Q207 180 45 203"/>
    <path fill="#475344" d="M53 228Q203 187 371 228C390 338 62 338 53 228"/>
    <g fill="#f5eedc" fontSize="18" letterSpacing="2">
      <text x="382" y="33">70S RIBOSOME</text>
    </g>
    {[92,196,300].map((x,i) => <g key={x}>
      <path d={`M${x-48} 193v105`} stroke="#a8b197" strokeDasharray="3 6"/>
      <text x={x} y="334" fill="#faf1da">{["E","P","A"][i]}</text>
    </g>)}
    <path d="M44 276H448" stroke="#efbd73" strokeWidth="4"/>
    <text x="23" y="283" fill="#efbd73">5′</text>
    <text x="459" y="283" fill="#efbd73">3′</text>
    <g className={s.motion} style={move(shift)}>
      {["UUC","GGC","UAG"].map((codon,i) => <g key={codon} transform={`translate(${196+i*104} 276)`}>
        <rect x="-42" y="-16" width="84" height="33" rx="3" fill={i === 2 ? "#efaa93" : "#efbd73"}/>
        <Triplet letters={codon} y={8}/>
      </g>)}
      <g className={s.motion} style={{ ...move(frame >= 4 ? -80 : 0), opacity: frame >= 4 ? 0 : 1 }}>
        <Adapter x={196} bases="AAG"/>
      </g>
      <g className={s.motion} style={{ ...move(frame === 0 ? 92 : 0,-(frame === 0 ? 40 : 0)), opacity: frame === 0 ? 0 : 1 }}>
        <Adapter x={300} bases="CCG"/>
        <g className={s.motion} style={released ? move(24,-49) : move(0)}>
          <circle cx="334" cy="131" r="24" fill="#f9ce82"/>
          <text x="334" y="138" fill="#282017" fontSize="19">Gly</text>
        </g>
      </g>
    </g>
    <g className={s.motion} style={move(shift + (transferred ? 104 : 0) + (released ? 24 : 0), (transferred ? -29 : 0) - (released ? 49 : 0))}>
      <g transform={transferred ? "translate(-39 -1)" : undefined}>
        <path d="M230 131L190 103L153 114L122 96L86 109" fill="none" stroke="#edb872" strokeWidth="6"/>
        {[[190,103],[153,114],[122,96],[86,109]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="12" fill="#df964e"/>)}
        <circle cx="230" cy="131" r="24" fill="#f9ce82"/>
        <text x="230" y="138" fill="#282017" fontSize="19">Phe</text>
      </g>
      {transferred && <path d="M208 143l5 4" stroke="#edb872" strokeWidth="6"/>}
    </g>
    <g className={s.motion} style={{ ...move(frame < 4 ? 96 : 0), opacity: frame < 4 ? 0 : 1 }}>
      <path fill="#efaa93" d="M263 239Q243 205 290 172L251 150Q239 128 266 127C368 123 359 213 334 247Z"/>
      <text x="302" y="221" fill="#2b1814">RF1</text>
    </g>
  </svg>;
}

export function TranslationPlate() {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scene = scenes[frame];

  useEffect(() => {
    if (!playing || frame >= last) return;
    const timer = window.setTimeout(() => {
      setFrame(frame + 1);
      if (frame + 1 === last) setPlaying(false);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [frame, playing]);

  function select(index: number) {
    setPlaying(false);
    setFrame(index);
  }

  return <section id="theater" className={s.theater} aria-labelledby="theater-title">
    <small>Interactive study / 01</small>
    <h2 id="theater-title">Translation theater</h2>
    <p>Watch which tRNA holds the gold chain. Does it change hands before or after the message moves?</p>
    <div className={s.console}>
      <div>
        <Stage frame={frame}/>
        <div className={s.legend}><span>E · Exit</span><span>P · Peptidyl</span><span>A · Aminoacyl</span></div>
        <div className={s.keys} role="group" aria-label="Translation frames">
          {scenes.map((step,i) => <button key={step.title} type="button" aria-label={`Frame ${i+1}, ${step.title}`}
            aria-current={frame === i ? "step" : undefined} onClick={() => select(i)}>0{i+1}</button>)}
        </div>
        <div className={s.keys}>
          <button type="button" onClick={() => select(frame-1)} disabled={!frame}>Previous</button>
          <button type="button" onClick={() => {
            if (frame === last) setFrame(0);
            setPlaying(!playing);
          }}>{playing ? "Pause" : frame === last ? "Replay" : "Play"}</button>
          <button type="button" onClick={() => select(frame+1)} disabled={frame === last}>Next</button>
        </div>
      </div>
      <div className={s.caption}>
        <div aria-live="polite" aria-atomic="true">
          <small>Frame 0{frame+1} / 06</small>
          <h3>{scene.title}</h3>
          <p>{scene.note}</p>
        </div>
        <a href={"https://www.rcsb.org/3d-view/" + scene.pdb}>Related 3D model · {scene.pdb} ↗</a>
      </div>
    </div>
    <p>Green tRNAs pair with the mRNA below. This schematic uses an illustrative sequence and skips intermediate states. Each linked structure captures one experimental state. For example, 1VY4 shows the setup before transfer and 4V7P shows stop recognition.</p>
    <details>
      <summary>Read all six frames and sources</summary>
      <ol>{scenes.map(step => <li key={step.title}><strong>{step.title}. </strong>{step.note} <a href={"https://www.rcsb.org/structure/" + step.pdb}>PDB {step.pdb}</a></li>)}</ol>
      <p><a href="https://www.ncbi.nlm.nih.gov/sites/books/NBK2327/bin/stdcode.pdf">Standard genetic code (PDF)</a> · <a href="https://www.rcsb.org/structure/4V7P">RF1 recognition of UAG</a></p>
    </details>
  </section>;
}
