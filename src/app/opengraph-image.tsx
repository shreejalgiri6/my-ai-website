import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#faf9f6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#0891b2",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#22c55e",
            }}
          />
          Portfolio · Nepal
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 128,
            fontWeight: 700,
            lineHeight: 1,
            marginTop: 28,
            color: "#0b0d0f",
          }}
        >
          <span>Shreejal</span>
          <span style={{ color: "#55595e" }}>Giri</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 32,
            color: "#55595e",
          }}
        >
          Video Editor · Graphic Designer · Robotics
        </div>
      </div>
    ),
    { ...size }
  );
}
