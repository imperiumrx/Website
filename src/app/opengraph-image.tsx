import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const alt = `${SITE.name} — Independent Investigative Collective`;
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
          backgroundColor: "#0B0B0B",
          color: "#F1F0EB",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 52,
              height: 52,
              border: "2px solid #D92D2D",
              alignItems: "center",
              justifyContent: "center",
              color: "#D92D2D",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            I
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 8 }}>IMPERIUM</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 92,
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: -4,
              textTransform: "uppercase",
            }}
          >
            The truth
          </div>
          <div
            style={{
              fontSize: 92,
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: -4,
              textTransform: "uppercase",
            }}
          >
            doesn&apos;t publish
          </div>
          <div
            style={{
              fontSize: 92,
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: -4,
              textTransform: "uppercase",
              color: "#D92D2D",
            }}
          >
            itself.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #292929",
            paddingTop: 24,
            fontSize: 22,
            color: "#929292",
          }}
        >
          <span>INDEPENDENT. ALWAYS.</span>
          <span>QUESTION EVERYTHING. VERIFY EVERYTHING.</span>
        </div>
      </div>
    ),
    size,
  );
}
