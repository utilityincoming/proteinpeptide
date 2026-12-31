import { landing } from "../../lib/kinesin";

export function MotorDiagram({ step, inchworm = false, center = false }: {
  step: number; inchworm?: boolean; center?: boolean;
}) {
  const pos = landing(step, inchworm);
  const x = (site: number) => 74 + site * 116;
  const focus = x(center ? pos.center : pos.a);
  return <g fontFamily="Arial, sans-serif" fontSize="36" textAnchor="middle" fill="#fff2d6">
    <rect width="960" height="540" fill="#101d21" />
    <text x="480" y="70">Step {step} · {inchworm ? "Inchworm" : "Hand-over-hand"}</text>
    <path d={`M${x(pos.a)} 268 L${x(pos.center)} 150 L${x(pos.b)} 268`} fill="none" stroke="#fff2d6" strokeWidth="7" />
    <circle cx={x(pos.center)} cy="150" r="14" />
    {[pos.a,pos.b].map((p,i) => <g key={i}>
      <circle cx={x(p)} cy="268" r="48" fill={i ? "#f9a574" : "#68ebe6"} />
      <text x={x(p)} y="281" fill="#101d21">{i ? "B" : "A"}</text>
    </g>)}
    <circle cx={focus} cy={center ? 150 : 268} r={center ? 35 : 56} stroke="#fff2d6" fill="none" strokeWidth="5" />
    {Array.from({length:8},(_,i) => <g key={i}>
      <rect x={x(i)-56} y="333" width="112" height="53" rx="19" fill="#367579" />
      <path d={`M${x(i)} 397v28`} stroke="#fff2d6" strokeWidth="3" />
    </g>)}
    <path d="M74 411H190" stroke="#fff2d6" strokeWidth="4" />
    <text x="132" y="481">8.3 nm</text>
    <text x="868" y="481" textAnchor="end">Tracking {center ? "center" : "head A"}</text>
  </g>;
}
