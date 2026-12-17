import Link from "next/link";

const variants = {
  16: { width: 2.2, accent: 2.8, paths: ["M6 2.5H3.5v11H6", "M8.5 8h5"] },
  24: { width: 1.8, accent: 2.4, paths: ["M9 3.5H5.5v17H9", "M12.5 8h7", "M12.5 12h5", "M12.5 16h7"] },
  32: { width: 2.2, accent: 2.8, paths: ["M12 4H7.5v24H12", "M16 10h9", "M16 16h6", "M16 22h9"] },
};

type MarkProps = {
  size?: number;
  className?: string;
  tone?: "ink" | "reverse" | "mono" | "theme";
};

export function Mark({ size = 28, className, tone = "theme" }: MarkProps) {
  const box = size < 20 ? 16 : size < 32 ? 24 : 32;
  const { width, accent, paths } = variants[box];
  const stroke = tone === "reverse" ? "#f5f8fc" : tone === "ink" ? "#101d32" : "currentColor";
  const tick = tone === "reverse" ? "#82cab8" : tone === "mono" ? stroke : "#176354";
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${box} ${box}`}
      width={size} height={size} aria-hidden="true" className={className}
      fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round">
      {paths.map((d, i) => i === paths.length / 2
        ? <path key={d} d={d} stroke={tick} strokeWidth={accent} />
        : <path key={d} d={d} />)}
    </svg>
  );
}

export function Lockup() {
  return (
    <Link prefetch={false} href="/" className="brand-lockup inline-flex items-center font-serif tracking-tight whitespace-nowrap text-ink">
      <Mark tone="ink" className="shrink-0 stroke-ink" />
      <span>Protein Peptide</span>
    </Link>
  );
}
