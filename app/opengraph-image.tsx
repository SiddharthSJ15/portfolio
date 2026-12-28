import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The image renderer cannot read tokens.css, so the dark theme colors are written inline.
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "#000000",
        color: "#f5f5f7",
      }}
    >
      <div style={{ fontSize: 120 }}>{profile.name}</div>
      <div style={{ marginTop: 24, fontSize: 48 }}>{profile.title}</div>
      <div style={{ marginTop: 32, fontSize: 32, color: "#98989d" }}>
        {profile.location}
      </div>
    </div>,
    size,
  );
}
