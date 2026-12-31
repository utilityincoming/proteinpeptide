// Dimensionless first-order clearance. A unit pulse ends at the cut between films.
export function amount(t: number, input: number, rate: number) {
  const rise = Math.min(t, 1);
  if (!rate) return input * rise;
  return input * -Math.expm1(-rate * rise) / rate * Math.exp(-rate * (t-rise));
}

export function Trace({ input, rate, progress }: { input: number; rate: number; progress?: number }) {
  const y = (t: number, p: number, k: number) => 209 - 44 * amount(t,p,k);
  function curve(p: number, k: number) {
    return Array.from({ length: 101 }, (_, i) => (i ? "L" : "M") + (30+i*6) + " " + y(i/50,p,k)).join(" ");
  }
  return <svg viewBox="0 0 660 278" width="660" height="278" className="block w-full h-auto" role="img"
    aria-label="Relative cyclic AMP during production in Film 009 and after shutoff in Film 010. Amber shows the selected model. Dashed silver shows the reference.">
    <rect width="660" height="278" fill="#061427" />
    <g stroke="#52667a" fill="none" strokeWidth="2">
      <path d="M30 26V209H630M330 26V209" />
      <path d={curve(3,1)} stroke="#ccdce9" strokeDasharray="8 6" strokeWidth="4" />
      <path d={curve(input,rate)} stroke="#ffbd56" strokeWidth="4" />
    </g>
    {progress !== undefined && <g transform={`translate(${30+300*progress} 0)`}>
      <path d="M0 26V209" stroke="white" strokeWidth="2" />
      <circle cy={y(progress,input,rate)} r="7" fill="white" />
    </g>}
    <g fontFamily="Arial, sans-serif" fontSize="24" fill="#ccdce9" textAnchor="middle">
      <text x="180" y="250">009 · Source on</text><text x="480" y="250">010 · Source off</text>
    </g>
  </svg>;
}
