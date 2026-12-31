const sea = "#031b2b", mint = "#65f3db", silver = "#e1f4ff";
const tau = 2 * Math.PI;
const range = (length: number) => Array.from({length}, (_, i) => i);
const ease = (x: number) => (1 - Math.cos(Math.PI * Math.min(1, x))) / 2;

const water = <g>
  <rect width="960" height="540" fill={sea} />
  {range(112).map(i => <circle key={i} cx={(i*317)%960} cy={(i*i*29)%540}
    r={i%4 === 0 ? 2 : 1} fill={silver} opacity={.08+i%6*.045} />)}
</g>;

function Slide({ amount }: { amount: number }) {
  return <g>
    <path d="M480 111V424" stroke={mint} strokeDasharray="6 9" strokeWidth="3" />
    {[-1,1].map(side => <g key={side} transform={`translate(${480+side*amount*108} ${270+side*(18+amount*39)})`}>
      {[-1,1].map(row => <g key={row} transform={`translate(0 ${row*8})`}>
        <path d="M-291 0H291" stroke="#276079" strokeWidth="15" strokeLinecap="round" />
        <path d="M-291 -2H291" stroke={silver} strokeWidth="9" strokeDasharray="13 3" />
      </g>)}
      <path d="M0 -26V26" stroke={mint} strokeWidth="8" />
      <path d={`M0 ${side*44}l-12 ${side*15}h24Z`} fill={mint} />
    </g>)}
  </g>;
}

// Integrate the tangent along equal-length segments so each bend travels
// without stretching the centerline. The two offset rails are schematic.
function centerline(phase: number, amplitude: number) {
  let x = 99, y = 270;
  const points = [];
  for (let i=0; i<=96; i++) {
    const position = tau*(1.45*i/96-phase);
    const angle = .82*amplitude*Math.sin(position);
    const dx = Math.cos(angle), dy = Math.sin(angle);
    points.push({ x, y, dx, dy, bend: Math.cos(position) });
    x += 8.45*dx;
    y += 8.45*dy;
  }
  return points;
}

export function Bundle({ phase, amplitude = 1, markers = true }: {
  phase: number; amplitude?: number; markers?: boolean;
}) {
  const points = centerline(phase, amplitude);
  const path = (offset: number) => points.map(({x,y,dx,dy},i) =>
    (i ? "L" : "M") + (x-offset*dy).toFixed(2) + " " + (y+offset*dx).toFixed(2)).join("");
  return <g>
    <path d={path(0)} fill="none" stroke="#0c4251" strokeWidth="83" opacity=".64" strokeLinecap="round" />
    {points.map(({x,y,dx,dy},i) => i%6===0 && <path key={i}
      d={`M${x-25*dy} ${y+25*dx}l${50*dy} ${-50*dx}`} stroke="#699eae" strokeWidth="3" />)}
    {[-1,1].map(side => <g key={side}>
      <path d={path(side*26)} fill="none" stroke="#417693" strokeWidth="16" strokeLinecap="round" />
      <path d={path(side*27)} fill="none" stroke={silver} strokeWidth="9" strokeDasharray="12 2" />
      {markers && points.map(({x,y,dy,dx,bend},i) => {
        if (i%3!==1) return null;
        const quiet = side*bend>.58 && i%6===1;
        return <g key={i} transform={`matrix(${dx} ${dy} ${-dy} ${dx} ${x} ${y})`}>
          <path d={`M-6 ${side*22}L0 ${side*11}`} stroke={mint} strokeWidth="4" />
          <circle cy={side*10} r={quiet ? 8 : 5} fill={quiet ? sea : mint} stroke={quiet ? silver : mint} strokeWidth="3" />
        </g>;
      })}
    </g>)}
    <circle cx="99" cy="270" r="33" fill={sea} stroke={mint} strokeWidth="4" />
    <circle cx="99" cy="270" r="17" fill="#218a91" stroke={silver} strokeWidth="3" />
  </g>;
}

export function WavePlate({ linked, phase, markers = true }: {
  linked: boolean; phase: number; markers?: boolean;
}) {
  return <g>
    {water}
    {linked ? <Bundle phase={phase} markers={markers} /> : <Slide amount={Math.sin(phase*tau)} />}
  </g>;
}

export function WaveFilm({ index, fraction }: { index: number; fraction: number }) {
  const close = index===1 ? 1 : 1-ease(fraction*2);
  const zoom = 1+.54*close;
  const phase = index===1 ? fraction*.5 : .5+fraction*2;
  const amplitude = index===1 ? ease(fraction) : 1;
  const focus = 270+close*amplitude*62*Math.cos(phase*tau);
  return <g fontFamily="monospace" textAnchor="start">
    {water}
    {index===0 ? <Slide amount={ease(fraction)} /> :
      <g transform={`translate(480 270) scale(${zoom}) translate(-480 ${-focus})`}>
        <Bundle phase={phase} amplitude={amplitude} />
      </g>}
    <path d="M33 87V32H88M872 32H927V87M33 453V508H88M872 508H927V453" stroke="#629cae" fill="none" strokeWidth="2" />
    <text x="57" y="78" fill={mint} fontSize="26" letterSpacing="2">{["I / THE SLIDE","II / THE BEND","III / THE BEAT"][index]}</text>
    <text x="899" y="480" textAnchor="end" fill={silver} fontSize="23">{index===0 ? "1971 / RECONSTRUCTION" : "OPEN RINGS / INACTIVE"}</text>
  </g>;
}
