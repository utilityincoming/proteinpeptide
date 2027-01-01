"use client";

import { useState } from "react";
import { Helices, Iris, Pocket } from "./AudienceFilm";
import s from "./finale.module.css";

const steps = [
  ["Chain", "A chain of 348 residues", "The ribosome joins amino acids by peptide bonds. Seven helical segments cross the membrane. A gold band marks helix seven, home to lysine 296."],
  ["Tether", "Two kinds of bond", "Follow the gold side chain down from the backbone. Its nitrogen forms a Schiff base with 11-cis-retinal. Retinal is a vitamin A derivative, separate from the amino acids in the chain."],
  ["Photon", "A change of geometry", "A photon absorbed by retinal changes the geometry at its C11=C12 double bond. Retinal takes the all-trans form. The peptide bonds hold as the receptor changes shape."],
  ["Signal", "A channel closes", "Activated rhodopsin activates transducin, which activates a phosphodiesterase. Cyclic GMP falls, channels close and the rod hyperpolarizes. It releases less glutamate."],
  ["Vision", "An image takes a crowd", "Retinal circuits process changes in transmitter release. Ganglion cells send signals along the optic nerve to the brain. A single photon can start a response in a rod. An image draws on many cells."],
] as const;

export function OnePhoton() {
  const [i, select] = useState(0);
  const [,title,note] = steps[i];
  return <section className={s.explorer} id="photon" aria-labelledby="one-photon">
    <small>Interactive study / The final reel</small>
    <h2 id="one-photon">One Photon</h2>
    <p>Two bonds hold this story together. Follow the chain to residue 296, then switch between Tether and Photon to see what changes.</p>
    <div role="group" aria-label="Journey of a photon" className={s.steps}>
      {steps.map(([name],j) => <button key={name} type="button" aria-pressed={i===j} onClick={() => select(j)}>{name}</button>)}
    </div>
    <div className={s.study}>
      <svg viewBox="0 0 960 540" role="img" aria-label={title + " · schematic"} fill="#fff0d5" fontFamily="monospace" textAnchor="middle">
        <rect width="960" height="540" fill="#06070c" />
        {i===0 ? <Helices t={1} /> : i<=2 ? <Pocket light={i-1} /> : i===3 ?
          ["Rhodopsin → transducin","Phosphodiesterase active","Less cyclic GMP","Channels close","Less glutamate released"].map((line,j) =>
            <text key={line} x="480" y={93+j*94} fontSize="43" fill={j===4 ? "#ffc371" : "#fff0d5"}>{line}</text>) :
          <g transform="translate(480 270)"><Iris /></g>}
      </svg>
      <div aria-live="polite" aria-atomic="true">
        <small>0{i+1} / 05</small>
        <h3>{title}</h3>
        <p>{note}</p>
        <a href={i<2 ? "#model-1F88" : i===2 ? "#model-3PXO" : "#sources"}>{i<2 ? "Dark state · 1F88" : i===2 ? "Active state · 3PXO" : "Follow the evidence"} ↓</a>
      </div>
    </div>
    <p>The diagram simplifies the carbon chain and shows a selection of bonds. The two protein structures come from independent experiments.</p>
  </section>;
}
