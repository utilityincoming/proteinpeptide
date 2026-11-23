import { ImageResponse } from "next/og";

export const alt = "Protein Peptide, a reference for proteins and peptides with sources for each claim.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chain = [
  { x: 816, y: 314, color: "#7ccaff" },
  { x: 914, y: 216, color: "#eff9f6" },
  { x: 1012, y: 314, color: "#72d2a6" },
  { x: 1110, y: 216, color: "#7ccaff" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#10262d",
          backgroundImage: "radial-gradient(ellipse at 88% 48%, #214955, #10262d 68%)",
          color: "#f5faf9",
        }}
      >
        <span style={{ color: "#9fe2c3", fontSize: 28, fontWeight: 700 }}>
          Protein Peptide
        </span>

        <div style={{ display: "flex", flexDirection: "column", width: 690 }}>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.06 }}>
            A reference for proteins and peptides
          </span>
          <span style={{ color: "#d5e9e8", fontSize: 30, marginTop: 24 }}>
            See the evidence and source date for each claim.
          </span>
        </div>

        <span style={{ color: "#9fe2c3", fontSize: 24 }}>proteinpeptide.com</span>

        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M816 314L914 216L1012 314L1110 216" fill="none" stroke="#81a3ab" strokeWidth="5" />
          {chain.map(({ x, y, color }) => (
            <g key={x}>
              <circle cx={x} cy={y} r="37" stroke={color} strokeWidth="1" fill="none" />
              <circle cx={x} cy={y} r="23" fill={color} />
            </g>
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
