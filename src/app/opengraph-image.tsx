import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.shortName} — Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0a09",
          padding: "72px",
          color: "#f6f1ea",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#f0794a",
          }}
        >
          <div style={{ width: 48, height: 3, background: "#f0794a" }} />
          Software Engineer
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 104,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            Lionel Ebebe
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 34,
              lineHeight: 1.35,
              color: "#a79a8d",
              maxWidth: 900,
            }}
          >
            Full-stack &amp; ML-adjacent engineer shipping real products, not
            demos.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2d2621",
            paddingTop: 32,
            fontSize: 24,
            color: "#8f8276",
          }}
        >
          <div style={{ display: "flex" }}>
            Columbia SEAS — CS + Applied Math &#39;27
          </div>
          <div style={{ display: "flex", color: "#e6b45f" }}>
            github.com/{site.githubUser}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
