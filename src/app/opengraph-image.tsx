import { ImageResponse } from "next/og";

export const alt = "Protein Peptide — claims kept with their sources";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f4f0e8",
          color: "#1c1915",
          display: "flex",
          flexDirection: "column",
          padding: "68px 76px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 36,
              height: 44,
              border: "3px solid #1c1915",
              marginRight: 8,
            }}
          />
          <div style={{ width: 12, height: 3, background: "#1c1915" }} />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 8,
              background: "#1f4d48",
              marginLeft: 2,
              marginRight: 2,
            }}
          />
          <div style={{ width: 10, height: 3, background: "#1c1915" }} />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 8,
              background: "#1c1915",
              marginLeft: 2,
            }}
          />
          <div
            style={{
              marginLeft: 22,
              fontSize: 22,
              letterSpacing: "0.16em",
              color: "#6e655c",
              fontFamily: "sans-serif",
            }}
          >
            PROTEINPEPTIDE.COM
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 48 }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
            <span>Claims, kept with their</span>
            <span style={{ color: "#1d5fa8" }}>sources.</span>
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              lineHeight: 1.35,
              color: "#3c362f",
              maxWidth: 860,
            }}
          >
            Proteins and peptides share one record. Each sentence carries its own provenance.
          </div>
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#1d5fa8" }} />
          <div style={{ fontSize: 20, fontFamily: "sans-serif", color: "#3c362f" }}>Nitrogen</div>
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 8,
              background: "#fbf8f2",
              border: "2px solid #2a2622",
              marginLeft: 12,
            }}
          />
          <div style={{ fontSize: 20, fontFamily: "sans-serif", color: "#3c362f" }}>Carbon</div>
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 8,
              background: "#1f4d48",
              marginLeft: 12,
            }}
          />
          <div style={{ fontSize: 20, fontFamily: "sans-serif", color: "#3c362f" }}>
            Carbonyl oxygen
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
