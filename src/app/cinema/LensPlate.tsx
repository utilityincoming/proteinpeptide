import type { LensCard } from "@/lib/cinema-cuts";
import { Filmstrip } from "./FrameFilm";
import { Crown } from "./RotorFilm";
import { Trap } from "./ForceFilm";
import { WavePlate } from "./WaveFilm";
import { Pocket } from "./AudienceFilm";

const mint = "#85ddcf";
const amber = "#ffc567";
const ice = "#d4def4";
const violet = "#c2a5fc";
const dash = { fill: "none", stroke: mint, strokeWidth: 4, strokeDasharray: "8 10" };

function Light({ x, y }: { x: number; y: number }) {
  return <g fill={amber} transform={`translate(${x} ${y})`}>
    <circle r="52" opacity=".12" /><circle r="29" opacity=".27" /><circle r="14" />
  </g>;
}

function Diagram({ study, level, t }: { study: LensCard["study"]; level: number; t: number }) {
  const infer = level > 0, edit = level === 2;
  switch (study) {
    case "photon": return <g transform="translate(7 0) scale(.777)">
      <Pocket light={edit ? t : Number(infer)} label={!edit} />
    </g>;
    case "wave": return <g transform="translate(7 0) scale(.777)">
      <WavePlate linked={infer} phase={edit ? t : .25} markers={edit} />
    </g>;
    case "force": return <g transform="translate(5 0) scale(.78)">
      <Trap fixed pull={edit ? t : 1} head={infer} arrows={edit} />
    </g>;
    case "rotor": return <g transform="translate(380 210) scale(.8)">
      <Crown angle={edit ? -360*t : -120} probe showMotor={infer} />
      {[0,120,240].map(angle => <circle key={angle} transform={`rotate(${angle})`} cy="-207" r="9" fill="#bcff88" />)}
    </g>;
    case "motor": return <>
      <text x="380" y="72">{infer ? "One turn · predicted" : "Reported distances"}</text>
      <path d="M220 128V340" stroke={ice} strokeWidth="3" />
      <text x="113" y="175">Head</text><text x="113" y="305">Center</text>
      <path d={infer ? "M220 164H620" : "M220 164H637"} stroke={mint} strokeWidth="12" />
      <path d="M220 294H420" stroke={amber} strokeWidth="12" />
      <text x="450" y="222">{infer ? "16.6 nm" : "17.3 ± 3.3 nm"}</text>
      <text x="323" y="352">8.3 nm</text>
      {edit && <Light x={620-200*t} y={164+130*t} />}
    </>;
    case "translation": return <>
      {[142,298].map(y => <path key={y} d={`M90 ${y}H670`} stroke={ice} strokeWidth="4" />)}
      {[210,380,550].map((x,i) => <g key={x}>
        <rect x={x-54} y="114" width="108" height="56" rx="12" fill={mint} />
        <rect x={x-54} y="270" width="108" height="56" rx="12" fill={violet} />
        <path d={`M${x} 170V270`} stroke={ice} strokeWidth="4" />
        {infer && <rect {...dash} x={x-69} y="97" width="138" height="246" rx="20" />}
        {edit && Math.min(2, Math.floor(3*t)) === i && <Light x={x} y={220} />}
      </g>)}
      <text x="380" y="78">Codon</text><text x="380" y="382">Anticodon</text>
    </>;
    case "folding": return <>
      <path d="M90 120Q550 20 570 192T166 296Q37 240 216 192T664 286" stroke="#597799" strokeWidth="25" fill="none" />
      {infer && <path d="M260 187L482 147L418 296Z" {...dash} />}
      {[[260,187,6],[482,147,10],[418,296,17]].map(([x,y,n],i) => <g key={n}>
        <circle cx={x} cy={y} r="45" fill="#102841" stroke={mint} strokeWidth="4" />
        <text x={x} y={y+10}>F{n}</text>
        {edit && Math.min(2,Math.floor(t*3))===i && <circle cx={x} cy={y} r="59" stroke={amber} strokeWidth="7" fill="none" />}
      </g>)}
    </>;
    case "recognition": return <>
      <path stroke="#547d94" strokeWidth="4" d="M50 155H710M50 255H710" />
      {Array.from({length:7},(_,i) => <rect x={276+i*31} key={i} y={125+8*Math.sin(i)} rx="12" width="23" height="160" fill={mint} />)}
      <path d="M278 74Q380 47 380 174" fill="none" stroke={violet} strokeWidth="22" strokeLinecap="round" />
      <ellipse cx="380" cy="314" rx="108" ry="46" fill="#45718f" />
      <text x="195" y="85">GLP-1</text><text x="535" y="327">Gs</text>
      {infer && <path {...dash} d="M380 80V319" stroke={ice} />}
      {edit && <Light x={380} y={80+239*t} />}
    </>;
    case "defense": return <>
      {[0,1,2].map(i => <g transform={`translate(${170+210*i} 220)`} key={i}>
        <path d={`M-42 -134L-14 0L${30+i*18} 117`} stroke={edit && Math.min(2,Math.floor(3*t))===i ? amber : ice}
          fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="33" />
        {infer && <circle {...dash} cx="-14" r="53" />}
      </g>)}
    </>;
    case "clock": {
      const peak = edit ? 306+148*t : 380;
      return <>
        <path d="M76 60V322H696" fill="none" stroke="#638197" strokeWidth="4" />
        {infer && <path d={`M80 280L280 216Q${peak-24} 62 ${peak} 62Q${peak+24} 62 480 216L680 280`} {...dash} />}
        {[[80,280],[280,216],[480,216],[680,280]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="13" />)}
        {edit && <Light x={peak} y={62} />}
        <text x="380" y="377">Illustrative samples</text>
      </>;
    }
    case "insulin": return <>
      <path d="M174 156H586M380 156V356" fill="none" stroke="#547492" strokeWidth="53" strokeLinecap="round" />
      {[[200,99],[560,99],[330,226],[430,226]].map(([x,y],i) => <g key={x}>
        <circle cx={x} cy={y} r="29" fill={violet} />
        {infer && <circle cx={x} cy={y} r="45" {...dash} />}
        {edit && Math.min(3,Math.floor(t*4))===i && <Light x={x} y={y} />}
      </g>)}
    </>;
    case "conversation":
    case "relay": {
      const water = study === "conversation";
      return <>
        <circle cx="160" cy="215" r="94" stroke={mint} strokeWidth="8" fill="none" />
        <text x="160" y="226">{water ? "V2" : "Cyclase"}</text>
        <rect x="508" y="122" width="185" height="186" rx="60" stroke={violet} strokeWidth="8" fill="none" />
        <text x="600" y="226">{water ? "AQP2" : "PKA"}</text>
        {infer && <path d="M268 215H494" {...dash} />}
        {edit && (water ? <Light x={268+226*t} y={215} /> :
          [0,1,2,3].map(i => <circle key={i} r="12" fill={amber} cx={270+t*165+i*19} cy={196+(i%2)*38} />))}
      </>;
    }
    case "letters": return <>
      {["CYIQNCPLG","CYFQNCPRG"].map((row,j) => <g key={row}>
        <text x="380" y={103+167*j} fill={j ? violet : mint}>{j ? "Vasopressin" : "Oxytocin"}</text>
        {Array.from(row,(letter,i) => <text key={i} x={100+i*70} y={173+167*j} fontSize="46">{letter}</text>)}
      </g>)}
      {infer && [240,590].map(x => <rect key={x} x={x-29} y="124" width="58" height="238" rx="20" {...dash} />)}
      {edit && <Light x={t < .5 ? 240 : 590} y={208} />}
    </>;
    case "silence": return <>
      <path d="M510 142A89 89 0 1 0 622 142" fill="none" stroke={ice} strokeWidth="12" />
      <text x="565" y="363">AMP</text>
      {infer && <>
        <path d="M301 215H446" {...dash} />
        <circle cx="187" cy="215" r="89" stroke={edit ? amber : mint} strokeWidth="12" fill="none"
          strokeDasharray={`${560-(edit ? 123*t : 0)} 570`} transform="rotate(-50 187 215)" />
        <text x="187" y="363">{edit && t > .8 ? "AMP" : "cAMP"}</text>
      </>}
    </>;
    case "fade": return <>
      <circle cx="380" cy="187" r="119" stroke={mint} strokeWidth="12" fill="none" />
      <text x="380" y="195">Endosome</text>
      <circle cx="380" cy="337" r="12" fill={ice} />
      {infer && <circle cx="380" cy="337" r="49" {...dash} />}
      {edit && <g opacity={t}><Light x={380} y={337} /></g>}
    </>;
  }
}

export function LensPlate({ card, level, position }: { card: LensCard; level: number; position: number }) {
  const t = position/100;
  return <svg viewBox={card.study === "frame" ? "0 0 960 540" : "0 0 760 420"}
    role="img" aria-label={card.subject + " · " + card.views[level].name + " · schematic"}>
    {card.study === "frame" ? <Filmstrip connection={Number(level > 0)} light={Number(level===2)} position={t}
      heading={card.views[level].name.toUpperCase()} /> :
      <g fill={ice} fontFamily="Arial, sans-serif" textAnchor="middle" fontSize="32">
        <rect width="760" height="420" fill="#091726" />
        <Diagram study={card.study} level={level} t={t} />
      </g>}
  </svg>;
}
