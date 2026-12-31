import { useState } from "react";
import s from "./cinema.module.css";

import { amount, Trace } from "./Trace";

export function Decay({ fraction }: { fraction: number }) {
  const [input, setInput] = useState(3);
  const [rate, setRate] = useState(2);
  const progress = 1 + fraction;
  return <div id="decay" className={s.decay} role="group" aria-label="Signal decay explorer">
    <small>Signal &amp; Silence / Cyclic AMP</small>
    <Trace input={input} rate={rate} progress={progress} />
    <p>The white marker follows Film 010. The amber curve is yours. The dashed reference keeps production at 3 and clearance at 1.</p>
    <label>Production during 009 · {input}
      <input type="range" aria-label="Production during 009" min="0" max="4" step=".25" value={input} onChange={e => setInput(e.currentTarget.valueAsNumber)} />
    </label>
    <label>Clearance throughout · {rate}
      <input type="range" aria-label="Clearance throughout" min="0" max="5" step=".25" value={rate} onChange={e => setRate(e.currentTarget.valueAsNumber)} />
    </label>
    <p>Relative cAMP at the cut <b>{amount(1,input,rate).toFixed(2)}</b> · Now <b>{amount(progress,input,rate).toFixed(2)}</b> · At the end <b>{amount(2,input,rate).toFixed(2)}</b></p>
    <button type="button" onClick={() => { setInput(3); setRate(2); }}>Reset model</button>
    <details><summary>How to read the curves</summary>
      <p>Each film represents one arbitrary time unit. Starting from zero, a well-mixed pool gains messenger at a constant rate during 009. Production stops at the cut. Loss equals the clearance setting times the amount present throughout both films.</p>
      <p>Try zero clearance. The pool persists even after production stops. These settings change the plot alone. Film time, ring counts and curve values are illustrative.</p>
    </details>
  </div>;
}
