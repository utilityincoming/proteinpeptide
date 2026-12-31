const silver = "#ccdce9";
const amber = "#ffbd56";
const ease = (t: number) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, t)))) / 2;

function Ring({ open }: { open: number }) {
  return <g fill="none" stroke={open > .5 ? silver : amber} transform={`rotate(${-90+55*open})`}>
    <circle r="24" opacity=".1" strokeWidth="16" strokeDasharray={`${151-46*open} 160`} />
    <circle r="22" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${139-42*open} 150`} />
  </g>;
}

// The contours are illustrative. No molecular coordinates or kinetic data drive this shot.
export function SilenceFilm({ index, fraction: t }: { index: number; fraction: number }) {
  const end = index === 2;
  const opening = ease((t-.34)*3);
  const closing = ease((t-.58)*3);
  return <g fontFamily="Arial, sans-serif" fill={silver}>
    <rect width="960" height="540" fill="#061427" />
    <g opacity={end ? 1-closing : 1}>
      <text x="42" y="49" fontSize="24" letterSpacing="3">0{index+1} / {["ECHO","ERASURE","SILENCE"][index]}</text>
      <g transform="translate(480 265)">
        {index === 1 ? <>
          {[0,180].map(angle => <g key={angle} transform={`rotate(${angle})`}>
            {Array.from({ length: 12 }, (_, i) => <path key={i}
              d={`M-510 ${-45-i*9} C-210 ${-175-i*5} -160 ${-135-i*5} -67 ${-105-i*6} S95 ${-72-i*6} 183 ${-98-i*6} S375 ${-110-i*6} 510 ${-15-i*8}`}
              fill="none" stroke={silver} opacity={.9-i*.065} strokeWidth="2" />)}
          </g>)}
          <g transform={`translate(${-325*(1-ease(t*3)) + 290*ease((t-.8)*5)} 0) scale(2.25)`}>
            <Ring open={opening} />
          </g>
        </> : <>
          {[64,105,146,187,228].map(r => <ellipse key={r} rx={r*1.58} ry={r} fill="none" stroke="#254058" strokeDasharray="2 7" strokeWidth="2" />)}
          {!end && <circle r={14+42*ease(t)} fill={amber} opacity={1-ease(t*1.6)} />}
          {Array.from({ length: 19 }, (_, i) => {
            const angle = i*2.4;
            const r = (72+Math.sqrt(i)*32)*(end ? 1 : .68+.32*ease(t));
            const open = end ? ease((t-i*.026)*6) : 0;
            return <g key={i} opacity={1-.8*open} transform={`translate(${r*1.58*Math.cos(angle)} ${r*Math.sin(angle)}) rotate(${i*31}) scale(${.7+.22*Math.cos(i+t*5)})`}>
              <Ring open={open} />
            </g>;
          })}
        </>}
      </g>
      {index === 1 && <g fontSize="32">
        <text x="42" y="494">PDE4D</text>
        <text x="918" y="494" textAnchor="end" fill={opening > .5 ? silver : amber}>{opening > .5 ? "5′-AMP" : "Cyclic AMP"}</text>
      </g>}
    </g>
    {end && <g opacity={closing} textAnchor="middle" fontSize="47" fontFamily="Georgia, serif">
      <text x="480" y="255">A message that never ends</text>
      <text x="480" y="316" fontStyle="italic">loses its meaning.</text>
    </g>}
  </g>;
}
