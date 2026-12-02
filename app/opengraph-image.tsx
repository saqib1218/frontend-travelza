import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Travelza | Visa & Travel Consultancy for UK, Saudi Arabia and Turkey";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const destinations = ["United Kingdom", "Saudi Arabia", "Turkey"];

export default function OpengraphImage() {
  const logoSvg = readFileSync(
    join(process.cwd(), "app/images/tlogo.svg"),
    "utf8"
  ).replace(/#0B2545/gi, "#FFFFFF");
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: "#0b2545",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: size.width,
            height: 10,
            background: "#F4A261",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -130,
            right: -110,
            width: 360,
            height: 360,
            borderRadius: 360,
            border: "2px solid rgba(244,162,97,0.35)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -40,
            width: 220,
            height: 220,
            borderRadius: 220,
            background: "rgba(244,162,97,0.14)",
            display: "flex",
          }}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={237} height={80} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 4,
              color: "#F4A261",
            }}
          >
            VISA &amp; TRAVEL CONSULTANCY
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              maxWidth: 860,
              fontSize: 60,
              lineHeight: 1.15,
              letterSpacing: -1.5,
              color: "white",
            }}
          >
            Expert visa assistance for UK, Saudi Arabia and Turkey
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              maxWidth: 820,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#b8c4d6",
            }}
          >
            Personal guidance with your travel documents and application
            process.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            {destinations.map((d) => (
              <div
                key={d}
                style={{
                  display: "flex",
                  padding: "10px 24px",
                  borderRadius: 999,
                  border: "2px solid rgba(255,255,255,0.35)",
                  color: "white",
                  fontSize: 22,
                }}
              >
                {d}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#F4A261" }}>
            travelza.co
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
