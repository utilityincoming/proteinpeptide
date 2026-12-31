import { landing } from "../../lib/kinesin";

const cyan = "#68ebe6", copper = "#f9a574", ivory = "#fff2d6";
const range = (length: number) => Array.from({ length }, (_, i) => i);
const ease = (t: number) => (1 - Math.cos(Math.PI * Math.min(1, t))) / 2;

function Railway({ time }: { time: number }) {
  return <g>
    {range(20).map(i => {
      const z = i + .8 * (ease(time*2) - 1);
      const scale = 1 / (21 - z);
      return <g key={i} transform={`translate(480 ${82+805*scale}) scale(${scale})`}
        opacity={Math.min(1, (z+2)/14) * (.26 + .74 * ease(time*2))}>
        {range(9).map(j => {
          const x = (j-4)*186;
          return <g key={j} transform={`translate(${x} ${x*x*.00035}) rotate(${(4-j)*4})`}>
            <ellipse cy="22" rx="99" ry="101" fill="#123337" />
            <ellipse rx="94" ry="95" fill={j===4 ? "#378889" : "#204849"} />
            <path d="M-91 16 Q-74 -142 69 -56 Q-40 -87 -91 16" fill={j===4 ? cyan : "#628883"} />
            <ellipse cy="-32" rx="78" ry="42" fill="#0e2226" opacity=".55" />
          </g>;
        })}
      </g>;
    })}
    <g opacity={ease(Math.max(0,time*2-1))} stroke={ivory} fill={ivory}>
      <path d="M510 243H691M526 350H691M674 243V350" fill="none" strokeWidth="2" />
      <text x="702" y="308" fontSize="34" stroke="none">≈ 8.3 nm</text>
    </g>
  </g>;
}

// Reuse the track artwork while the camera moves around the motor.
const track = range(36).map(i => <g key={i} transform={`translate(${(i-12)*63} 0)`}>
  {range(4).map(j => <g key={j} transform={`translate(0 ${30+j*58})`} opacity={1-j*.23}>
    <rect x="-32" y="-30" width="64" height="62" rx="24" fill={i%2 ? "#235359" : "#367579"} stroke="#0c2225" strokeWidth="3" />
    <path d="M-27 4 Q-24 -35 20 -19 Q-14 -20 -27 4" fill="#a0dbcc" />
    <path d="M-25 12 Q5 22 27 -5 Q21 41 -25 12" fill="#183638" />
  </g>)}
</g>);

function Courier({ time, zoom }: { time: number; zoom: number }) {
  const n = Math.floor(time), u = ease(time-n), from = landing(n), to = landing(n+1);
  const center = (from.center+u)*126;
  const heads = (["a","b"] as const).map((id,i) => {
    const lift = from[id] === to[id] ? 0 : 104*Math.sin(u*Math.PI);
    return { id, color: i ? copper : cyan, x: 126*(from[id]+u*(to[id]-from[id])), y: -61-lift };
  });
  return <g transform={`translate(${356+time*42} ${360+zoom*66}) scale(${1-zoom*.53}) translate(${-center} 0)`}>
    {track}
    <g transform={`translate(${center} 0)`}>
      <g transform="translate(-76 -644)">
        <circle r="190" fill="#243338" stroke={copper} strokeWidth="5" />
        {range(84).map(i => <path key={i} transform={`rotate(${i*360/84})`} d="M0 -195V-174" stroke={i%3 ? copper : ivory} strokeWidth="9" strokeLinecap="round" />)}
        <circle r="158" fill="#613f32" stroke="#b76c4b" strokeWidth="3" />
        <circle cx="-18" cy="-22" r="131" fill="#99593e" />
        <path d="M-142 -30 Q-99 -193 64 -131 Q-65 -132 -142 -30" fill={ivory} />
        {range(38).map(i => <circle key={i} transform={`rotate(${i*137.5})`} cy={Math.sqrt(i)*22} r={5+i%10} fill={i%2 ? "#512e27" : copper} opacity=".62" />)}
      </g>
      {[-1,1].map(sign => <path key={sign} d={"M0 -214 " + range(8).map(i => `q${sign*(i%2 ? 23 : -23)} -14 -9 -30`).join(" ")}
        fill="none" stroke={sign===1 ? ivory : "#8caaaa"} strokeWidth="10" />)}
    </g>
    {heads.map(({id,x,y,color}) => <path key={id} d={`M${center} -216 Q${center} -173 ${x} ${y}`} fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" />)}
    {heads.map(({id,x,y,color}) => <g key={id} transform={`translate(${x} ${y})`} fill={color}>
      <path d="M-34 58 Q-24 41 -47 18 C-80 -31 -16 -75 26 -47 Q80 -20 39 24 L51 58Z" stroke="#0a191c" strokeWidth="5" />
      <path d="M-46 1 Q-34 -60 23 -38 Q-18 -37 -46 1" fill={ivory} />
      <path d="M-43 13 Q2 44 49 -12 L29 31 L39 51 H-29Z" fill="#10262a" opacity=".48" />
      <circle r="17" fill="#152d31" /><circle r="9" />
    </g>)}
    <path d={`M${center} 9v90`} stroke={ivory} strokeWidth="3" strokeDasharray="6 6" />
    <circle cx={center} cy="106" r="8" fill={ivory} />
  </g>;
}

export function MotorFilm({ index, fraction }: { index: number; fraction: number }) {
  return <g fontFamily="monospace" textAnchor="start">
    <rect width="960" height="540" fill="#101d21" />
    {range(55).map(i => <circle key={i} cx={i*377%960} cy={(i*i*43+fraction*18)%540} r={i%3+1} fill="#749899" opacity=".38" />)}
    {index === 0 ? <Railway time={fraction} /> :
      <Courier time={index===1 ? fraction*4 : 4+fraction*2} zoom={index===1 ? 0 : ease(fraction*1.45)} />}
    <path d="M32 77V32H77M883 32H928V77" stroke={copper} strokeWidth="3" fill="none" />
    <text x="60" y="82" fontSize="24" letterSpacing="3" fill={ivory}>{["I / THE RAILWAY","II / THE WALKER","III / THE CARGO"][index]}</text>
  </g>;
}
