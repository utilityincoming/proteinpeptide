import { SilenceFilm } from "./SilenceFilm";

const night = "#061427";
const violet = "#c6abff";
const teal = "#77e1d7";
const ease = (x: number) => (1-Math.cos(Math.PI*Math.max(0, Math.min(1,x))))/2;

function Receptor() {
  return <>
    <path d="M-13 -52L-13 -67L0 -75L13 -67V-52L0 -44Z M13 -67L31 -79L45 -74"
      stroke="#ffa477" strokeWidth="6" fill="none" strokeLinejoin="round" />
    {Array.from({length:7}, (_,i) => <rect key={i} x={i*12-41} y={-36+Math.sin(i*2)*5}
      width="9" height="72" rx="5" fill={teal} transform="rotate(-5)" />)}
  </>;
}

function Partner({ arrestin }: { arrestin: boolean }) {
  return arrestin ? <g fill="#493b79" stroke={violet} strokeWidth="3">
    <path d="M-80 66Q-66 24 -26 44L-9 22L2 53Q54 15 83 53Q48 96 0 71Q-49 104 -80 66Z" />
    <path d="M40 27Q108 40 52 62L23 69" stroke={teal} fill="none" />
    {[26,39,52].map(x => <circle key={x} cx={x} cy={75-x/4} r="4" fill="#ffe5ad" stroke="none" />)}
  </g> : <g fill="#134866" stroke="#99d9ff" strokeWidth="3">
    <path d="M-76 66Q-27 26 -12 48L-9 14H4L8 48Q64 43 42 87Q-39 119 -76 66Z" />
    <path d="M44 44Q95 25 91 77L51 91Z" />
  </g>;
}

export function Partners({ selected }: { selected?: "7KH0" | "7R0C" }) {
  return <g fontFamily="Arial, sans-serif">
    <rect width="960" height="540" fill={night} />
    {(["7KH0","7R0C"] as const).filter(id => !selected || id === selected).map(id => {
      const arrestin = id === "7R0C";
      return <g key={id} transform={`translate(${selected ? 480 : arrestin ? 720 : 240} 238)`}>
        <text y="-160" textAnchor="middle" fill="#ffa477" fontSize="30">Vasopressin</text>
        <path d="M-215 -28H215M-215 28H215" stroke="#558197" strokeWidth="3" />
        <g transform="scale(1.55)"><Receptor /><Partner arrestin={arrestin} /></g>
        <text y="228" textAnchor="middle" fontSize="33" fill={arrestin ? violet : "#99d9ff"}>
          {id} · {arrestin ? "β-arrestin 1" : "Gs"}
        </text>
      </g>;
    })}
  </g>;
}

function Vesicle({ r }: { r: number }) {
  return <>
    {[r-14,r+14].map(radius => <circle key={radius} r={radius} stroke={teal} strokeWidth="3" fill="none" />)}
    <circle r={r} stroke="#478697" strokeDasharray="2 7" strokeWidth="22" fill="#112c45" />
    {[.5,.65,.8].map(scale => <circle key={scale} r={r*scale} fill="none" stroke="#244764" strokeWidth="2" />)}
  </>;
}

export function FadeFilm({ index, fraction: t }: { index: number; fraction: number }) {
  const bend = ease((t-.25)*1.33);
  const depth = 118*bend;
  const move = ease(t);
  const light = ease(t*3);
  const title = ease((t-.62)*3);
  const closing = index === 2;
  if (index === 0 && t === 0) return <SilenceFilm index={2} fraction={1} />;
  return <g fontFamily="Arial, sans-serif" fill="#d7e7f4">
    <rect width="960" height="540" fill={night} />
    {index === 0 && t < .22 && <g opacity={1-ease(t/.22)}><SilenceFilm index={2} fraction={1} /></g>}
    <g opacity={index === 0 ? ease((t-.18)*5) : closing ? 1-title : 1}>
      <text x="42" y="49" letterSpacing="3" fontSize="24">0{index+1} / {["DEPARTURE","DESCENT","PERSISTENCE"][index]}</text>
      {index === 0 ? <g transform="translate(480 155)">
        {[-14,0,14].map(offset => <path key={offset} fill="none" stroke={offset ? teal : "#478697"}
          strokeWidth={offset ? 3 : 22} strokeDasharray={offset ? undefined : "2 7"}
          transform={`translate(0 ${offset})`}
          d={`M-480 0H-170C-60 0 -150 ${depth} 0 ${depth}S60 0 170 0H480`} />)}
        <g transform={`translate(0 ${depth})`}>
          <Receptor />
          <g opacity={ease(t*3)} transform={`translate(0 ${100*(1-ease((t-.2)*2))})`}><Partner arrestin /></g>
        </g>
        <text x="-425" y="307" fill={violet} fontSize="32">β-arrestin 1</text>
      </g> : closing ? <g transform="translate(480 205)">
        <Vesicle r={147} />
        <g transform="translate(0 147)"><Receptor /></g>
        <g transform="translate(0 217)" opacity={light} fill="#ffbd56">
          {[1,2,3,4].map(i => <circle key={i} r={12+i*18*light} fill="none" stroke="#ffbd56" opacity={.9-i*.18} strokeWidth="3" />)}
          <circle r={14+4*Math.sin(t*18)} /><circle r="32" opacity=".16" />
        </g>
        <text x="203" y="10" fontSize="32">Endosome</text>
        <text x="-428" y="258" fill="#ffbd56" fontSize="31">G protein activity</text>
      </g> : <g>
        <path d="M0 77H960M0 95H960" stroke="#518795" strokeWidth="3" />
        <g transform={`translate(480 ${197+122*move})`}>
          <Vesicle r={79} />
          <g transform="translate(0 79)">
            <Receptor />
            <g opacity={1-ease((t-.4)*2)}><Partner arrestin /></g>
          </g>
        </g>
        <text x="48" y="481" fontSize="31">Cytoplasm</text>
      </g>}
    </g>
    {closing && <g opacity={title} fontFamily="Georgia, serif" fontSize="52" textAnchor="middle">
      <text x="480" y="253">The message had changed</text>
      <text x="480" y="319" fontStyle="italic" fill="#ffbd56">its address.</text>
    </g>}
  </g>;
}
