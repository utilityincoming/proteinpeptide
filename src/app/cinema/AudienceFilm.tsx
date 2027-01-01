const black = "#06070c", silk = "#fff0d5", gold = "#ffc371", blue = "#8dc8cd", wine = "#983f33";
const range = (n: number) => Array.from({length:n},(_,i)=>i);
const ease = (t: number) => (1-Math.cos(Math.PI*Math.min(1,Math.max(0,t))))/2;
const dust = range(127).map(i => <circle key={i} cx={i*373%960} cy={i*i*53%540} r={i%3*.56+.35} opacity={.09+i%6*.045} fill={silk} />);

// One radial stroke per residue. Length and color are artistic choices.
const fibers = range(348).map(i => {
  const end = 178+(i*213%29), r = 65+(i*71%41);
  return <path key={i} transform={`rotate(${360*i/348})`}
    d={`M0 -${r} Q${i%17-8} -141 0 -${end}`}
    stroke={[gold,"#bc894b","#e09a52",blue,"#765740","#fecb87"][i%6]}
    strokeWidth={i===295 ? 5 : .8+i%4*.4} opacity={i===295 ? 1 : .3+i%7*.09} fill="none" />;
});

export function Iris({ pupil = 76 }: { pupil?: number }) {
  return <g>
    <circle r="225" fill="#101922" stroke="#405966" strokeWidth="2" />
    <circle r="210" fill="#392b24" stroke="#151415" strokeWidth="9" />
    <circle r="148" fill="#754227" />
    {fibers}
    {range(4).map(i => <circle key={i} r={184+i*7} fill="none" stroke="#101418" strokeWidth="4" opacity=".44" />)}
    <circle r={pupil+11} fill="#4c2a23" opacity=".74" />
    <circle r={pupil} fill="#030408" stroke="#241716" strokeWidth="5" />
    <path d="M-179 -64Q-128 -214 47 -193Q-102 -166 -179 -64" fill={silk} opacity=".34" />
    <rect x="-78" y="-65" width="66" height="36" rx="3" fill={silk} opacity=".9" />
    <circle cx="-91" cy="-26" r="6" fill="white" />
  </g>;
}

export function AudiencePrint() {
  return <g>
    <rect width="960" height="540" fill={black} />{dust}
    <g transform="translate(480 270)"><Iris /></g>
    <path d="M40 270H238M722 270H920" stroke={gold} strokeWidth="2" />
    <g fontFamily="monospace" fontSize="26" fill={silk} textAnchor="middle">
      <text x="137" y="250">001</text><text x="824" y="250">017</text>
    </g>
  </g>;
}

const motifs = [
  "M-28 14L-13 -14L0 14L13 -14L28 14","M-30 0C-30 -43 26 -6 8 14S-16 -19 25 -20",
  "M-19 -14V19H19V-14M0 -26V0","M-26 13L-10 -16L11 -12L23 18",
  "M-30 11H-16L-5 -24L7 11H29","M-23 -12H23M-23 12H23M-8 -12V12M9 -12V12",
  "M-24 -15Q0 42 24 -15M0 -24V0","M-29 0H-8L0 -15L8 0H29",
  "M0 -23A23 23 0 1 1 -1 -23","M0 -23A23 23 0 1 1 -23 0",
  "M-23 -18Q-17 10 0 12T23 -18M0 12V27","M-18 -19H18V19H-18ZM0 -19V19",
  "M-28 23H28M-18 12L0 -22L18 12","M0 -26V0L23 13M0 0L-23 13",
  "M-29 -14H29M-4 24L10 -8","M-30 0Q-15 -31 0 0T30 0",
];

function Projection({ t }: { t: number }) {
  const open = .1+.9*ease(t*4);
  return <g opacity={open}>
    <path d="M32 270L930 38V502Z" fill={gold} opacity=".09" />
    <path d="M32 270L930 38M32 270L930 502" stroke={gold} opacity=".28" />
    {motifs.map((d,i) => {
      const gather = ease((t-.59)*2.6);
      const x = 420+128*(i%4), y = 110+107*Math.floor(i/4);
      return <g key={i} opacity={ease((t-i*.024)*6)} transform={`translate(${x+(480-x)*gather} ${y+(270-y)*gather}) scale(${1-.92*gather})`}>
        <rect x="-57" y="-46" width="114" height="92" fill={black} stroke="#90694c" />
        <path d={d} stroke={i%3 ? gold : blue} fill="none" strokeWidth="5" strokeLinecap="round" />
      </g>;
    })}
    <circle cx={32+t*448} cy="270" r={5+t*6} fill={silk} />
  </g>;
}

function Field({ t }: { t: number }) {
  const gather = ease(t);
  return <g>
    <path d="M60 75H900V465H60ZM480 75V465" stroke="#5e765d" fill="#14251e" strokeWidth="2" />
    <circle cx="480" cy="270" r="104" fill="none" stroke="#5e765d" />
    {range(48).map(i => {
      const x = 98+i*349%763, y = 116+i*i*67%326;
      return <g key={i} transform={`translate(${x*(1-gather)+(104+i*16)*gather} ${y*(1-gather)+(270+55*Math.sin(i*.21))*gather})`}>
        <ellipse cy="8" rx="6" ry="11" fill="#040f12" />
        <circle r="7" fill={i%5 ? silk : gold} />
      </g>;
    })}
    <text x="480" y="49" fontSize="24">1971   /   THE FIELD</text>
  </g>;
}

function Bond({ t }: { t: number }) {
  return <g>
    <g opacity={1-ease(t*2)}>
      <path d="M74 336H886" stroke={blue} strokeWidth="8" strokeDasharray="9 10" />
      <path d="M272 314Q249 160 396 143Q651 95 684 316Z" fill="#956444" />
      <path d="M280 355H678Q474 526 280 355" fill="#507782" />
      {range(24).map(i=><circle key={i} cx={480-i*16} cy={245-6*i+33*Math.sin(i*.3)} r="10" fill={silk} />)}
    </g>
    <g opacity={ease((t-.22)*3)}>
      <path d="M80 270H382M578 270H880M406 223V149M423 223V149M545 317V388" stroke={silk} strokeWidth="6" />
      <path d="M454 270H506" stroke={gold} strokeWidth="12" />
      <g fontSize="65"><text x="414" y="293">C</text><text x="546" y="293">N</text>
        <text x="414" y="125">O</text><text x="546" y="448">H</text></g>
      <text x="480" y="506" fill={gold} fontSize="26">THE PEPTIDE BOND</text>
    </g>
  </g>;
}

export function Pocket({ light, label = true }: { light: number; label?: boolean }) {
  return <g textAnchor="middle" fontFamily="monospace" fontSize="30" fill={silk}>
    <rect width="960" height="540" fill={black} />
    <path d="M92 115H868" stroke={blue} strokeWidth="7" />
    {range(9).map(i => <circle key={i} cx={120+i*90} cy="115" r={i===6 ? 23 : 14} fill={i===6 ? gold : blue} />)}
    <path d="M660 115V204L631 229L660 254L631 279" stroke={gold} strokeWidth="9" fill="none" />
    <text x="660" y="66" fill={gold}>Lys 296</text>
    <text x="237" y="66">Peptide backbone</text>
    <path d="M605 276H554M605 286H554M554 281L480 251L405 281" stroke={silverInk} strokeWidth="8" fill="none" />
    <text x="627" y="294" fill={gold}>N</text>
    <g transform={`translate(405 281) rotate(${(1-light)*-48})`}>
      <path d="M0 0L-72 -30L-144 0L-214 -30" stroke={silverInk} strokeWidth="8" fill="none" />
      <path d="M-214 -30l-33 -48h-56l-30 48 30 48h56Z" stroke={silverInk} fill="#13313b" strokeWidth="8" />
    </g>
    <circle cx="405" cy="281" r="15" fill={gold} />
    <text x="752" y="344" fill={gold} fontSize="26">Schiff base</text>
    <path d="M580 300L631 337H656" fill="none" stroke={gold} strokeWidth="2" />
    {label && <text x="550" y="482">{light>.5 ? "all-trans" : "11-cis"} retinal</text>}
  </g>;
}
const silverInk = "#b1e6e4";

export function Helices({ t }: { t: number }) {
  return <g>
    {[144,389].map(y=><path key={y} d={`M43 ${y}H916`} stroke="#405963" strokeWidth="28" strokeDasharray="8 5" />)}
    {range(7).map(i=><g key={i} opacity={ease(t*4-i*.4)} transform={`translate(${144+i*110} 270) rotate(${i%2 ? 7 : -7})`}>
      {i<6 && <path d={i%2 ? "M0 -130Q54 -204 114 -119" : "M0 130Q54 204 114 119"} stroke={silk} fill="none" strokeWidth="5" />}
      {range(7).map(j => <g key={j} transform={`translate(0 ${j*37-110})`}>
        <path d="M-30 -10L30 9" stroke={i===6 ? wine : "#265866"} strokeWidth="19" />
        <path d="M30 -28L-30 -10" stroke={i===6 ? gold : blue} strokeWidth="20" strokeLinecap="round" />
      </g>)}
    </g>)}
    <circle cx="802" cy="235" r={18*ease((t-.68)*4)} fill={silk} />
    <text x="480" y="493" fontSize="29">348 RESIDUES   /   7 HELICES</text>
  </g>;
}

function Response({ t }: { t: number }) {
  return <g>
    <path d="M0 179H960" stroke="#315359" strokeWidth="54" strokeDasharray="9 4" />
    {[-1,1].map(d=><rect key={d} x={425+d*(102-47*ease(t*2))} y="91" width="110" height="176" rx="41" fill={blue} />)}
    {range(28).map(i=><circle key={i} cx={145+i*151%667} cy={330+(i*23+t*175)%125} r="8" fill={gold} opacity={1-ease(t*1.5-i/32)} />)}
    <text x="480" y="503" fontSize="26">LESS GLUTAMATE RELEASED</text>
  </g>;
}

function Spectator({ t }: { t: number }) {
  return <g>
    <g opacity={1-ease((t-.42)*4)} transform={`translate(480 270) scale(${3.2-2.4*ease(t*2)})`}><Iris pupil={62+45*t} /></g>
    <g opacity={ease((t-.43)*4)*(1-ease((t-.85)*7))}>
      <rect x="113" y="46" width="734" height="380" fill="#583e29" opacity=".4" />
      <rect x="126" y="58" width="708" height="352" fill="#f3d396" />
      <g transform="translate(480 220) scale(.54)"><Iris /></g>
      <path d="M230 540Q239 482 414 438L421 407C339 240 620 238 539 407L546 438Q721 482 730 540Z" fill={black} stroke="#6b4736" strokeWidth="4" />
    </g>
  </g>;
}

export function AudienceFilm({ index, fraction: t }: { index: number; fraction: number }) {
  return <g textAnchor="middle" fontFamily="monospace" fill={silk}>
    <rect width="960" height="540" fill={black} />
    {index<7 && <g transform={`translate(0 ${t*9})`}>{dust}</g>}
    {index===0 && <Projection t={t} />}
    {index===1 && <Field t={t} />}
    {index===2 && <Bond t={t} />}
    {index===3 && <Helices t={t} />}
    {index===4 && <>
      <Pocket light={ease((t-.43)*3.5)} />
      <circle cx={65+340*ease(t*2.3)} cy={60+221*ease(t*2.3)} r={12+11*ease(t*2)} opacity={1-ease((t-.44)*5)} fill={gold} />
    </>}
    {index===5 && <Response t={t} />}
    {index===6 && <Spectator t={t} />}
    {index===7 && <g fontFamily="Georgia, serif" fontSize="40" opacity={ease(t*4)}>
      <text x="480" y="174">You have spent seventeen films</text>
      <text x="480" y="231">watching molecules move.</text>
      <text x="480" y="339" fill={gold} opacity={ease((t-.42)*4)}>It took molecules moving for you to see them.</text>
    </g>}
    {index===8 && <g fontFamily="Georgia, serif" fontSize="47" opacity={ease(t*4)*(1-ease((t-.75)*4))}>
      <text x="480" y="240">You were part of the film</text>
      <text x="480" y="303" fill={gold} fontStyle="italic">all along.</text>
    </g>}
  </g>;
}
