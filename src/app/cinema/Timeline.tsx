"use client";

import Link from "next/link";
import { useState } from "react";
import type { milestones } from "@/lib/cinema";
import s from "./volume.module.css";

export function Timeline({ events }: { events: typeof milestones }) {
  const [selected, select] = useState(0);
  const current = events[selected];
  return <section id="timeline" className={s.timeline} aria-labelledby="timeline-title">
    <small>Volumes I &amp; II / Research and film history</small>
    <h2 id="timeline-title">Scientific timeline</h2>
    <fieldset className={s.years}>
      <legend>Choose a year to explore the evidence behind a film.</legend>
      {events.map(({ year, study }, i) => <label key={year} data-study={study}>
        <input type="radio" name="milestone" checked={i === selected} onChange={() => select(i)} />
        <span>{year}</span>
      </label>)}
    </fieldset>
    <div className={s.entry} aria-live="polite" aria-atomic="true" data-study={current.study}>
      <div className={s.year} aria-hidden="true">{current.year}</div>
      <div>
        <h3>{current.heading}</h3>
        <p>{current.text}</p>
        <div className={s.links}>
          <Link prefetch={false} href={"/cinema/" + current.slug}>Film {current.number} · {current.title} →</Link>
          <a href={current.source}>View source ↗</a>
        </div>
      </div>
    </div>
  </section>;
}
