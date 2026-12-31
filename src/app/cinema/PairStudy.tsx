"use client";

import { useState } from "react";
import { differences, pair, positions } from "@/lib/peptide-pair";
import s from "./pair.module.css";

const names: Record<string, string> = {
  C: "Cysteine", Y: "Tyrosine", I: "Isoleucine", F: "Phenylalanine", Q: "Glutamine",
  N: "Asparagine", P: "Proline", L: "Leucine", R: "Arginine", G: "Glycine",
};

export function PairStudy() {
  const [selected, select] = useState(differences[0].n);
  const { a, b, different } = positions[selected-1];
  return <section id="compare" className={s.study}>
    <small>Sequence study / Film 008</small>
    <h2>One loop, two changes</h2>
    <p>Choose a column to read both mature peptides at the same position. The filled circles mark the two differences.</p>
    <div className={s.sheet}>
      <div className={s.legend}>{pair.map(p => <span key={p.name} style={{color:p.color}}>{p.name}</span>)}</div>
      <div className={s.columns} role="group" aria-label="Compare residue positions">
        {positions.map(p => <button key={p.n} aria-pressed={selected === p.n}
          aria-label={"Position " + p.n + ", oxytocin " + names[p.a] + ", vasopressin " + names[p.b]}
          onClick={() => select(p.n)} data-change={p.different}>
          <span>{p.n}</span>
          {pair.map(peptide => <b key={peptide.name} style={{borderColor: peptide.color,
            backgroundColor: p.different ? peptide.color : undefined}}>{peptide.sequence[p.n-1]}</b>)}
        </button>)}
      </div>
      <div className={s.bridge}>1 — S–S — 6</div>
      <div role="status" aria-atomic="true">
        <strong>{selected} / {different ? names[a] + " and " + names[b] : names[a] + " in both"}</strong>
        <p>{selected === 3 ? "Inside the loop, both side chains are hydrophobic. Phenylalanine adds an aromatic ring where isoleucine has a branched side chain."
          : selected === 8 ? "On the tail, leucine has a nonpolar side chain. Arginine carries a positive charge at physiological pH."
          : selected === 1 || selected === 6 ? "A disulfide bridge links cysteines 1 and 6 in each hormone."
          : selected === 9 ? "Both peptides end in an amidated glycine. The single letter G leaves that modification implicit."
          : selected < 6 ? "This shared residue lies inside the disulfide loop." : "This shared residue begins the tail just beyond the bridge."}</p>
      </div>
    </div>
    <div className={s.links}>
      {pair.map(p => <a key={p.pdb} href={"#model-" + p.pdb}>{p.name} · {p.pdb} ↓</a>)}
    </div>
    <p>Both the peptide and the receptor change between these structures. Measuring selectivity takes comparable binding data for each peptide at each receptor.</p>
  </section>;
}
