import { pair, positions } from "@/lib/peptide-pair";

const white = "#fff6e3";
const gold = "#f7d37e";
const navy = "#08182f";
const loop = [[68,48],[0,90],[-74,45],[-74,-45],[0,-90],[68,-48],[132,-16],[184,35],[202,105]];
const ease = (v: number) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, v)))) / 2;

function Chain({ row, reveal = 1, letters = true }: { row: number; reveal?: number; letters?: boolean }) {
  const { sequence, color } = pair[row];
  return <g>
    {reveal < 1 && <g opacity=".34" stroke={color} fill="none" strokeWidth="2">
      <polyline points={loop.map(p => p.join(",")).join(" ")} />
      {loop.map(([x,y], i) => <circle key={i} cx={x} cy={y} r="25" />)}
    </g>}
    <path d="M68 48V-48" stroke={gold} strokeWidth="8" opacity={ease(4*reveal-3)} />
    {loop.map(([x,y], i) => {
      const t = ease(reveal*4-i*.33);
      return <g key={i} opacity={t} transform={`translate(${x} ${y})`}>
        {i > 0 && <path d={`M0 0L${loop[i-1][0]-x} ${loop[i-1][1]-y}`} stroke={color} strokeWidth="5" />}
      </g>;
    })}
    {loop.map(([x,y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${ease(reveal*4-i*.33)})`}>
      <circle r="25" stroke={color} strokeWidth="3" fill={positions[i].different ? color : navy} />
      {letters && <text y="9" fontSize="26" fill={positions[i].different ? navy : white}>{sequence[i]}</text>}
    </g>)}
  </g>;
}

export function Alignment({ selected, fraction = 1 }: { selected?: number; fraction?: number }) {
  return <g>
    {positions.map(({n,different}, i) => {
      const x = 104 + i*94;
      const focus = selected === undefined ? different : selected === n;
      const light = selected === undefined ? ease((fraction - (n===8 ? .48 : .12))*4) : 1;
      return <g key={n} transform={`translate(${x} 0)`}>
        {focus && <rect x="-41" y="94" width="82" height="352" rx="41" fill="#203855" stroke={gold} strokeWidth="2" opacity={light} />}
        <text y="281" fontSize="30" fill={focus ? gold : "#adc0d0"}>{n}</text>
      </g>;
    })}
    {pair.map(({color, sequence, name},row) => <g key={name} transform={`translate(0 ${row ? 365 : 175})`}>
      <text x="480" y={row ? 141 : -123} fontSize="30" fill={color}>{name}</text>
      <path d="M104 0H856" stroke={color} strokeWidth="4" />
      <path d={row ? "M104 24Q339 137 574 24" : "M104 -24Q339 -137 574 -24"} stroke={gold} strokeWidth="4" fill="none" />
      {positions.map(({n,different}, i) => {
        const scale = 1 + .14 * Math.sin(Math.PI*ease((fraction-(n===8 ? .48 : .12))*3));
        return <g key={i} transform={`translate(${104+i*94} 0) scale(${different ? scale : 1})`}>
          <circle r="33" stroke={color} strokeWidth="3" fill={different ? color : navy} />
          <text fontSize="34" y="12" fill={different ? navy : white}>{sequence[i]}</text>
        </g>;
      })}
    </g>)}
  </g>;
}

export function LetterFilm({ index, fraction }: { index: number; fraction: number }) {
  const dock = ease(fraction*1.65);
  const relay = ease(fraction*2.4-1.4);
  return <g fontFamily="sans-serif" textAnchor="middle" fill={white}>
    <rect width="960" height="540" fill={navy} />
    {index === 1 ? <Alignment fraction={fraction} /> : pair.map(({name,color,receptor,partner},row) =>
      <g key={name} transform={`translate(${240+480*row} 0)`}>
        <g stroke={color} fill="none" opacity=".24">
          {[146,180,194,210].map(r => <circle key={r} cy="270" r={r} />)}
          {Array.from({length: 48},(_,j) => <path key={j} d={j%4 ? "M0 60v6" : "M0 60v15"} transform={`rotate(${j*7.5} 0 270)`} />)}
        </g>
        <text y="46" fontSize="29" fill={color}>{name}</text>
        {index === 0 ? <>
          <g transform={`translate(-42 270) rotate(${(row ? -1 : 1)*(1-ease(fraction))*26}) scale(1.18)`}>
            <Chain row={row} reveal={.22+.78*ease(fraction*1.35)} />
          </g>
          <text y="510" fontSize="25" fill={gold}>Cys 1 — Cys 6</text>
        </> : <>
          <g fill="none" stroke="#52738d" strokeWidth="3">
            {[236,249,314,327].map(y => <path key={y} d={`M-219 ${y}h438`} />)}
          </g>
          {[-3,3,-2,2,-1,1,0].map(j => <g key={j} transform={`translate(${j*37} ${188+12*(j%2)}) rotate(${-j*3} 0 91)`}>
            <rect width="35" x="-17.5" height="178" rx="17" fill={navy} stroke={color} strokeWidth="3" />
            {Array.from({length:10},(_,k) => <path key={k} stroke={color} strokeWidth="3" d={`M-15 ${25+k*15}l30 -12`} />)}
          </g>)}
          <g transform={`translate(-21 ${103+109*dock}) scale(.43)`}><Chain row={row} letters={false} /></g>
          <g transform={`translate(0 ${442-46*relay})`} opacity={.4+.6*relay}>
            <ellipse rx="86" ry="34" stroke={color} strokeWidth="3" fill="#1a3850" />
            <text y="10" fontSize="30">{partner}</text>
          </g>
          <text y="509" fontSize="28" fill={color}>{receptor} · {partner}</text>
        </>}
      </g>)}
    {index !== 1 && <path d="M480 36V504" stroke="#45647b" strokeDasharray="3 9" strokeWidth="2" />}
  </g>;
}
