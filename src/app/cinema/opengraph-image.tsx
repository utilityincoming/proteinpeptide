import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Molecular Cinema · Life, frame by frame";

export default function Cover() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#171a17", color: "#faf3de", padding: 70, flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ fontSize: 26, letterSpacing: 5 }}>PROTEIN PEPTIDE</div>
      <div style={{ display: "flex", fontSize: 116, lineHeight: 1, letterSpacing: -6, width: 570 }}>Molecular Cinema</div>
      <div style={{ color: "#efbc79", fontSize: 42 }}>Life, frame by frame.</div>
      {Array.from({length: 45}, (_,i) => {
        const r = 54 + i * 6;
        return <div key={i} style={{ position: "absolute", left: 923 + Math.cos(i*.34)*r, top: 285 + Math.sin(i*.34)*r,
          width: 12+i*.6, height: 12+i*.6, background: i%6<3 ? "#efbc79" : "#dcddbb", borderRadius: "50%" }}/>;
      })}
    </div>, size);
}
