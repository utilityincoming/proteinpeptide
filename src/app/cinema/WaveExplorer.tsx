"use client";

import Link from "next/link";
import { useState } from "react";
import { WavePlate } from "./WaveFilm";
import s from "./motor.module.css";

export function WaveExplorer() {
  const [linked, setLinked] = useState(true);
  const [phase, setPhase] = useState(25);
  const [markers, setMarkers] = useState(true);
  const offset = phase%50===0 ? "Marks aligned" : phase<50 ? "Lower mark leads" : "Upper mark leads";
  return <section className={s.motor} id="wave" aria-labelledby="wave-title">
    <small>Wave explorer / Film 016</small>
    <h2 id="wave-title">Where does the bend begin?</h2>
    <p>Choose Free sliding and watch the two marks. Switch to Linked bundle at the same phase. Advance half a cycle and see which side carries open rings.</p>
    <div className={s.grid}>
      <svg viewBox="0 0 960 540" role="img" aria-label={linked
        ? "Curved tracks at " + phase + "% of the cycle. " + (markers ? "Open rings represent inactive motors." : "Motor symbols hidden.")
        : "Straight tracks. " + offset}>
        <WavePlate linked={linked} phase={phase/100} markers={markers} />
      </svg>
      <div>
        <div role="group" aria-label="Constraint">
          <button type="button" aria-pressed={!linked} onClick={() => setLinked(false)}>Free sliding</button>
          <button type="button" aria-pressed={linked} onClick={() => setLinked(true)}>Linked bundle</button>
        </div>
        <label>Cycle phase
          <input type="range" min="0" max="100" value={phase} onChange={e => setPhase(Number(e.target.value))}
            aria-valuetext={phase + "% of one cycle"} style={{ display: "block", width: "100%", minHeight: 44, accentColor: "#153f40" }} />
        </label>
        <output>{phase}% · {linked ? "Constrained bending" : offset}</output>
        <div role="group" aria-label="Compare phases">
          <button type="button" onClick={() => setPhase((phase+50)%100)}>Half cycle →</button>
          <button type="button" onClick={() => setPhase(25)}>Reset phase</button>
        </div>
        {linked && <label><input type="checkbox" checked={markers} onChange={e => setMarkers(e.target.checked)} /> Show motor states</label>}
        <p>{linked ? "Filled dots represent active motors. Open rings represent a smaller inactive group. Compare opposite bends." : "The marks separate as the two tracks slide. The fixed line gives you a reference."}</p>
      </div>
    </div>
    <p><strong>1971 · Watch the slide.</strong> <a href="https://pubmed.ncbi.nlm.nih.gov/5289252/">Summers and Gibbons</a> saw groups of doublets slide apart in disrupted flagella. The explorer repeats the slide in both directions so you can compare the geometry.</p>
    <p><strong>2018 · Look for a pause.</strong> <a href="https://pubmed.ncbi.nlm.nih.gov/29700238/">Lin and Nicastro</a> used cryo-electron tomography to map dynein shapes in sea urchin flagella. Most motors appeared active. The inactive minority changed sides with bend direction, suggesting that selective inhibition could unbalance the forces.</p>
    <p>The slider controls a drawn cycle. The shape, spacing and number of rings illustrate the idea without estimating motor counts, speeds or forces.</p>
    <p><a href="#model-7KZM">Inspect the algal motor →</a> · <Link href="/cinema/classroom#field">Two fields, 1971 →</Link></p>
  </section>;
}
