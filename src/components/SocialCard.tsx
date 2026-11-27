import { ImageResponse } from "next/og";
import type { ReactNode } from "react";

export const socialCardSize = { width: 1200, height: 630 };

export function socialCard(
  title: string,
  description: string,
  illustration: ReactNode,
  titleSize = 69,
) {
  return new ImageResponse(
    (
      <div style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 70px",
        backgroundColor: "#f5f8fc",
        backgroundImage: "radial-gradient(ellipse at 88% 48%, #dceafb, #f5f8fc 72%)",
        color: "#101d32",
      }}>
        <span style={{ color: "#194fb3", fontSize: 28, fontWeight: 700 }}>Protein Peptide</span>
        <div style={{ display: "flex", flexDirection: "column", width: 610 }}>
          <span style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.05 }}>{title}</span>
          <span style={{ color: "#354963", fontSize: 29, marginTop: 23 }}>{description}</span>
        </div>
        <span style={{ color: "#194fb3", fontSize: 24 }}>proteinpeptide.com</span>
        <div style={{
          position: "absolute",
          right: 57,
          top: 133,
          width: 410,
          height: 364,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          {illustration}
        </div>
      </div>
    ),
    socialCardSize,
  );
}
