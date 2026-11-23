import { ImageResponse } from "next/og";

export const alt = "Proteins and peptides, explained. An illustrated guide and a catalog with sourced claims.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chain = [
  { x: 816, y: 314, color: "#194fb3" },
  { x: 914, y: 216, color: "#ffffff" },
  { x: 1012, y: 314, color: "#176354" },
  { x: 1110, y: 216, color: "#194fb3" },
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
          backgroundColor: "#f5f8fc",
          backgroundImage: "radial-gradient(ellipse at 88% 48%, #e1edfd, #f5f8fc 68%)",
          color: "#101d32",
        }}
      >
        <span style={{ color: "#194fb3", fontSize: 28, fontWeight: 700 }}>
          Protein Peptide
        </span>

        <div style={{ display: "flex", flexDirection: "column", width: 690 }}>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.06 }}>
            Proteins and peptides, explained
          </span>
          <span style={{ color: "#354963", fontSize: 30, marginTop: 24 }}>
            An illustrated guide and a catalog with sourced claims.
          </span>
        </div>

        <span style={{ color: "#194fb3", fontSize: 24 }}>proteinpeptide.com</span>

        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M816 314L914 216L1012 314L1110 216" fill="none" stroke="#526981" strokeWidth="5" />
          {chain.map(({ x, y, color }) => (
            <g key={x}>
              <circle cx={x} cy={y} r="37" stroke={color === "#ffffff" ? "#526981" : color} strokeWidth="1" fill="none" />
              <circle cx={x} cy={y} r="23" fill={color} />
            </g>
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
