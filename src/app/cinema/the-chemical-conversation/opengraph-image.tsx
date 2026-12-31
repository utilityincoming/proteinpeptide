import { ImageResponse } from "next/og";
import { volumeTwo } from "@/lib/cinema-volume-two";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = volumeTwo.film.title;

export default function Card() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#08182f", display: "flex",
    flexDirection: "column", justifyContent: "space-between", color: "#ffad78", padding: 68 }}>
    <div style={{ fontSize: 26, letterSpacing: 5 }}>MOLECULAR CINEMA  /  II  /  007</div>
    <div style={{ width: 680, fontSize: 94, color: "#fff8e9", letterSpacing: -4, lineHeight: 1.02 }}>{volumeTwo.film.title}</div>
    <div style={{ fontSize: 36 }}>{volumeTwo.title}</div>
    {Array.from({ length: 30 }, (_, i) => <div key={i} style={{
      position: "absolute", left: 810 + i*7, top: 155+i*4, width: 152, height: 238,
      borderRadius: "50%", border: "2px solid " + (i < 15 ? "#ffad78" : "#6be0c2"),
      transform: "rotate(" + i*6 + "deg)",
    }} />)}
  </div>, size);
}
