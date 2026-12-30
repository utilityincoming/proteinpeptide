import { receptorPrint } from "./ReceptorPrint";

export function RecognitionFilm({ index, fraction }: { index: number; fraction: number }) {
  const [x,y] = [[435, 85], [483, 224], [515, 365]][index];
  const zoom = 1 + .65 * Math.sin(Math.PI * fraction) ** 2;
  return <g transform={`translate(${x} ${y}) scale(${zoom}) translate(${-x} ${-y})`}>
        {receptorPrint}
        <circle cx={x} cy={y} r="66" fill="none" stroke="#fffbe5" strokeWidth="3" strokeDasharray="6 6" />
      </g>;
}
