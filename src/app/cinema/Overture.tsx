import { films } from "@/lib/cinema";
import s from "./volume.module.css";

export function Overture() {
  return <header className={s.opening}>
    <small>The collection / Volumes I &amp; II</small>
    <h1>Molecular Cinema</h1>
    <svg viewBox="0 0 960 154" aria-hidden="true" className={s.score}>
      {films.map(({study}, i) => <g key={study} data-study={study} stroke="var(--accent)" fill="none">
        {Array.from({length: 4}, (_, j) => {
          const y = 28 + i * 18 + j * 3;
          return <path key={j} pathLength="1" strokeWidth={j ? 1 : 2}
            style={{ animationDelay: (i * 85 + j * 24) + "ms" }}
            d={`M0 ${y} H92 C245 ${y} 250 ${171-y} 390 ${152-y} S610 ${-40+y*1.5} 728 ${y} S858 ${y} 960 ${y}`} />;
        })}
      </g>)}
    </svg>
  </header>;
}
