const night = "#210f19", ivory = "#fff0cd", red = "#f24962", rose = "#ff9c9c", ice = "#9fdfed";
const range = (length: number) => Array.from({length}, (_, i) => i);
const ease = (n: number) => (1-Math.cos(Math.PI*Math.max(0,Math.min(1,n))))/2;

const filament = <g>
  {[1,-1].map(side => <g key={side}>
    {range(25).map(i => <g key={i} transform={`translate(${(i-12)*42+side*10} ${side*17*Math.cos(i*.48)}) rotate(${side*24})`}>
      <ellipse rx="30" ry="26" fill={side===1 ? "#a42c4b" : red} stroke="#5b152b" strokeWidth="3" />
      <path d="M-26 3Q-19 -33 15 -17Q-13 -17 -26 3" fill={rose} />
      <path d="M-22 11Q12 22 23 -9Q27 25 -10 21Z" fill="#851832" />
    </g>)}
  </g>)}
</g>;

// The lever pivots about the support. Its tip stays registered to the same
// actin site while the filament slides, or strains against a fixed load.
function Head({ slide, gap = 0, strain = 0 }: { slide: number; gap?: number; strain?: number }) {
  const tip = 411+138*slide;
  const lever = `M480 430 Q${480+strain*60} 346 ${tip} ${267+gap}`;
  return <g>
    <path d={lever} stroke="#93634c" strokeWidth="47" strokeLinecap="round" fill="none" />
    <path d={lever} stroke={ivory} strokeWidth="30" strokeLinecap="round" fill="none" />
    <g transform={`translate(${tip} ${267+gap})`}>
      <path d="M-21 28C-71 12 -98 -31 -61 -67Q-29 -90 31 -69C96 -53 70 17 27 22Z" fill={ivory} stroke="#723939" strokeWidth="4" />
      <path d="M-74 -36 Q-47 10 57 -14Q20 58 -41 13Z" fill="#d5986e" />
      <path d="M-54 -48Q-12 -89 42 -46Q-10 -64 -54 -48" fill="white" />
      <circle r="15" fill={night} stroke="#ffe3a9" strokeWidth="5" />
    </g>
    <circle cx="480" cy="430" r="26" fill={night} stroke={ivory} strokeWidth="8" />
  </g>;
}

export function Trap({ fixed, pull, gap = 0, head = true, arrows = true }: {
  fixed: boolean; pull: number; gap?: number; head?: boolean; arrows?: boolean;
}) {
  const move = fixed ? 0 : .25*pull;
  return <g>
    {[195,691].map(x => <g key={x}>
      <path d={`M${x-55} 74L${x+55} 274H${x-55}L${x+55} 74Z`} fill={ice} opacity=".11" />
      <path d={`M${x} 76V292`} stroke={ice} strokeWidth="3" strokeDasharray="7 7" />
    </g>)}
    {head && <g>
      <path d="M355 493Q480 344 605 493Z" fill="#664149" />
      <Head slide={move} gap={gap} strain={fixed ? pull : 0} />
    </g>}
    <g transform={`translate(${138*move} 0)`}>
      <g transform="translate(443 174) scale(.46)">{filament}</g>
      {[195,691].map(x => <g key={x} transform={`translate(${x} 174)`}>
        <circle r="53" fill="#315269" fillOpacity=".67" stroke={ice} strokeWidth="4" />
        <circle r="43" stroke={ice} fill="none" strokeOpacity=".4" strokeWidth="3" />
        <circle cx="-19" cy="-21" r="10" fill="#f1ffff" />
        <path d="M-33 28Q11 42 38 -8Q33 55 -33 28" fill={ice} />
      </g>)}
    </g>
    {arrows && fixed && <g opacity={pull} strokeWidth="8" fill="none">
      <path d="M432 106H592l-21 -19m21 19l-21 19" stroke={ivory} />
      <path d="M389 106H229l21 -19m-21 19l21 19" stroke={ice} />
    </g>}
  </g>;
}

function Muscle({ t }: { t: number }) {
  const half = 357-74*ease((t-.25)*1.45);
  return <g transform={`translate(480 270) scale(${1.25-.77*ease(t*1.8)})`}>
    {[-1,0,1].map(unit => <g key={unit} transform={`translate(${2*half*unit} 0)`}>
      {[-2,-1,0,1,2].map(row => <g key={row} transform={`translate(0 ${row*157})`}>
        <path d="M-204 0H204" stroke="#caa77f" strokeWidth="20" strokeLinecap="round" />
        {[-1,1].map(side => <g key={side} transform={`scale(${side} 1)`}>
          <path d={`M${half} -79v158`} stroke={rose} strokeWidth="10" />
          {[-1,1].map(sign => <g key={sign} transform={`scale(1 ${sign})`}>
            <g transform={`translate(${half-244} 60)`}>
              <path d="M0 0H244" stroke="#ac243e" strokeWidth="18" />
              <path d="M0 -4H244" stroke={rose} strokeWidth="9" strokeDasharray="8 3" />
              <path d="M4 4H244" stroke={red} strokeWidth="9" strokeDasharray="8 3" />
            </g>
            {[102,148,194].map((x,i) => {
              const swing = Math.sin(13*t+row+i*2+sign);
              return <g key={x} transform={`translate(${x} 0) rotate(${swing*26})`}>
                <path d="M0 0V39" stroke={ivory} strokeWidth="7" />
                <ellipse cy="42" rx="14" ry="9" fill={ivory} />
              </g>;
            })}
          </g>)}
        </g>)}
      </g>)}
    </g>)}
  </g>;
}

export function ForceFilm({ index, fraction }: { index: number; fraction: number }) {
  const pull = ease((fraction-.31)*1.8);
  const fixed = fraction >= .5;
  return <g fontFamily="monospace" textAnchor="start">
    <rect width="960" height="540" fill={night} />
    {index===0 ? <>
      <path d="M0 439H960" stroke="#74454b" strokeWidth="50" />
      <path d="M0 425H960" stroke="#bb836e" strokeWidth="7" />
      <Head slide={pull} gap={54*(1-ease(fraction*3.5))} />
      <g transform={`translate(${411+138*pull} 160) scale(1.09 1)`}>{filament}</g>
    </> : index===1 ? <Trap fixed={fixed} pull={ease((fixed ? fraction-.5 : fraction)*3.4)} /> :
      <Muscle t={fraction} />}
    <rect width="960" height="68" fill={night} opacity=".95" />
    <text x="38" y="46" fill={rose} fontSize="26" letterSpacing="2">{["I / THE CATCH","II / THE BALANCE","III / THE CHORUS"][index]}</text>
    {index===1 && <text x="918" y="46" textAnchor="end" fill={ivory} fontSize="26">{fixed ? "ISOMETRIC" : "LOW LOAD"}</text>}
  </g>;
}
