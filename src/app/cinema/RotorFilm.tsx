const gold = "#ffce62", silver = "#d4e0ed", night = "#07152e", lime = "#bcff88";
const series = (length: number) => Array.from({ length }, (_, i) => i);
const ease = (t: number) => (1-Math.cos(Math.PI*t))/2;

const scale = <g fill="none" stroke="#7594b7">
  <circle r="224" strokeWidth="1.5" />
  {series(90).map(i => <path key={i} transform={`rotate(${4*i})`}
    d={i%30 === 0 ? "M0 -241V-195" : i%5 ? "M0 -222V-217" : "M0 -225V-209"}
    stroke={i%30 ? "#7594b7" : gold} strokeWidth={i%30 ? 2 : 4} />)}
</g>;

const membrane = <g>
  <rect y="138" width="960" height="81" fill="#1b3655" />
  {series(40).map(i => <g key={i} transform={`translate(${i*25} 136)`}>
    <path d="M-5 0V31M4 0L9 33M-5 84V51M5 84L0 50" stroke="#728aa7" strokeWidth="4" />
    {[0,84].map(y => <circle key={y} cy={y} r="10" fill="#b6c8db" />)}
  </g>)}
  <path d="M341 145Q308 218 327 295T384 447L461 452" fill="none" stroke="#8fa9cc" strokeWidth="19" />
  <path d="M345 150Q319 210 335 295T390 440" stroke={silver} fill="none" strokeWidth="4" />
  <path d="M373 328Q460 268 586 328L581 443Q490 502 373 443Z" fill="#466381" />
  {[-1,0,1].map(i => <g key={i} transform={`translate(${480+i*83} ${378-Math.abs(i)*8}) rotate(${-10*i})`}>
    <ellipse rx="55" ry="83" fill={i ? "#7793b1" : "#b0c3db"} stroke={night} strokeWidth="4" />
    <path d="M-42 19C-55 -32 -14 -99 28 -54Q-21 -64 -42 19" fill="#e9f3ff" />
    <path d="M-26 56Q15 80 43 -14Q46 91 -26 56" fill="#365678" />
  </g>)}
  <path d="M368 115Q295 119 325 217L376 256L410 158Z" fill="#688bb3" stroke={night} strokeWidth="4" />
</g>;

function Current({ t }: { t: number }) {
  return <g>
    {membrane}
    <rect x="455" y="176" width="50" height="146" rx="18" fill="#a86927" />
    <path d="M469 214V311" stroke={gold} strokeWidth="12" />
    <rect x="373" y="110" width="214" height="133" rx="47" fill="#523516" />
    {series(8).map(i => {
      const theta = Math.PI * ((i+t*8)%8/8-.5);
      return <g key={i} transform={`translate(${480+101*Math.sin(theta)} 177) scale(${Math.cos(theta)} 1)`}>
        <rect x="-18" y="-65" width="36" height="130" rx="17" fill="#d29942" />
        <rect x="-12" y="-58" width="10" height="105" rx="5" fill={gold} />
      </g>;
    })}
    {series(9).map(i => {
      const y = ((i+t*6)%9)*35-25;
      return <g key={i} transform={`translate(${354+16*Math.sin(y/45)} ${y})`} opacity={Math.min(1,(290-y)/70)}>
        <circle r="16" fill={gold} opacity=".16" /><circle r="7" fill="#ffe497" />
      </g>;
    })}
    <g fontSize="30" fill={silver}>
      <text x="612" y="95" fill={gold}>H⁺ flow</text>
      <path d="M590 86H393M609 252H718M609 379H718" stroke="#91add2" strokeWidth="2" />
      <text x="735" y="262">Fₒ</text><text x="735" y="389">F₁</text>
    </g>
  </g>;
}

// Look from the membrane toward F1. Positive SVG angles are clockwise.
export function Crown({ angle, probe = false, showMotor = true }: {
  angle: number; probe?: boolean; showMotor?: boolean;
}) {
  return <g>
    {scale}
    {showMotor && series(6).map(i => {
      const light = i%2 ? 0 : Math.max(0, Math.cos((angle-60*i)*Math.PI/180)) ** 5;
      return <g key={i} transform={`rotate(${60*i}) translate(0 -119)`}>
        <path d="M-58 -28C-32 -95 57 -85 66 -19Q65 28 18 69Q-23 78 -53 38Q-77 0 -58 -28Z"
          fill={i%2 ? "#476482" : "#97b2d0"} stroke={night} strokeWidth="5" />
        <path d="M-56 -5Q-42 -81 34 -49Q-23 -58 -56 -5" fill={silver} />
        <path d="M-42 43Q21 58 52 -27Q60 12 20 54Q0 79 -42 43" fill="#203e61" />
        {i%2===0 && <g>
          <circle r="30" fill={night} stroke={gold} strokeWidth="3" />
          <circle r="46" opacity={light*.35} fill={gold} />
          <circle r={10+light*12} fill={gold} />
        </g>}
      </g>;
    })}
    <g transform={`rotate(${angle})`}>
      {showMotor && <path d="M0 -88Q-73 -18 -33 33Q4 69 39 26Q61 -7 0 -88" fill={gold} stroke={night} strokeWidth="5" />}
      {probe && <g>
        <path d="M0 0V-208" stroke={lime} strokeWidth="22" strokeLinecap="round" opacity=".22" />
        {series(29).map(i => <circle key={i} cx={4*Math.sin(i*.65)} cy={-i*7.4} r="6" fill={i%2 ? lime : "#ecffd2"} />)}
      </g>}
      <circle r="15" fill={night} stroke={silver} strokeWidth="4" />
    </g>
  </g>;
}

export function RotorFilm({ index, fraction }: { index: number; fraction: number }) {
  const probe = index === 2;
  const turns = fraction*3;
  const angle = probe ? -fraction*360 : 120*(Math.floor(turns)+ease(turns%1));
  return <g fontFamily="monospace" textAnchor="start">
    <rect width="960" height="540" fill={night} />
    {series(72).map(i => <circle key={i} cx={i*257%960} cy={i*i*37%540} r={1+i%2} fill="#a5c9f9" opacity=".23" />)}
    {index===0 ? <Current t={fraction} /> : <>
      <g transform={`translate(582 270) scale(${probe ? .94 : .86+.16*ease(fraction)})`}>
        <Crown angle={angle} probe={probe} />
      </g>
      <path d="M52 260H267" stroke={gold} strokeWidth="2" />
      <text x="52" y="236" fill={probe ? lime : silver} fontSize="42">{probe ? "1997" : "F₁"}</text>
      <text x="52" y="310" fill={silver} fontSize="27">{probe ? "ATP spent" : "ATP made"}</text>
    </>}
    <text x="46" y="62" fill={gold} fontSize="24" letterSpacing="2">{["I / THE CURRENT","II / THE CROWN","III / THE WITNESS"][index]}</text>
  </g>;
}
