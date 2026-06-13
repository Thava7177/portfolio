import { ImageResponse } from "next/og";
import { personal } from "@/data/resume";

export const dynamic = "force-static";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #0b1020 0%, #161c33 60%, #0b1020 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 20,
            background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
            fontSize: 36,
            fontWeight: 700,
            marginBottom: 36,
          }}
        >
          {personal.initials}
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.02em" }}>
          {personal.name}
        </div>
        <div style={{ marginTop: 20, fontSize: 32, color: "#a3acc7", maxWidth: 900 }}>
          {personal.title}
        </div>
        <div style={{ marginTop: 36, fontSize: 24, color: "#06b6d4" }}>
          {personal.location}
        </div>
      </div>
    ),
    { ...size }
  );
}
