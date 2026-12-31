"use client";

import Link from "next/link";
import { useState } from "react";
import { Crown } from "./RotorFilm";
import s from "./motor.module.css";

export function RotorExplorer() {
  const [probe, setProbe] = useState(false);
  const [step, setStep] = useState(0);
  const angle = step*120;
  const direction = probe ? "counterclockwise" : "clockwise";
  return <section className={s.motor} id="rotor" aria-labelledby="rotor-title">
    <small>Rotary explorer / Film 014</small>
    <h2 id="rotor-title">Who turns whom?</h2>
    <p>Look down the shaft from the membrane side. Advance one third of a turn, then switch experiments without changing the distance traveled.</p>
    <div className={s.grid}>
      <svg viewBox="0 0 760 540" role="img" aria-label={`${probe ? "Actin filament" : "Shaft"} at ${angle} degrees ${direction} from the top`}>
        <rect width="760" height="540" fill="#07152e" />
        <g transform="translate(380 270)"><Crown angle={probe ? -angle : angle} probe={probe} /></g>
      </svg>
      <div>
        <div role="group" aria-label="Energy source">
          <button type="button" aria-pressed={!probe} onClick={() => setProbe(false)}>ATP synthesis</button>
          <button type="button" aria-pressed={probe} onClick={() => setProbe(true)}>1997 experiment</button>
        </div>
        <output>{angle}° {direction} · {step} of 3 · {probe ? "ATP spent" : "ATP made"}</output>
        <div role="group" aria-label="Rotation">
          <button type="button" disabled={!step} onClick={() => setStep(step-1)}>← Back</button>
          <button type="button" disabled={step===3} onClick={() => setStep(step+1)}>Turn 120° →</button>
          <button type="button" disabled={!step} onClick={() => setStep(0)}>Reset</button>
        </div>
        {probe ? <p>Isolated F₁ breaks down ATP. The shaft carries a fluorescent actin filament around with it. There is no membrane here.</p> :
          <p>Proton flow through Fₒ drives the shaft. The three catalytic sites in F₁ take turns combining ADP and inorganic phosphate to make ATP.</p>}
      </div>
    </div>
    <p><strong>Why thirds?</strong> The <a href="https://pubmed.ncbi.nlm.nih.gov/9069291/">1997 experiment</a> revealed rotation. The <a href="https://pubmed.ncbi.nlm.nih.gov/9657145/">1998 study</a> resolved 120° steps during ATP hydrolysis. We use the same three angles to compare both directions. Real motors also make smaller movements.</p>
    <p><strong>Compare Film 013.</strong> A dye on kinesin reveals distance along a track. A filament on F₁ reveals an angle. After a full turn the filament is back where it started. What would two snapshots miss?</p>
    <p><Link href="/cinema/eight-nanometers#motor">Track kinesin →</Link> · <Link href="/cinema/classroom#motors">A step and a turn →</Link> · <a href="#model-6OQR">Inspect the motor ↓</a></p>
  </section>;
}
