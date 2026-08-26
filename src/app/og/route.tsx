import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

// One branded OG template (design/prototypes/OGCard.dc.html, 1200×630):
// a mono meta line up top, the Fraunces headline anchored low, the name
// bottom-left and the path bottom-right, over a soft shader-palette wash.
//
// Light-theme values, inlined — ImageResponse cannot read CSS custom props.
const C = {
  bg: "#ffffff",
  fg: "#0a0a0a",
  fg65: "rgba(10,10,10,0.65)",
  fg55: "rgba(10,10,10,0.55)",
  fg50: "rgba(10,10,10,0.50)",
  fg30: "rgba(10,10,10,0.30)",
  fg08: "rgba(10,10,10,0.08)",
  shaderLow: "rgb(46 51 77)",
  shaderHigh: "rgb(140 97 82)",
};

async function loadFont(
  family: string,
  text: string,
): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
    );
    if (!match) return null;
    return await (await fetch(match[1])).arrayBuffer();
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = searchParams.get("title") ?? "Siddhant";
  const kind = searchParams.get("kind") ?? "";
  const meta = searchParams.get("meta") ?? "";
  const path = searchParams.get("path") ?? "";

  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "siddhant.dev")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  // Fraunces carries the headline and the name; system serif if Google
  // Fonts is unreachable.
  const fraunces = await loadFont("Fraunces:wght@500", `${title}Siddhant`);
  const fonts = fraunces
    ? [{ name: "Fraunces", data: fraunces, weight: 500 as const }]
    : undefined;

  const serif = fraunces ? "Fraunces" : "serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          position: "relative",
          background: C.bg,
          overflow: "hidden",
        }}
      >
        {/* the flow-field palette, standing in as a soft corner wash */}
        <div
          style={{
            position: "absolute",
            top: -260,
            left: -160,
            width: 1000,
            height: 900,
            background: `radial-gradient(ellipse at 30% 30%, ${C.shaderHigh} 0%, ${C.shaderLow} 42%, rgba(255,255,255,0) 72%)`,
            opacity: 0.16,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            border: `1px solid ${C.fg08}`,
            borderRadius: 32,
            margin: 24,
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            padding: 76,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {kind && <span style={{ fontSize: 19, color: C.fg55 }}>{kind}</span>}
            {kind && meta && (
              <span style={{ fontSize: 19, color: C.fg30 }}>&bull;</span>
            )}
            {meta && <span style={{ fontSize: 19, color: C.fg55 }}>{meta}</span>}
          </div>

          <h1
            style={{
              fontFamily: serif,
              fontWeight: 500,
              fontSize: title.length > 60 ? 60 : 76,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: C.fg,
              margin: "auto 0 0",
              maxWidth: "20ch",
            }}
          >
            {title}
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginTop: 44,
            }}
          >
            <span
              style={{
                fontFamily: serif,
                fontWeight: 500,
                fontSize: 40,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                color: C.fg,
              }}
            >
              Siddhant
            </span>
            <span style={{ fontSize: 20, color: C.fg50 }}>
              {site}
              {path}
            </span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
