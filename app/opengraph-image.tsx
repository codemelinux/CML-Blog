import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630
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
          background: "linear-gradient(135deg, #020402 0%, #071007 100%)",
          color: "#f7f7f7",
          padding: "64px",
          fontFamily: "Consolas, monospace"
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            border: "4px solid #9cff1a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#9cff1a",
            fontSize: 48,
            fontWeight: 900
          }}
        >
          CML
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              lineHeight: 0.95,
              fontWeight: 900
            }}
          >
            <span>code</span>
            <span style={{ color: "#43d433" }}>me</span>
            <span>linux</span>
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#d8dbde",
              letterSpacing: "0.16em",
              textTransform: "uppercase"
            }}
          >
            From systems debugging to AI engineering
          </div>
        </div>
      </div>
    ),
    size
  );
}
