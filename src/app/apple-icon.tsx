import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1c1915",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 58,
              height: 92,
              border: "10px solid #f4f0e8",
              marginRight: 10,
            }}
          />
          <div style={{ width: 16, height: 10, background: "#f4f0e8", marginRight: 4 }} />
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              background: "#7daba4",
              marginRight: 4,
            }}
          />
          <div style={{ width: 14, height: 10, background: "#f4f0e8", marginRight: 4 }} />
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              background: "#f4f0e8",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
