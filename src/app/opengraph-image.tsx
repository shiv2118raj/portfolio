import { ImageResponse } from "next/og";
import { portfolio, heroData } from "@/data/portfolio";

export const alt = `${portfolio.name} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#07090f",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(129,140,248,0.22), transparent 46%), radial-gradient(circle at 18% 82%, rgba(45,212,191,0.2), transparent 46%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            color: "#2dd4bf",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>{portfolio.name}</span>
          <span style={{ color: "#475569" }}>•</span>
          <span style={{ color: "#94a3b8" }}>{portfolio.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            {heroData.headline}
          </div>
          <div style={{ fontSize: "26px", color: "#94a3b8" }}>
            Co-founder &amp; CEO of werbAi.com • Full-Stack &amp; AI Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#cbd5e1",
          }}
        >
          <span>Next.js • TypeScript • AI Systems • Full-Stack</span>
          <span style={{ color: "#2dd4bf" }}>{portfolio.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
