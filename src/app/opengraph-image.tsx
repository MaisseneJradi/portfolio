import { ImageResponse } from "next/og";
import { identity, ui } from "@/data/profile";
import { fullName } from "@/lib/seo";

// Required for `output: "export"`: prerender this route at build time.
export const dynamic = "force-static";

export const alt = `${fullName} — ${identity.headline.en}`;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0c0e",
          color: "#edeae4",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 4, color: "#9e9a92", textTransform: "uppercase" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#ff6b4a" }} />
          {ui.hero.available.en}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 140, lineHeight: 0.9, letterSpacing: -4 }}>
            {fullName}
            <span style={{ color: "#ff6b4a" }}>.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#9e9a92", maxWidth: 980 }}>{identity.headline.en}</div>
        </div>
      </div>
    ),
    size,
  );
}
