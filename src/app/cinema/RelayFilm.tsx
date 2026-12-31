const amber = "#ffbd56";
const teal = "#71e3d2";
const night = "#071930";
const sweep = (x: number) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, x)))) / 2;

function Messenger({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} fill={amber}>
    <circle r="31" opacity=".08" /><circle r="21" opacity=".23" />
    <circle r="12" stroke="#ffe4a4" strokeWidth="3" />
  </g>;
}

function Activation({ t }: { t: number }) {
  const bind = sweep(t * 2);
  const exchange = sweep(2 * t - 1);
  return <>
    <g stroke="#52879c" strokeWidth="2">
      {Array.from({ length: 48 }, (_, i) => <path key={i}
        d={`M${i*21} 216v23m0 37v-23`} strokeLinecap="round" />)}
      <path d="M0 209H960M0 283H960" />
    </g>
    <g transform={`translate(475 ${94 + bind*50})`} fill="none" stroke="#ff956a" strokeWidth="9" strokeLinejoin="round">
      <path d="M-22 12v-24L0 -24L22 -12V12L0 24Z M22 -12L51 -35L80 -25" />
    </g>
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x="-10" y="-72" width="20" height="144" rx="10"
      transform={`translate(${390+30*i} ${245+Math.sin(i*2)*11}) rotate(${i===5 ? -bind*13 : -4})`}
      fill="#15475a" stroke={teal} strokeWidth="4" />)}
    <path d="M306 169L364 169L390 194M607 368H669" stroke="#99c9ce" fill="none" strokeWidth="2" />
    <text x="134" y="180">V2 receptor</text>
    <text x="690" y="380">Gαs</text>
    <g transform={`translate(480 ${390 - 24*bind})`}>
      <path d="M-118 0Q-75 -87 -11 -46Q54 -91 100 -44Q154 12 69 51Q-68 98 -118 0Z" fill="#123f56" stroke={teal} strokeWidth="5"/>
      <text textAnchor="middle" y="12" fill={exchange > .5 ? amber : "white"} opacity={Math.abs(exchange*2-1)}>
        {exchange > .5 ? "GTP" : "GDP"}
      </text>
    </g>
    <text x="54" y="490" fill={teal}>Inside the cell</text>
  </>;
}

// Radial paths and staggered starts are graphic cues for repeated turnover.
function Amplification({ t }: { t: number }) {
  return <>
    <g transform="translate(480 265)">
      {[104, 133, 169, 204, 235].map(r => <circle key={r} r={r} stroke="#30526c" fill="none" strokeDasharray="3 6" />)}
      {Array.from({ length: 18 }, (_, i) => {
        const a = i * 137.5 * Math.PI / 180;
        const distance = 70 + sweep((t - i*.032)*1.65)*(96 + (i%4)*18);
        return <g key={i} opacity={sweep((t-i*.032)*8)}>
          <path d={`M0 0L${distance*1.42*Math.cos(a)} ${distance*Math.sin(a)}`} stroke={amber} strokeOpacity=".28" strokeWidth="2" />
          <Messenger x={distance*1.42*Math.cos(a)} y={distance*Math.sin(a)} />
        </g>;
      })}
      {[0,180].map(angle => <g key={angle} transform={`rotate(${angle})`}>
        <path d="M-80 -7C-121 -86 1 -125 65 -60Q94 -21 48 -4L21 -31Q-26 -56 -46 -7Z"
          fill="#113f52" stroke={teal} strokeWidth="4" />
        <path d="M-66 -25Q-42 -103 51 -54" stroke={teal} strokeWidth="2" fill="none" />
      </g>)}
      <circle r="20" fill={night} /><Messenger x={0} y={0} />
    </g>
    <text x="48" y="490" fill={teal}>Adenylyl cyclase</text>
    <text x="908" y="490" textAnchor="end" fill={amber}>ATP → cAMP</text>
  </>;
}

function Response({ t }: { t: number }) {
  const shift = sweep(t*2 - 1);
  return <>
    <text x="480" y="123" textAnchor="middle" fill={amber}>Cyclic AMP</text>
    <path d="M325 303Q480 229 635 303" stroke={teal} fill="none" strokeWidth="12" />
    {[-1,1].map(side => <g key={side} transform={`translate(${480+side*155} 281)`}>
      {[0,1,2,3,4,5].map(i => <path key={i} d="M-59 -90C-164 -38 -111 125 24 109C104 103 143 -35 60 -90"
        transform={`rotate(${side*shift*19}) scale(${1-i*.108})`}
        fill={night} stroke={teal} strokeOpacity={1-i*.09} strokeWidth="4" />)}
      <Messenger x={side*112*(1-sweep(t*2))} y={-150*(1-sweep(t*2))} />
    </g>)}
    <text textAnchor="middle" x="480" y="475" fill={teal}>PKA · Regulatory subunit</text>
  </>;
}

export function RelayFilm({ index, fraction }: { index: number; fraction: number }) {
  return <g fill="#fff3db" fontFamily="Arial, sans-serif" fontSize="32">
    <rect width="960" height="540" fill={night} />
    <text x="42" y="49" fontSize="24" letterSpacing="2">0{index+1} / {["ACTIVATION", "AMPLIFICATION", "RESPONSE"][index]}</text>
    {index === 0 ? <Activation t={fraction} /> : index === 1 ? <Amplification t={fraction} /> : <Response t={fraction} />}
  </g>;
}
