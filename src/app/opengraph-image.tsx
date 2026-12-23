import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Radithya Mirza, backend engineer in payments, specialising in application security";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The share card: the hero's name and line on the page's own white ground
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#ffffff" }}>
        <div style={{ fontSize: 28, color: "#155e75", letterSpacing: 4, textTransform: "uppercase" }}>{profile.currently}</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24, backgroundImage: "linear-gradient(90deg, #047857, #0e7490, #1d4ed8)", backgroundClip: "text", color: "transparent" }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 48, fontWeight: 600, color: "#09090b", marginTop: 8 }}>{profile.headline}</div>
        <div style={{ fontSize: 30, color: "#52525b", marginTop: 32 }}>Java · Spring Boot · Kafka · Kubernetes · Jakarta, Indonesia</div>
      </div>
    ),
    size
  );
}
