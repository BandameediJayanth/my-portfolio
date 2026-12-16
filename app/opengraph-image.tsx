import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          padding: "64px",
          background:
            "linear-gradient(135deg, #070709 0%, #111418 55%, #09090b 100%)",
          color: "#ffffff",
          border: "10px solid #fde68a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              border: "2px solid #fde68a",
              padding: "8px 18px",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#fef3c7",
            }}
          >
            Volume 01 / The Chronicles
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#a68d62",
            }}
          >
            00 — 05
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            Jayanth Bandameedi
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: "#fde68a",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Software Developer · Full-Stack · MLOps · Interactive Web
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(255,255,255,0.22)",
            paddingTop: "24px",
            fontSize: 22,
            color: "#d1d5db",
          }}
        >
          <span>An interactive ink-and-manga developer storybook</span>
          <span style={{ color: "#fde68a" }}>my-portfolio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
