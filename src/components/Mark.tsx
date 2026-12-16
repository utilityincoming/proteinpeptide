const variants = {
  16: [2.5, 7, 3.5, 13.5, 2.8, 1.9, 2.6],
  24: [4, 9.5, 5.5, 16.5, 3.2, 2.3, 3.1],
  32: [4, 12, 7, 21, 3.4, 2.7, 3.6],
};

export function Mark({ size = 28, className }: { size?: number; className?: string }) {
  const box = size < 24 ? 16 : size < 32 ? 24 : 32;
  const [top, y, left, base, stroke, outer, center] = variants[box];
  const x = box / 2;
  return (
    <svg viewBox={`0 0 ${box} ${box}`} width={size} height={size} aria-hidden="true" className={className}>
      <path d={`M${x} ${top}V${y}L${left} ${base}M${x} ${y}L${box-left} ${base}`}
        fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
      <circle cx={left} cy={base} r={outer} fill="currentColor" />
      <circle cx={box-left} cy={base} r={outer} fill="currentColor" />
      <circle cx={x} cy={y} r={center} fill="#176354" />
    </svg>
  );
}
