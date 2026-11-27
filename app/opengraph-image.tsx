import { ImageResponse } from "next/og"
import { profile } from "@/lib/portfolio-data"

// Link-preview card shown when the site is shared on LinkedIn, Slack, X, etc.
// Rendered once at build time.
export const alt = "Pawel Pokorski - Software Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// portfolio palette: beige paper, warm ink, bottle green (see .theme-sand in app/globals.css)
const paper = "#f2ebdf"
const ink = "#24211c"
const inkSoft = "#5c5447"
const green = "#2e5b45"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: paper,
          borderBottom: `24px solid ${green}`,
          color: ink,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 40, fontWeight: 700 }}>
          <span style={{ color: green, marginRight: 14 }}>{"</>"}</span>
          <span>Paw</span>
          <span style={{ color: green, marginLeft: 4 }}>IT</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 32, color: inkSoft }}>
            Software Engineer | Python | Full-stack | Data & Automation
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: green }}>{profile.siteUrl.replace("https://", "")}</div>
      </div>
    ),
    size,
  )
}
