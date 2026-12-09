import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { personal } from "@/data/resume";

export const dynamic = "force-static";
export const alt = `${personal.name} — GIS & Full-Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public", personal.profileImage));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const rings = Array.from({ length: 10 }, (_, i) => 80 + i * 55);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#08090b",
          color: "#ecedf0",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {rings.map((r, i) => (
          <div
            key={r}
            style={{
              position: "absolute",
              right: 180 - r,
              top: 140 - r * 0.8,
              width: r * 2,
              height: r * 1.6,
              borderRadius: "50%",
              border: `${i % 4 === 3 ? 2 : 1}px solid rgba(62,224,143,${i % 4 === 3 ? 0.28 : 0.15})`,
            }}
          />
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={320}
          height={320}
          style={{
            position: "absolute",
            right: 90,
            top: 155,
            width: 320,
            height: 320,
            borderRadius: 160,
            border: "6px solid #3ee08f",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: 32,
                background: "#ecedf0",
                color: "#08090b",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {personal.initials}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 18px",
                borderRadius: 999,
                border: "1px solid #1e2128",
                color: "#3ee08f",
                fontSize: 20,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 5, background: "#3ee08f" }} />
              Open to opportunities
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1 }}>
              {personal.name}
            </div>
            <div style={{ marginTop: 24, fontSize: 36, color: "#8d919c" }}>
              GIS &amp; Full-Stack Developer
            </div>
          </div>
          <div style={{ display: "flex", gap: 28, fontSize: 22, color: "#8d919c" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10, color: "#f5a524" }}>
              <div style={{ width: 12, height: 12, background: "#f5a524", transform: "rotate(45deg)" }} />
              Chennai, India
            </span>
            <span>
              {personal.coordinates.lat.toFixed(4)}° N · {personal.coordinates.lng.toFixed(4)}° E
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
