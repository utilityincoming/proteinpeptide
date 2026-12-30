// Registration marks and lipid pairs are drawn once for the print and the film.
export const ground = <g>
  <rect width="960" height="540" fill="#280e19" />
  {[16, 926].map(x => <g key={x}>
    {Array.from({ length: 15 }, (_, i) => <rect key={i} x={x} y={7+i*36} width="18" height="22" rx="3" fill="#bb8382" />)}
  </g>)}
  {[100, 155, 210, 265].map(r => <circle key={r} cx="480" cy="270" r={r} stroke="#6b3240" fill="none" />)}
</g>;

export const membrane = <g stroke="#f6dfbd" strokeWidth="3">
  {[0, 1].map(side => <g key={side} transform={side ? "translate(0 770) scale(1 -1)" : undefined}>
    {Array.from({ length: 31 }, (_, i) => <g key={i} transform={`translate(${75+i*27} 326)`}>
      <circle r="10" fill={i%4 ? "#f6dfbd" : "#651a30"} />
      <path d="M-4 10v15l-5 9v18 M4 10v26l-4 6v10" fill="none" />
    </g>)}
  </g>)}
</g>;

// Overlapping strokes distinguish the front and back of the bent ribbon.
export const ribbon = <g fill="none" strokeLinecap="round">
  {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${220+i*50} ${231-Math.abs(4-i)*11}) skewY(${i<=4 ? 12 : -12})`}>
    <path d="M-20 58 C-5 65 -12 -72 4 -57" stroke="#a71942" strokeWidth="21" />
    <path d="M-46 -57 C-26 -78 -39 75 -20 58" stroke="#ff5365" strokeWidth="23" />
    <path d="M-52 -57 C-32 -78 -45 75 -26 58" stroke="#ffad97" strokeWidth="4" />
  </g>)}
  <path d="M674 117 Q739 50 787 133 T869 129" stroke="#fc5768" strokeWidth="12" />
</g>;

export const defensePrint = <g>{ground}{membrane}{ribbon}</g>;

export const signal = <g fill="#ff5365">
  {Array.from({ length: 112 }, (_, i) => <circle key={i} r={4+i%5}
    cx={870 - Math.floor((i/112)**2 * 700)} cy={50 + (i*137)%440} />)}
</g>;

export const neutrophil = <g transform="translate(260 270)">
  <path d="M-118 0 C-166 -82 -50 -151 26 -114 S109 -71 138 -22 S110 40 92 78 S-27 153 -80 91 S-99 48 -118 0" fill="#ffeacc" stroke="#efa89a" strokeWidth="7" />
  <path d="M-57 26 Q-51 -80 4 -42 T58 25" stroke="#793450" strokeWidth="16" fill="none" />
  {[-55, 0, 55].map(x => <ellipse key={x} cx={x} cy={x ? 18 : -46} rx="30" ry="41" fill="#793450" />)}
  {Array.from({ length: 46 }, (_, i) => <circle key={i} r="3" cx={i*41%150-75} cy={i*29%144-72} fill="#c57179" />)}
</g>;
