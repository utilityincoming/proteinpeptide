const jade = "#7bdfad";
const ivory = "#fff1cf";
const brass = "#f7bf63";
const stock = <g>
  <rect width="960" height="540" fill="#092c29" />
  {[16, 926].map(x => <g key={x}>
    {Array.from({ length: 15 }, (_, i) => <rect key={i} x={x} y={7+36*i} width="18" height="22" rx="3" fill="#86a998" />)}
  </g>)}
  {[52, 61].map(x => <rect key={x} x={x} y={x-25} width={960-2*x} height={590-2*x} stroke="#987f51" strokeWidth="2" fill="none" />)}
</g>;

// Engraved motif for the poster. The film uses a separate residue diagram.
export const insulinPrint = <g>
  {stock}
  <g fill="none">
    {[158, 192, 201].map(r => <circle key={r} cx="480" cy="270" r={r} stroke="#ae9259" strokeWidth="2" />)}
    {Array.from({ length: 72 }, (_, i) => <path key={i} d="M480 78v22" transform={`rotate(${i*5} 480 270)`} stroke={brass} strokeWidth={i%3 ? 1 : 4} />)}
    {Array.from({ length: 18 }, (_, i) => <g key={i} strokeWidth="3">
      <path stroke={jade} d={`M96 ${286+i*4} C274 20 330 ${55+i*7} 480 ${238+i*4} S696 564 866 ${219-i*3}`} />
      <path stroke={ivory} d={`M96 ${205-i*3} C227 485 308 ${547-i*7} 480 ${302-i*4} S710 15 866 ${302+i*3}`} />
    </g>)}
    {[340, 620].map(x => <g key={x} stroke={brass} strokeWidth="6">
      <path d={`M${x} 170v200`} />
      {[170,370].map(y => <circle key={y} cx={x} cy={y} r="11" fill="#092c29" />)}
    </g>)}
  </g>
</g>;

const dates = <g fill={ivory} textAnchor="middle" fontFamily="Georgia, serif">
  <text x="480" y="119" fontSize="39" letterSpacing="5">TORONTO · 1922</text>
  <path d="M150 154H810 M480 192V353" stroke={brass} strokeWidth="2" />
  {[11,23].map((day,i) => <g key={day} transform={`translate(${306+i*348} 0)`}>
    <text y="277" fontSize="136">{day}</text>
    <text y="356" fontSize="36" fill={brass}>JANUARY</text>
  </g>)}
  <text x="480" y="457" fontSize="37">Toronto General Hospital</text>
</g>;

const chains = [{ name: "A", count: 21, y: 214, color: jade }, { name: "B", count: 30, y: 363, color: ivory }];
const x = (position: number) => 165 + (position - 1) * 23;
const bridges = [
  `M${x(7)} 214V363`,
  `M${x(20)} 214L${x(19)} 363`,
  `M${x(6)} 214C${x(6)} 85 ${x(11)} 85 ${x(11)} 214`,
];
const diagram = <g>
  {bridges.map(d => <path key={d} d={d} stroke={brass} strokeWidth="7" fill="none" data-bridge="" />)}
  {chains.map(({name,count,y,color}) => <g key={name} fill={color}>
    <text x="100" y={y+14} fontSize="44">{name}</text>
    <path d={`M165 ${y}H${x(count)}`} stroke={color} strokeWidth="4" />
    {Array.from({length: count}, (_, i) => <circle key={i} data-chain={name} cx={x(i+1)} cy={y} r="9.5" />)}
  </g>)}
  <text x="480" y="460" textAnchor="middle" fontSize="36" fill={ivory}>21 + 30 amino acids</text>
</g>;

const receptor = <g>
  {Array.from({length: 32}, (_, i) => <g key={i} stroke="#82ae9b" strokeWidth="3" fill="#092c29">
    <path d={`M${92+i*25} 402v49`} />
    {[400,452].map(y => <circle key={y} cx={92+i*25} cy={y} r="8" />)}
  </g>)}
  {[-1,1].map(side => <g key={side} transform={`translate(480 0) scale(${side} 1)`} fill="none" strokeLinecap="round">
    <path d="M21 470V331 Q23 230 140 216 T194 136 Q55 104 8 165" stroke="#376f64" strokeWidth="48" />
    <path d="M21 470V331 Q23 230 140 216 T194 136 Q55 104 8 165" stroke="#b6dfc6" strokeWidth="5" />
    {[[88,95],[118,259]].map(([cx,cy]) => <g key={cy} data-insulin="" transform={`translate(${cx} ${cy})`}>
      <ellipse rx="41" ry="32" stroke={brass} strokeWidth="2" />
      <path d="M-23 -5 Q0 -27 23 -5" stroke={jade} strokeWidth="13" />
      <path d="M-23 6 Q0 28 23 6" stroke={ivory} strokeWidth="13" />
    </g>)}
  </g>)}
</g>;

export function InsulinFilm({ index, progress }: { index: number; progress: number }) {
  return <>
    {stock}
    {index === 0 ? <>
      {dates}
      <g transform={`translate(${348*progress} 0)`} data-date-marker="">
        <path d="M236 383H376" stroke={brass} strokeWidth="6" />
      </g>
    </> : index === 1 ? <>
      {diagram}
      <g data-bond-light="" fill="none" stroke={ivory} strokeWidth="3">
        {bridges.map((d,i) => <path key={d} d={d} pathLength="1" strokeDasharray="1"
          strokeDashoffset={1-Math.max(0, Math.min(1, 3*progress-i))} />)}
      </g>
    </> : <g transform={`translate(480 270) scale(${1-.11*progress}) translate(-480 -270)`}>{receptor}</g>}
  </>;
}
