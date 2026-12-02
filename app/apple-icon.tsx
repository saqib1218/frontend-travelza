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
          background: "#0b2545",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ width: 92, height: 24, background: "white", borderRadius: 6 }} />
          <div style={{ display: "flex" }}>
            <div style={{ width: 24, height: 96, background: "white", borderRadius: 6 }} />
          </div>
        </div>
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: 20,
            background: "#F4A261",
            marginLeft: 8,
            marginTop: 92,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
