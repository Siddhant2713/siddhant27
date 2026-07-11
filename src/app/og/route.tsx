import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

// One warm branded OG template (OGCard.dc.html, light mode, 1200×630):
// kind pill + meta up top, big Fraunces-ish title anchored low, signature
// lockup bottom-left, path bottom-right.
//
// Light-theme tokens, inlined (ImageResponse can't read CSS custom props).
const C = {
  bg: "#FAF8F3",
  text: "#23201B",
  textSecondary: "#5C564B",
  muted: "#8A8375",
  border: "#E5DFD1",
  accent: "#BC6817",
  accentStrong: "#9C550F",
  accentSoft: "#F3E6CF",
};

async function loadFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
    if (!match) return null;
    return await (await fetch(match[1])).arrayBuffer();
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = searchParams.get("title") ?? "siddhant · 27";
  const kind = searchParams.get("kind") ?? "";
  const meta = searchParams.get("meta") ?? "";
  const path = searchParams.get("path") ?? "";

  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "siddhant.dev")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  // Fraunces for the headline, Sacramento for the signature; system
  // fallbacks if Google Fonts is unreachable.
  const [fraunces, sacramento] = await Promise.all([
    loadFont("Fraunces:wght@600", title + "27."),
    loadFont("Sacramento", "siddhant"),
  ]);

  const fonts = [
    ...(fraunces ? [{ name: "Fraunces", data: fraunces, weight: 600 as const }] : []),
    ...(sacramento ? [{ name: "Sacramento", data: sacramento, weight: 400 as const }] : []),
  ];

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
        <div
          style={{
            position: "absolute",
            top: -280,
            right: -220,
            width: 820,
            height: 820,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${C.accentSoft}, rgba(243,230,207,0) 62%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            padding: "72px 76px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {kind && (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontSize: 19,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  color: C.accentStrong,
                  background: C.accentSoft,
                  borderRadius: 999,
                  padding: "9px 20px",
                }}
              >
                {kind}
              </span>
            )}
            {meta && <span style={{ fontSize: 19, color: C.muted }}>{meta}</span>}
          </div>
          <h1
            style={{
              fontFamily: fraunces ? "Fraunces" : "serif",
              fontWeight: 600,
              fontSize: title.length > 60 ? 60 : 76,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: C.text,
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
              marginTop: 40,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span
                style={{
                  fontFamily: sacramento ? "Sacramento" : "cursive",
                  color: C.text,
                  fontSize: 52,
                  lineHeight: 1,
                  paddingRight: 16,
                }}
              >
                siddhant
              </span>
              <span
                style={{
                  fontFamily: fraunces ? "Fraunces" : "serif",
                  fontWeight: 600,
                  letterSpacing: "-0.04em",
                  fontSize: 30,
                  lineHeight: 1,
                  display: "flex",
                }}
              >
                <span style={{ color: C.accent }}>2</span>
                <span style={{ color: C.text }}>7</span>
                <span style={{ color: C.accent }}>.</span>
              </span>
            </div>
            <span style={{ fontSize: 20, color: C.muted }}>
              {site}
              {path}
            </span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length ? fonts : undefined },
  );
}
