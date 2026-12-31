"use client";

import Link from "next/link";
import { useState } from "react";
import { Trap } from "./ForceFilm";
import s from "./motor.module.css";

const phases = ["Approach", "Bind", "Pull"];

export function ForceExplorer() {
  const [fixed, setFixed] = useState(false);
  const [phase, setPhase] = useState(0);
  const result = phase < 2 ? ["The head is free.", "The head grips actin."][phase]
    : fixed ? "Mean force · 3–4 pN" : "Mean displacement · 11 nm";
  return <section className={s.motor} id="force" aria-labelledby="force-title">
    <small>Force explorer / Film 015</small>
    <h2 id="force-title">Can you see a pull?</h2>
    <p>Two laser traps hold beads at the ends of an actin filament. Follow the left bead against its dashed starting line. Select Pull, then switch conditions.</p>
    <div className={s.grid}>
      <svg viewBox="0 0 960 540" role="img" aria-label={phase < 2 ? result : fixed
        ? "Opposing forces hold the filament nearly still as the lever bends."
        : "Both beads move right with the filament as the lever swings."}>
        <rect width="960" height="540" fill="#210f19" />
        <Trap fixed={fixed} pull={Number(phase===2)} gap={phase===0 ? 54 : 0} />
      </svg>
      <div>
        <div role="group" aria-label="Load condition">
          <button type="button" aria-pressed={!fixed} onClick={() => setFixed(false)}>Low load</button>
          <button type="button" aria-pressed={fixed} onClick={() => setFixed(true)}>Isometric</button>
        </div>
        <div role="group" aria-label="Power stroke">
          {phases.map((name,i) => <button key={name} type="button" aria-pressed={phase===i} onClick={() => setPhase(i)}>{name}</button>)}
        </div>
        <output>{result}</output>
        {fixed ? <p>Feedback opposes the pull and limits movement. At the pull, the ivory arrow shows the force on actin and the blue arrow shows the opposing force.</p> :
          <p>Under low load, actin can slide. The distance between the bead’s starting position and its landing is a displacement.</p>}
      </div>
    </div>
    <p><strong>Two measurements.</strong> <a href="https://pubmed.ncbi.nlm.nih.gov/8139653/">Finer and colleagues</a> reported average steps of 11 nanometers under low load and average force transients of 3–4 piconewtons under isometric conditions. These are separate results from the 1994 study. The drawings exaggerate motion and show no measured time course.</p>
    <h3>Walk, turn, pull</h3>
    <p>What you attach to a protein changes what you can learn about its motion.</p>
    <ul>
      <li><Link href="/cinema/eight-nanometers#motor">013 · Kinesin walks</Link> — a dye on one head reveals alternating jumps and pauses in nanometers.</li>
      <li><Link href="/cinema/the-turning-point#rotor">014 · F₁ turns</Link> — a fluorescent filament makes rotation visible in degrees.</li>
      <li><a href="#model-5H53">015 · Myosin pulls</a> — trapped beads reveal a force in piconewtons even when movement is hard to see.</li>
    </ul>
    <p><Link href="/cinema#projection">Screen the motor trilogy →</Link> · <Link href="/cinema/classroom#motion">Compare the experiments →</Link></p>
  </section>;
}
