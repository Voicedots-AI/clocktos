import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Clocktos — One Institution. One Intelligent Ecosystem.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/clocktos-logo.png"));
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, width: "100%", height: "100%", background: "#eff9fb", color: "#1a2ea7", fontFamily: "sans-serif" }}>
    {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders image bytes, not a browser image. */}
    <img src={`data:image/png;base64,${logo.toString("base64")}`} width={210} height={85} alt="" />
    <div style={{ display: "flex", marginTop: 50, fontSize: 64, fontWeight: 700 }}>One Institution.</div>
    <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>One Intelligent Ecosystem.</div>
    <div style={{ display: "flex", marginTop: 32, fontSize: 25, color: "#525e70" }}>Connected Education ERP · From Admission to Graduation.</div>
  </div>, size);
}
