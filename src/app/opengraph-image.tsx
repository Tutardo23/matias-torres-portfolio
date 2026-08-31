import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Matías Torres — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#080b10", color: "white", padding: 72, fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ width: 64, height: 64, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", background: "white", color: "#080b10", fontSize: 24, fontWeight: 800 }}>MT</div><div style={{ fontSize: 22, color: "#9fbdff", letterSpacing: 3 }}>TORR · SOFTWARE INDEPENDIENTE</div></div>
      <div><div style={{ fontSize: 78, fontWeight: 900, letterSpacing: -4 }}>Matías Torres</div><div style={{ marginTop: 20, fontSize: 36, color: "#aab5c6" }}>Full-Stack Developer · Internal Tools · Automation · AI</div></div>
      <div style={{ display: "flex", gap: 16, fontSize: 20, color: "#79a7ff" }}><span>Next.js</span><span>TypeScript</span><span>PostgreSQL</span><span>APIs</span><span>AI</span></div>
    </div>,
    size,
  );
}
