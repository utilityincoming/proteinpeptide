"use client";

import { useState } from "react";
import { Partners } from "./FadeFilm";
import s from "./cinema.module.css";

const views = [
  { name: "Side by side", id: undefined, note: "Keep the copper hormone and teal receptor in view. Compare the partners beneath the membrane. These drawings align two separate experiments." },
  { name: "Gs", id: "7KH0", note: "Look for the blue projection reaching into V2. It represents the end of the Gαs helix. Rotate the model to see the contact from the side." },
  { name: "β-arrestin 1", id: "7R0C", note: "Follow the teal tail across the violet partner. Gold marks indicate phosphorylation schematically. In the structure, the tail contacts one lobe of arrestin while the receptor loops meet its surface." },
] as const;

export function PartnerStudy() {
  const [view, select] = useState<(typeof views)[number]>(views[0]);
  return <section id="partners">
    <small>Comparative study / V2 receptor</small>
    <h2>One receptor, two partners</h2>
    <div role="group" aria-label="Receptor views" className={s.partners}>
      {views.map(v => <button type="button" key={v.name} aria-pressed={v === view} onClick={() => select(v)}>{v.name}</button>)}
    </div>
    <svg className="block w-full h-auto" viewBox={view.id ? "200 0 560 540" : "0 0 960 540"} role="img"
      aria-label={"V2 receptor interface schematic · " + view.name}>
      <Partners selected={view.id} />
    </svg>
    <div aria-live="polite">
      <p>{view.note}</p>
      {view.id && <p><a href={"#model-" + view.id}>PDB {view.id} · Evidence ↓</a>{" · "}
        <a href={"https://www.rcsb.org/3d-view/" + view.id} target="_blank" rel="noreferrer">Rotate in 3D ↗</a></p>}
    </div>
    <details>
      <summary>Can a structure tell us where signaling persists?</summary>
      <p>These snapshots show binding partners. To locate activity, a <a href="https://pubmed.ncbi.nlm.nih.gov/37855711/">2023 study</a> measured G protein activation at endosomes.</p>
      <p>A <a href="https://pubmed.ncbi.nlm.nih.gov/40136046/">2025 study</a> asked whether uptake was necessary. In that system, sustained signaling could occur without arrestin-mediated uptake. A long signal alone cannot tell us its address.</p>
    </details>
  </section>;
}
