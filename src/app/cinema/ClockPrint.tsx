// Dimensionless illustration only. The trace and its sample dots share the same curve.
const silver = "#e3edf9";
const blue = "#7db9ff";
const pulse = (x: number, center: number, spread: number) =>
  Math.exp(-(((x - center) / spread) ** 2));
const height = (x: number) => 240 * pulse(x, 391, x < 391 ? 34 : 73)
  + 77 * pulse(x, 640, 44) + 31 * pulse(x, 180, 26);
const curve = Array.from({ length: 201 }, (_, i) => {
  const x = 80 + i * 4;
  return (i ? "L" : "M") + x + " " + (385 - height(x)).toFixed(2);
}).join(" ");

const stock = <g>
  <rect width="960" height="540" fill="#07152e" />
  {[16, 926].map(x => <g key={x}>
    {Array.from({ length: 15 }, (_, i) => <rect key={i} x={x} y={7+i*36} width="18" height="22" rx="3" fill="#8396b4" />)}
  </g>)}
  {Array.from({ length: 57 }, (_, i) => <circle key={i} cx={66 + i*197%833} cy={27 + i*119%479} r={i%3+1} fill="#6581a5" />)}
</g>;

const dial = <g>
  {[146, 162, 212, 233].map(r => <circle key={r} cx="480" cy="270" r={r} stroke="#526e98" fill="none" strokeWidth="2" />)}
  {Array.from({ length: 60 }, (_, i) => <path key={i} transform={`rotate(${i*6} 480 270)`}
    d={i%5 ? "M480 64v11" : "M480 57v33"} stroke={i%5 ? "#849cbd" : silver} strokeWidth={i%5 ? 3 : 6} />)}
  <path d="M581 155a56 56 0 1 0 62 74a66 66 0 0 1 -62 -74" fill={silver} />
</g>;

const trace = <g fill="none" strokeLinejoin="round">
  {Array.from({ length: 9 }, (_, i) => <path key={i} d={curve} transform={`translate(0 ${9*(i+1)})`} stroke="#5286ca" strokeWidth="2" opacity={1-i*.1} />)}
  <path d={curve} stroke={silver} strokeWidth="7" />
</g>;

export const clockPrint = <g>{stock}{dial}{trace}</g>;

const nights = <g>
  {["Earlier sleep", "Later sleep"].map((label, i) => <g key={label} transform={`translate(0 ${i*224})`}>
    <text x="86" y="72" fontSize="35" fill={silver}>{label}</text>
    <path d="M80 226H880" stroke="#4e709d" strokeWidth="2" />
    <g transform={`translate(${i*165} 0)`}>
      <path d="M317 84V242" stroke={blue} strokeWidth="8" />
      <path d={`M${80-i*165} 226H300C350 226 343 93 399 93S433 226 542 226H${880-i*165}`} stroke={silver} strokeWidth="7" fill="none" />
    </g>
  </g>)}
</g>;

export function ClockFilm({ index, fraction }: { index: number; fraction: number }) {
  const x = index === 2 ? 120 + 720 * fraction : 80 + 800 * fraction;
  return <>
    {stock}
    {index === 0 && <>{dial}
      <g transform={`rotate(${-120 + 240*fraction} 480 270)`} stroke={blue} strokeWidth="5">
        <path d="M480 270V103" /><circle cx="480" cy="270" r="8" fill={blue} />
      </g>
      {trace}
    </>}
    {index === 1 && nights}
    {index === 2 && <>
      <text x="80" y="82" fontSize="34" fill={silver}>Blood samples · illustrative</text>
      <path d={curve} stroke="#84ade0" strokeWidth="5" fill="none" />
      {Array.from({ length: 19 }, (_, i) => {
        const sample = 120 + 40*i;
        return <circle key={i} cx={sample} cy={385-height(sample)} r="10" fill={silver} data-pending={sample > x && i > 0 ? "" : undefined} />;
      })}
    </>}
    {index > 0 && <g transform={`translate(${x} 0)`} data-sweep="">
      <path d="M0 99V484" stroke={silver} strokeWidth="3" strokeDasharray="8 7" />
      <path d="M-10 484H10L0 468Z" fill={silver} />
    </g>}
  </>;
}
