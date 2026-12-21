import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Glyph Field",
  description:
    "A drifting noise field rendered in monospace glyphs, lit by a slow travelling glow",
  tags: ["motion-background", "texture", "ascii", "type", "canvas", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-glyph-field",
    title: "Glyph Field",
    description:
      "A drifting noise field rendered in monospace glyphs, lit by a slow travelling glow",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/GlyphField.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => {
  const frame = useCurrentFrame();
  const rect = useViewportRect();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const loopFrames = 300;
  const ink = "#100f0f";
  const raised = "#343331";
  const amber = "#ec8b49";
  const peach = "#fcc192";

  const hash = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const noise = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi);
    const b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1);
    const d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const ramp = " .:-=+*#%@";

  React.useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const w = rect.width;
    const h = rect.height;
    const unit = rect.vmin;
    const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
    const phase = t * Math.PI * 2;
    ctx.clearRect(0, 0, w, h);
    const cellW = unit * 1.5;
    const cellH = unit * 2.6;
    const cols = Math.ceil(w / cellW);
    const rows = Math.ceil(h / cellH);
    ctx.font = `${cellH * 0.78}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
    const ox = Math.cos(phase) * 1.6;
    const oy = Math.sin(phase) * 1.6;
    const lx = 0.5 + Math.cos(phase) * 0.28;
    const ly = 0.5 + Math.sin(phase * 2) * 0.18;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col / cols;
        const y = row / rows;
        const n =
          noise(x * 6 + ox, y * 3.4 + oy) * 0.65 +
          noise(x * 14 - oy, y * 8 + ox) * 0.35;
        const light = Math.exp(-((x - lx) ** 2 * 3.2 + (y - ly) ** 2 * 7));
        const v = Math.min(0.999, Math.pow(n, 1.2) * (0.7 + 1.0 * light));
        const glyph = ramp[Math.floor(v * ramp.length)];
        if (glyph === " ") continue;
        ctx.fillStyle = v > 0.6 ? peach : v > 0.35 ? amber : raised;
        ctx.globalAlpha = v > 0.35 ? 0.5 + 0.5 * v : 0.9;
        ctx.fillText(glyph, col * cellW, row * cellH);
      }
    }
    ctx.globalAlpha = 1;
  }, [frame, rect]);

  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
      <canvas
        ref={canvasRef}
        width={rect.width}
        height={rect.height}
        style={{ width: "100%", height: "100%" }}
      />
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.1,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="glyph-field-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#glyph-field-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
