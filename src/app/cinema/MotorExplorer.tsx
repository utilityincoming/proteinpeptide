"use client";

import Link from "next/link";
import { useState } from "react";
import { landing, repeatNm } from "@/lib/kinesin";
import { MotorDiagram } from "./MotorDiagram";
import s from "./motor.module.css";

export function MotorExplorer() {
  const [step, setStep] = useState(0);
  const [inchworm, setInchworm] = useState(false);
  const [center, setCenter] = useState(false);
  const distance = (n: number) => {
    const pos = landing(n, inchworm);
    return (center ? pos.center - .5 : pos.a) * repeatNm;
  };
  const total = distance(step);
  return <section id="motor" className={s.motor} aria-labelledby="motor-title">
    <small>Motor explorer / Film 013</small>
    <h2 id="motor-title">How far is a step?</h2>
    <p>Advance once. Change the point you track. Now change the walk. Which measurement gives the game away?</p>
    <div className={s.grid}>
      <svg viewBox="0 0 960 540" role="img" aria-label={`Step ${step}. Head ${!inchworm && step%2 ? "A" : "B"} leads. White dot marks the midpoint.`}>
        <MotorDiagram step={step} inchworm={inchworm} center={center} />
      </svg>
      <div>
        <div role="group" aria-label="Walk">
          <button type="button" aria-pressed={!inchworm} onClick={() => setInchworm(false)}>Hand-over-hand</button>
          <button type="button" aria-pressed={inchworm} onClick={() => setInchworm(true)}>Inchworm</button>
        </div>
        <div role="group" aria-label="Track">
          <button type="button" aria-pressed={!center} onClick={() => setCenter(false)}>Head A</button>
          <button type="button" aria-pressed={center} onClick={() => setCenter(true)}>Motor center</button>
        </div>
        <output>Step {step} of 6 · {(total-distance(Math.max(0,step-1))).toFixed(1)} nm this step · {total.toFixed(1)} nm total</output>
        <div role="group" aria-label="Landing">
          <button type="button" disabled={!step} onClick={() => setStep(step-1)}>← Back</button>
          <button type="button" disabled={step===6} onClick={() => setStep(step+1)}>Step forward →</button>
          <button type="button" disabled={!step} onClick={() => setStep(0)}>Reset</button>
        </div>
      </div>
    </div>
    <p><strong>Model.</strong> The white dot sits halfway between the heads. Each turn moves it 8.3 nm in either walk. In the inchworm hypothesis B always leads. Trading places instead gives A a 16.6 nm jump followed by a pause.</p>
    <p><strong>Experiment.</strong> <a href="https://pubmed.ncbi.nlm.nih.gov/14684828/">Yildiz and colleagues</a> measured jumps of 17.3 ± 3.3 nm for a labeled head. The waiting times support alternating jumps and pauses, favoring hand-over-hand motion. <a href="#model-3J8Y">Inspect the foothold ↓</a></p>
    <p><Link href="/cinema/the-turning-point#rotor">Trade the ruler for a dial · Explore Film 014 →</Link></p>
  </section>;
}
