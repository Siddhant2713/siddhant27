"use client";

import { useEffect, useRef } from "react";

// The signature WebGL flow-field backdrop: a domain-warped noise field mixing
// rgb(46 51 77) into rgb(140 97 82), rendered desaturated, with an
// aspect-correct radial fade baked into the fragment so it dissolves into
// --background rather than being masked by CSS.
//
// Falls back to the static radial gradient painted on the host element if
// WebGL or ogl is unavailable — the gradient is always there underneath.

const VS =
  "attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}";

const FS = `precision highp float;
uniform vec2 uR;uniform float uT;uniform vec2 uV;uniform float uS;uniform float uTw;uniform float uDe;uniform float uMs;uniform float uB;uniform int uIt;
uniform vec3 uColorLow;uniform vec3 uColorHigh;uniform vec3 uBgColor;uniform vec4 uFadeShape;
float h(vec2 p){return sin(p.x+sin(p.y+uT*uV.x))*sin(p.y*p.x*0.1+uT*uV.y);}
float fadeAlpha(float d){float t=clamp(1.0-d,0.0,1.0);return t*t*(3.0-2.0*t);}
void main(){
  vec2 frag=gl_FragCoord.xy/uR;vec2 p=frag-0.5;p.x*=uR.x/uR.y;p*=uS;
  float ms=uT*uMs*0.1;vec2 d=vec2(sin(ms),cos(ms))*0.1;float kt=uTw*0.01;float kd=1.0/uDe;
  vec2 e=vec2(0.05,0.);vec2 r=vec2(0.);
  for(int i=0;i<24;i++){if(i>=uIt)break;float a=h(p);float b=h(p+e.xy);float c=h(p+e.yx);vec2 q=vec2(b-a,c-a)*20.;p+=vec2(-q.y,q.x)*kt+q*kd+d;r=q;}
  float t=clamp(length(r)*0.5,0.0,1.0);vec3 col=mix(uColorLow,uColorHigh,t)*uB;
  vec2 ndc=vec2(frag.x,1.0-frag.y);float aspect=uR.x/uR.y;
  float dx=((ndc.x-uFadeShape.x)*aspect)/uFadeShape.z;float dy=(ndc.y-uFadeShape.y)/uFadeShape.w;
  float fa=fadeAlpha(sqrt(dx*dx+dy*dy));
  gl_FragColor=vec4(mix(uBgColor,col,fa),1.0);
}`;

const D = {
  flowSpeed: [0.1, 0.2] as [number, number],
  iterations: 14,
  scale: 6,
  brightness: 1,
  colorLowA: [0.18, 0.2, 0.3],
  colorHighA: [0.55, 0.38, 0.32],
  fadeRx: 1.4,
  fadeRy: 0.6,
  fadeCx: 0.5,
  fadeCy: 0.0,
};

function readBg(): [number, number, number] {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue("--background")
    .trim();
  const m = v.startsWith("#") ? v.slice(1) : null;
  if (m && m.length === 6) {
    const n = parseInt(m, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  return [1, 1, 1];
}

export interface ShaderConfig {
  flowSpeed?: [number, number];
  iterations?: number;
  scale?: number;
  brightness?: number;
}

export function ShaderBackdrop({
  grayscale = true,
  opacity = 1,
  style,
  ...config
}: {
  grayscale?: boolean;
  opacity?: number;
  style?: React.CSSProperties;
} & ShaderConfig) {
  const host = useRef<HTMLDivElement>(null);
  const cfg = useRef<ShaderConfig>(config);
  // keep the live config off the render path — the raf loop reads it directly
  useEffect(() => {
    cfg.current = config;
  });

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    // Honour reduced motion: the static gradient underneath stands in.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let dispose = () => {};

    const start = () => {
    import("ogl")
      .then(({ Renderer, Program, Mesh, Triangle, Transform }) => {
        if (cancelled || !el) return;
        const r = new Renderer({
          dpr: Math.min(window.devicePixelRatio || 1, 1.25),
          alpha: false,
          antialias: false,
        });
        const gl = r.gl;
        Object.assign(gl.canvas.style, {
          width: "100%",
          height: "100%",
          display: "block",
        });
        el.appendChild(gl.canvas);

        const p = new Program(gl, {
          vertex: VS,
          fragment: FS,
          uniforms: {
            uT: { value: 0 },
            uR: { value: [1, 1] },
            uV: { value: [...D.flowSpeed] },
            uS: { value: D.scale },
            uTw: { value: 50 },
            uDe: { value: 200 },
            uMs: { value: 2.5 },
            uB: { value: D.brightness },
            uIt: { value: D.iterations },
            uColorLow: { value: [...D.colorLowA] },
            uColorHigh: { value: [...D.colorHighA] },
            uBgColor: { value: readBg() },
            uFadeShape: { value: [D.fadeCx, D.fadeCy, D.fadeRx, D.fadeRy] },
          },
        });
        const mesh = new Mesh(gl, { geometry: new Triangle(gl), program: p });
        const scene = new Transform();
        mesh.setParent(scene);

        const resize = () => {
          r.setSize(el.clientWidth, el.clientHeight);
          p.uniforms.uR.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
        };
        resize();

        const ro = new ResizeObserver(resize);
        ro.observe(el);

        // Only render while on screen and the tab is visible.
        let onScreen = true;
        const io = new IntersectionObserver(
          (es) => es.forEach((e) => (onScreen = e.isIntersecting)),
          { rootMargin: "100px" },
        );
        io.observe(el);

        // Re-read --background so the fade keeps dissolving into the page
        // colour across a theme flip.
        const mo = new MutationObserver(() => {
          p.uniforms.uBgColor.value = readBg();
        });
        mo.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class", "style", "data-theme"],
        });

        const t0 = performance.now();
        let raf = 0;
        const tick = () => {
          if (onScreen && document.visibilityState === "visible") {
            const c = cfg.current;
            p.uniforms.uT.value = (performance.now() - t0) / 1000;
            p.uniforms.uV.value = [...(c.flowSpeed ?? D.flowSpeed)];
            p.uniforms.uS.value = c.scale ?? D.scale;
            p.uniforms.uB.value = c.brightness ?? D.brightness;
            p.uniforms.uIt.value = c.iterations ?? D.iterations;
            r.render({ scene });
          }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        dispose = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          mo.disconnect();
          if (gl.canvas.parentElement === el) el.removeChild(gl.canvas);
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
      })
      .catch(() => {});
    };

    // A page can hold several of these (hero, each project card, the contact
    // card). Creating every WebGL context up front costs a visible stall and
    // risks the browser's per-page context cap, so each one waits until it
    // first scrolls into view.
    let startObserver: IntersectionObserver | null = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        startObserver?.disconnect();
        startObserver = null;
        start();
      },
      { rootMargin: "200px" },
    );
    startObserver.observe(el);

    return () => {
      cancelled = true;
      startObserver?.disconnect();
      dispose();
    };
  }, []);

  return (
    <div
      ref={host}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        filter: grayscale ? "grayscale(1)" : "none",
        background:
          "radial-gradient(ellipse 140% 60% at 50% 0%, var(--shader-high) 0%, var(--shader-low) 45%, var(--background) 100%)",
        ...style,
      }}
    />
  );
}
