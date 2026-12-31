"use client";

import { useState } from "react";
import { layers } from "@/lib/cinema-lens";
import { Filmstrip } from "./FrameFilm";
import s from "./cinema.module.css";

export function EvidenceLens() {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const layer = layers[index];
  return <section id="lens" className={s.lens}>
    <small>Volume II / Evidence Lens</small>
    <h2>What fills the gap?</h2>
    <div className={s.partners} role="group" aria-label="Evidence Lens">
      {layers.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === index}
        onClick={() => setIndex(i)}>{name}</button>)}
    </div>
    <svg viewBox="0 0 960 540" className="block w-full h-auto" role="img"
      aria-label={["V2 with Gs and V2 with arrestin, separated by a blank frame", "Dotted line suggesting a possible link", "Amber light positioned along the proposed link"][index]}>
      <Filmstrip connection={Number(index > 0)} light={Number(index === 2)} position={position/100} heading={layer.name.toUpperCase()} />
    </svg>
    {index === 2 && <label>Editor’s timing · {position}% of the cut
      <input type="range" min="0" max="100" value={position} onChange={e => setPosition(e.currentTarget.valueAsNumber)} />
    </label>}
    <div aria-live="polite"><p>{layer.note}</p><p><em>{layer.question}</em></p>
      <div className={s.controls}>{layer.sources.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</div>
    </div>
    <a download href="/cinema-archives/volume-ii-evidence.txt">Download the evidence guide (TXT) ↓</a>
  </section>;
}
