import type { MolecularClass } from "@/lib/compound";

const glyphs: Record<MolecularClass, string> = {
  metabolic: "M2 17L11 5L23 20L34 6",
  growth_factors: "M3 20L16 11L29 20M16 11V3",
  endocrine: "M3 12L10 3H22L30 12L22 21H10Z",
  globins: "M2 12Q9 -6 17 12T32 12M2 12Q9 30 17 12T32 12",
  growth_hormone_family: "M3 20H12V12H22V4H33M27 10L33 4L27 1",
  hematopoietic: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M26 6a6 6 0 1 1 0 12",
  immunomodulators: "M4 3L18 14L32 3M18 14V22M4 10L12 16M32 10L24 16",
  reproductive: "M3 5Q18 5 18 18Q18 5 33 5M10 20Q18 7 26 20",
  melanocortin: "M3 20A15 15 0 0 1 33 20M10 20A8 8 0 0 1 26 20",
  transferrins: "M15 5A9 9 0 1 0 15 19M21 5A9 9 0 1 1 21 19M13 12H23",
  albumin_family: "M2 12L10 4L18 12L26 4L34 12L26 20L18 12L10 20Z",
  antioxidant_enzymes: "M3 12H12L18 3L24 12H33M12 12L18 21L24 12",
  cardiac_troponins: "M2 13H10L14 4L20 21L25 9L28 13H34",
  ferritins: "M8 3H28L34 12L28 21H8L2 12ZM13 12H23",
  named: "M3 12H9M14 12H22M27 12H33",
};

export function ClassIcon({ class: id, size, className }: {
  class: MolecularClass;
  size: number;
  className?: string;
}) {
  const framed = size < 20;
  return (
    <svg aria-hidden="true" width={size * 1.5} height={size} viewBox="0 0 36 24"
      className={className} fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      {framed && (
        <g className="stroke-rule" strokeWidth="2">
          <path d="M5 3H2.5v18H5" />
          <path d="M5 3H2.5v18H5" transform="translate(36 0) scale(-1 1)" />
        </g>
      )}
      <path d={glyphs[id]} transform={framed ? "translate(7.2 4.8) scale(.6)" : undefined}
        strokeWidth={framed ? 3 : 1.8} />
    </svg>
  );
}
