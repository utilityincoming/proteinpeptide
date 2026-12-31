"use client";

import { useEffect, useState } from "react";
import type { LensCard } from "@/lib/cinema-cuts";
import { LensPlate } from "./LensPlate";
import s from "./lens.module.css";

export function EvidenceLens({ card, studio = false }: { card: LensCard; studio?: boolean }) {
  const [index, setIndex] = useState(0);
  const [bare, setBare] = useState(false);
  const [position, setPosition] = useState(50);
  const [reverse, setReverse] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const view = card.views[index];
  const end = reverse ? 0 : 100;
  const running = playing && position !== end;

  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => {
      if (document.hidden) return;
      setPosition(p => Math.min(100, Math.max(0, p + (reverse ? -speed : speed))));
    }, 50);
    return () => clearInterval(tick);
  }, [running, reverse, speed]);

  function choose(level: number, evidenceOnly = false) {
    setPlaying(false);
    setIndex(level);
    setBare(evidenceOnly);
  }

  return <section id="lens" className={s.lens} aria-labelledby="lens-question">
    <div className={s.top}>Evidence Lens / Film {card.number}</div>
    <h2 id="lens-question">{card.question}</h2>
    <div className={s.tabs} role="group" aria-label="Evidence Lens">
      {card.views.map(({ name }, i) => <button type="button" key={name} aria-pressed={index === i}
        onClick={() => choose(i)}>{name}</button>)}
    </div>
    <div className={s.plate}>
      <div className={s.picture} aria-hidden={bare}>
        <figure>
        <LensPlate card={card} level={index} position={position} />
        <figcaption>Diagram · {card.subject}</figcaption>
        </figure>
      </div>
      {index === 2 && <div className={s.edit}>
        <label>Editor’s timing · {Math.round(position)}% of the cut
          <input type="range" min="0" max="100" step="0.5" value={position}
            onChange={e => { setPlaying(false); setPosition(e.currentTarget.valueAsNumber); }} />
        </label>
        <div className={s.row}>
          <button type="button" onClick={() => {
            if (position === end) setPosition(100-end);
            setPlaying(!running);
          }}>{running ? "Pause edit" : "Play edit"}</button>
          <button type="button" aria-pressed={reverse} onClick={() => {
            setPlaying(running);
            setReverse(!reverse);
          }}>Reverse</button>
          <label>Speed <select value={speed} onChange={e => setSpeed(Number(e.target.value))}>
            {[.5,1,2].map(n => <option key={n} value={n}>{n}×</option>)}
          </select></label>
        </div>
        <p>Timing and direction change this diagram only. The film and measurements stay fixed.</p>
      </div>}
      <div className={s.note} aria-live="polite">
        <strong>{bare ? "Source record" : view.name}</strong>
        <p>{view.note}</p>
        {!bare && view.question && <p><em>{view.question}</em></p>}
        <div className={s.refs}>{view.sources.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</div>
      </div>
    </div>
    <div className={s.row}>
      <button type="button" aria-pressed={bare} onClick={() => choose(0,!bare)}>
        {bare ? "Restore diagram" : "Show only what we know"}
      </button>
      <a download href={"/cinema-archives/" + card.slug + "-evidence.txt"}>Evidence card (TXT) ↓</a>
      <a href={studio ? "/cinema/" + card.slug + "#screen" : "/cinema/cutting-room#film-" + card.number}>
        {studio ? "Screen film →" : "The Cutting Room →"}
      </a>
    </div>
    {card.study === "frame" && <a download href="/cinema-archives/volume-ii-evidence.txt">Volume II evidence guide (TXT) ↓</a>}
  </section>;
}

export function CuttingRoom({ cards }: { cards: LensCard[] }) {
  const [card, setCard] = useState(cards[0]);
  useEffect(() => {
    const sync = () => setCard(cards.find(c => "#film-" + c.number === location.hash) ?? cards[0]);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [cards]);
  return <>
    <nav className={s.pick} aria-label="Choose a film">
      {cards.map(c => <a key={c.slug} id={"film-" + c.number} href={"#film-" + c.number}
        title={c.title} aria-label={c.number + " · " + c.title} aria-current={card === c ? "location" : undefined}>
        {c.number}
      </a>)}
    </nav>
    <p aria-live="polite">{card.number} · {card.title}</p>
    <EvidenceLens key={card.slug} card={card} studio />
  </>;
}
