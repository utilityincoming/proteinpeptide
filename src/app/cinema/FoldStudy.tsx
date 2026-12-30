"use client";

import { useState } from "react";
import s from "./fold.module.css";

const sequence = "LSDEDFKAVFGMTRSAFANLPLWKQQHLKKEKGLF";

// Chiu et al. (2005), Table 3. HP35 numbering, not full headpiece numbering.
const core = [
  { position: 6, contacts: [10,14,17], accessible: "2.5", clue: "F6 and F17 sit eleven sequence positions apart. The fold puts their rings almost perpendicular to one another." },
  { position: 10, contacts: [6,9,17,29,32,34], accessible: "7.6", clue: "Look across to L34. Its contact with F10 connects the first helix to a residue near the end of the chain." },
  { position: 17, contacts: [6,10,12,20,25,28,29], accessible: "2.1", clue: "F17 touches both phenylalanines on helix I. Of the three highlighted residues, it has the least surface exposed to solvent." },
];

function label(position: number) {
  return sequence[position-1] + position;
}

function point(position: number) {
  // Leave a gap between the two termini. Round to keep server and browser markup identical.
  const angle = (position * 10 - 90) * Math.PI / 180;
  return [Math.round(220 + 178*Math.cos(angle)), Math.round(220 + 178*Math.sin(angle))];
}

export function FoldStudy() {
  const [selected, select] = useState(core[0]);
  const [x,y] = point(selected.position);
  return <section id="fold" aria-labelledby="fold-title" className={s.study}>
    <small>Interactive study / HP35</small>
    <h2 id="fold-title">Eleven steps apart.</h2>
    <p>Read the sequence clockwise from leucine 1 to phenylalanine 35. Choose a core phenylalanine to see which side chains sit within 4 Å of it in the published contact table.</p>
    <div className={s.panel}>
      <svg viewBox="0 0 440 440" aria-hidden="true" className={s.wheel}>
        <circle cx="220" cy="220" r="178" fill="none" stroke="#769194" strokeWidth="2" strokeDasharray="1056 64" transform="rotate(-80 220 220)" />
        {selected.contacts.map(n => {
          const [a,b] = point(n);
          return <path key={n} d={`M${x} ${y} Q220 220 ${a} ${b}`} fill="none" stroke="#80d9cf" strokeWidth="2"/>;
        })}
        {Array.from(sequence, (letter,i) => {
          const n = i+1;
          const [a,b] = point(n);
          const active = n === selected.position;
          const near = selected.contacts.includes(n);
          return <g key={n} transform={`translate(${a} ${b})`}>
            <circle r="14" fill={active ? "#ffc17e" : near ? "#80d9cf" : "#253945"} />
            <text textAnchor="middle" y="6" fontSize="19" fill={active || near ? "#101f29" : "#fcf8e9"}>{letter}</text>
            {(n === 1 || n === 35 || near || active) && <text x={(a-220)*.15} y={(b-220)*.15+5} fontSize="16" fill="#fff5df" textAnchor="middle">{n}</text>}
          </g>;
        })}
      </svg>
      <div className={s.notes}>
        <div role="group" aria-label="Core phenylalanine" className={s.choices}>
          {core.map(row => <button type="button" key={row.position} aria-pressed={selected === row} onClick={() => select(row)}>{label(row.position)}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p><strong>{label(selected.position)} contacts</strong><br/>{selected.contacts.map(label).join(" · ")}</p>
          <p>{selected.clue}</p>
          <p>Solvent accessibility · {selected.accessible}%</p>
        </div>
        <a href="https://www.rcsb.org/3d-view/1YRF">Rotate the crystal model ↗</a>
      </div>
    </div>
    <p>The circle follows sequence order. Its open ends mark a linear chain. Arcs indicate contacts, not bonds or measured distances on this page.</p>
    <details>
      <summary>Read the sequence and all contacts</summary>
      <p>HP35 · <code>{sequence}</code></p>
      {core.map(row => <p key={row.position}><strong>{label(row.position)}</strong> · {row.contacts.map(label).join(", ")} · {row.accessible}% solvent accessibility</p>)}
      <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1140446/">Chiu et al. · Table 3 ↗</a>
    </details>
  </section>;
}
