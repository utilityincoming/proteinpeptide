import { FadeFilm, Partners } from "./FadeFilm";

const teal = "#85ddcf";
const gold = "#ffbd56";
const paper = "#fff1d6";
const ease = (x: number) => (1-Math.cos(Math.PI*Math.max(0, Math.min(1,x))))/2;

export function Filmstrip({ connection = 1, light = 1, position = .5, heading = "THE MISSING FRAME" }) {
  return <g fontFamily="Arial, sans-serif" fill={paper} textAnchor="middle">
    <rect width="960" height="540" fill="#091321" />
    <text x="480" y="59" letterSpacing="5" fontSize="30">{heading}</text>
    <rect y="99" width="960" height="342" fill="#172639" />
    {[110,416].map(y => <g key={y} fill={paper}>
      {Array.from({length:24}, (_,i) => <rect key={i} x={10+40*i} y={y} width="20" height="14" rx="3" />)}
    </g>)}
    {(["7KH0","7R0C"] as const).map((id,i) => <svg key={id} aria-hidden="true" x={19+624*i} y="137" width="298" height="266" viewBox="180 0 600 540">
      <Partners selected={id} />
    </svg>)}
    <rect x="331" y="137" width="298" height="266" fill="#070f1b" stroke="#718398" strokeDasharray="9 7" />
    <g opacity={1-connection} fill="#a4b6c7">
      <text x="480" y="291" fontSize="68" fontFamily="Georgia, serif">?</text>
    </g>
    <path d="M318 270Q480 100 642 270" fill="none" stroke={teal} strokeWidth="5" strokeDasharray="8 10" opacity={connection} />
    <g transform={`translate(${318+324*position} ${270-340*position*(1-position)})`} opacity={light} fill={gold}>
      <circle r="60" opacity=".09" /><circle r="36" opacity=".18" /><circle r="17" />
    </g>
    <text x="480" y="352" fill={teal} opacity={connection} fontSize="28">Possible link</text>
    <text x="480" y="497" fontSize="30" fill={light ? gold : paper}>
      {light ? "Timing added by the editor" : connection ? "A hypothesis between two models" : "Two models · Separate experiments"}
    </text>
  </g>;
}

// Replay the composed shots from 011. These are editorial cuts, not a molecular trajectory.
function Replay({ at }: { at: number }) {
  if (at < .38) return <FadeFilm index={0} fraction={.36+.64*at/.38} />;
  if (at < .76) return <FadeFilm index={1} fraction={(at-.38)/.38} />;
  return <FadeFilm index={2} fraction={.54*(at-.76)/.24} />;
}

export function FrameFilm({ index, fraction: t }: { index: number; fraction: number }) {
  if (index === 0) return <Replay at={t} />;
  if (index === 1 && t < .72) return <>
    <Replay at={1-ease((t-.22)/.5)} />
    <g transform="translate(755 26)" fill={paper}>
      <rect width="164" height="54" fill="#0b1422" stroke={paper} />
      <text x="82" y="37" fontFamily="monospace" textAnchor="middle" fontSize="28">{t < .22 ? "II HOLD" : "« REW"}</text>
    </g>
  </>;
  const step = index === 1 ? 0 : t;
  const end = ease((step-.66)*7);
  return <g>
    <Filmstrip connection={ease(step*5)} light={ease((step-.23)*8)}
      position={ease((step-.23)*2.4)} heading="012 / THE MISSING FRAME" />
    <g opacity={end} fill={paper} fontFamily="Georgia, serif" textAnchor="middle" fontSize="43">
      <rect width="960" height="540" fill="#091321" />
      <text x="480" y="234">Between two structures lies a story.</text>
      <text x="480" y="310" fontStyle="italic" fill={gold}>Someone has to decide how to tell it.</text>
    </g>
  </g>;
}
