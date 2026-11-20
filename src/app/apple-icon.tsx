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
          background: "#f4f0e8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 64,
              height: 76,
              border: "6px solid #1c1915",
              marginRight: 8,
            }}
          />
          <div
            style={{
              width: 18,
              height: 6,
              background: "#1c1915",
              marginRight: 2,
            }}
          />
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              background: "#1f4d48",
              marginRight: 2,
            }}
          />
          <div
            style={{
              width: 14,
              height: 6,
              background: "#1c1915",
              marginRight: 2,
            }}
          />
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              background: "#1c1915",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
