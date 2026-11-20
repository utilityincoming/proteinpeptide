import { ImageResponse } from "next/og";

export const alt = "Protein Peptide, an evidence-tiered reference";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 42,
              height: 50,
              border: "4px solid #1c1915",
              marginRight: 10,
            }}
          />
          <div style={{ width: 14, height: 4, background: "#1c1915", marginRight: 2 }} />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: "#1f4d48",
              marginRight: 2,
            }}
          />
          <div style={{ width: 10, height: 4, background: "#1c1915", marginRight: 2 }} />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: "#1c1915",
            }}
          />
          <div style={{ marginLeft: 22, fontSize: 28, letterSpacing: "0.18em" }}>
            PROTEINPEPTIDE.COM
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1 }}>Protein Peptide</div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#3c362f", maxWidth: 860 }}>
            Peptides and the bioactive proteins beside them, claim by claim.
            Provenance and source date stay separate.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
