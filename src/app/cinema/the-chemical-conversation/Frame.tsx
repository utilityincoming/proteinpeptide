import { movements } from "@/lib/cinema-volume-two";

const copper = "#ffad78";
const blue = "#9fdaef";
const verdigris = "#6be0c2";

function Peptide() {
  return <g stroke={copper} strokeWidth="5" fill="#c87848">
    <path d="M0 -26L23 -13V13L0 26L-23 13V-13ZM-23 -13L-45 -25L-67 -13L-89 -25" fill="none" />
    {[[0,-26],[23,-13],[23,13],[0,26],[-23,13],[-23,-13],[-45,-25],[-67,-13],[-89,-25]].map(([x,y]) =>
      <circle key={x + "/" + y} cx={x} cy={y} r="7" />)}
  </g>;
}

function Membrane() {
  return <g stroke="#85a9c1" strokeWidth="2" opacity=".68">
    {[1,-1].map(side => <g key={side} transform={"translate(0 262) scale(1 " + side + ")"}>
      {Array.from({ length: 37 }, (_,i) => <g key={i} transform={"translate(" + (48+i*24) + " 0)"}>
        <circle cy="48" r="7" fill="#46668c" /><path d="M-3 41V24L-7 7M3 41V5" fill="none" />
      </g>)}
    </g>)}
  </g>;
}

function ease(n: number) {
  const x = Math.min(1, Math.max(0, n));
  return x*x*(3-2*x);
}

export function Frame({ index, fraction: f, plate = false }: { index: number; fraction: number; plate?: boolean }) {
  const shot = movements[index];
  const bind = ease(f * 2);
  const couple = ease(2*f-1);
  const channel = ease(2.2*f);
  return <svg xmlns="http://www.w3.org/2000/svg" width="960" height={plate ? 680 : 540}
    viewBox={plate ? "0 0 960 680" : "0 0 960 540"} role="img" aria-label={shot.drawing}
    fontFamily="sans-serif" fontSize="26" fill="#f4f1de">
    <title>{shot.title}</title><desc>{shot.drawing}</desc>
    <rect width="960" height="540" fill="#08182f" />
    <g fill="none" stroke="#346182" strokeWidth="1">
      {[122,172,222,272,322,372].map(r => <circle key={r} cx="480" cy="270" r={r} opacity=".55" />)}
      <path d="M480 28V512M32 270H928" strokeDasharray="3 9" />
      {Array.from({ length: 72 }, (_,i) => <path key={i} transform={"rotate(" + i*5 + " 480 270)"}
        d={i%6 ? "M480 43v9" : "M480 35v17"} stroke={i%6 ? "#4e7085" : copper} />)}
    </g>
    {index === 0 && <>
      <path d="M0 79C290 112 216 38 348 81Q462 104 440 270Q389 433 0 327" fill="#143854" fillOpacity=".85" stroke={verdigris} strokeWidth="5" />
      {[70,122,174].map(y => <path key={y} d={"M0 " + y + " Q120 210 288 196"} fill="none" stroke="#528c9c" strokeWidth="2" />)}
      <circle cx="344" cy="207" r="61" stroke={blue} fill="none" strokeDasharray="5 5" />
      <path d="M35 410Q430 290 925 372M35 476Q430 356 925 438" stroke="#995c48" strokeWidth="3" fill="none" />
      {[0,1,2].map(i => {
        const t = ease((f*1.45-i*.22));
        return <g key={i} transform={`translate(${330+520*t+i*14} ${188+i*19+180*Math.sin(t*1.67)}) rotate(${50*t-i*28}) scale(.68)`}><Peptide /></g>;
      })}
      <text x="62" y="285">Nerve ending</text><text x="642" y="472">Bloodstream</text>
      <text x="640" y="135" fill={copper}>Vasopressin</text>
    </>}
    {index === 1 && <>
      <Membrane />
      <g stroke={verdigris} fill="#18555f" strokeWidth="3">
        {[0,6,1,5,2,4,3].map(i => <g key={i} transform={`translate(${348+i*44} ${160+18*(i%2)}) rotate(${(i-3)*3+(i===5 ? -14*couple : 0)})`}>
          <rect x="-19" width="38" height="194" rx="19" fillOpacity=".91" />
          {Array.from({length:11},(_,j)=><path key={j} d={`M-16 ${j*15+25}q18 2 32 -12`} fill="none" />)}
        </g>)}
      </g>
      <g transform={`translate(${634-147*bind} ${82+116*bind}) rotate(${-21*bind})`}><Peptide /></g>
      <g transform={`translate(486 ${465-58*couple})`} stroke={blue} fill="#214871" strokeWidth="4">
        <ellipse cx="69" cy="10" rx="69" ry="37" />
        <path d="M-55 -35Q-122 12 -57 41Q27 63 46 0L35 -29L58 -64L36 -71L3 -40Z" />
        <text x="-33" y="16" fill={blue} stroke="none">Gs</text>
      </g>
      <text x="52" y="98" fill={copper}>Blood side</text><text x="680" y="175" fill={verdigris}>V2 receptor</text>
      <text x="56" y="446">Cell interior</text>
    </>}
    {index === 2 && <>
      <Membrane />
      <g transform={`translate(480 ${400-138*channel})`}>
        {[-1,1].map(side => <g key={side} transform={"scale(" + side + " 1)"}>
          {Array.from({length: 13},(_,i) => <path key={i} d={`M${70+i*6} -102 Q${-20+i*9} 0 ${70+i*6} 102`}
            stroke={verdigris} strokeWidth="7" strokeOpacity={1-i*.056} fill="none" />)}
        </g>)}
      </g>
      {Array.from({ length: 7 }, (_,i) => {
        const t = Math.max(0,(f-.45)*3.2-i*.15);
        return <circle key={i} cx={480+Math.sin(i*12+f*6)*90*Math.max(0,1-2*t)} cy={75+i*13+t*350}
          r="10" fill={blue} opacity={1-ease((t-1)*5)} />;
      })}
      <text x="50" y="96">Tubule</text><text x="710" y="116" fill={blue}>Water</text>
      <text x="62" y="445">Cell interior</text><text x="660" y="383" fill={verdigris}>Aquaporin-2</text>
    </>}
    {plate && <g fill="#101e31">
      <rect y="540" width="960" height="140" fill="#fff8e9" />
      <text x="34" y="580">007 / 0{index+1} · {shot.title} · Schematic</text>
      <text x="34" y="620" fontSize="19">{shot.drawing}</text>
      <text x="34" y="654" fontSize="18">ProteinPeptide · {shot.source}</text>
    </g>}
  </svg>;
}
