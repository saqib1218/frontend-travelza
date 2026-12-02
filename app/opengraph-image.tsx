import { ImageResponse } from "next/og";

export const alt = "Travelza — visa & travel consultancy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0b2545",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 90px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontWeight: 700,
            color: "white",
            letterSpacing: -3,
          }}
        >
          travelza
          <span style={{ color: "#F4A261" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 34,
            color: "#b8c4d6",
            maxWidth: 860,
            lineHeight: 1.4,
          }}
        >
          Personal visa consultancy — we prepare, check and submit your
          application.
        </div>
        <div style={{ display: "flex", marginTop: 48, gap: 16 }}>
          {["United Kingdom", "Saudi Arabia", "Turkey"].map((d) => (
            <div
              key={d}
              style={{
                display: "flex",
                padding: "12px 28px",
                borderRadius: 999,
                border: "2px solid rgba(255,255,255,0.35)",
                color: "white",
                fontSize: 26,
              }}
            >
              {d}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
