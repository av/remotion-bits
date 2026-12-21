import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Signal Dots",
  description:
    "A field of dots swells and dims as two ripples spread and interfere across it",
  tags: ["motion-background", "structure", "dots", "ripple", "grid", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-signal-dots",
    title: "Signal Dots",
    description:
      "A field of dots swells and dims as two ripples spread and interfere across it",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/SignalDots.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => {
  const frame = useCurrentFrame();
  const rect = useViewportRect();
  const loopFrames = 300;
  const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
  const phase = t * Math.PI * 2;
  const w = rect.width;
  const h = rect.height;
  const vmin = rect.vmin;
  const ink = "#100f0f";
  const amber = "#ec8b49";
  const peach = "#fcc192";
  const grainLayer = (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.08,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="signal-dots-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#signal-dots-grain)" />
    </svg>
  );

  const step = vmin * 2.6;
  const cols = Math.floor(w / step);
  const rows = Math.floor(h / step);
  const ox = (w - (cols - 1) * step) / 2;
  const oy = (h - (rows - 1) * step) / 2;
  const sources = [
    { x: w * (0.32 + 0.05 * Math.cos(phase)), y: h * 0.42 },
    { x: w * (0.7 - 0.05 * Math.cos(phase)), y: h * 0.62 },
  ];
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const x = ox + i * step;
      const y = oy + j * step;
      let v = 0;
      for (const s of sources) {
        const d = Math.hypot(x - s.x, y - s.y) / (vmin * 9);
        v += Math.cos(d * Math.PI * 2 - phase * 3) * Math.exp(-d * 0.25);
      }
      const k = Math.pow(Math.max(0, 0.5 + v / 3), 1.6);
      dots.push(
        <circle
          key={`${i}-${j}`}
          cx={x}
          cy={y}
          r={vmin * (0.16 + 0.42 * k)}
          fill={k > 0.5 ? peach : amber}
          opacity={0.22 + 0.78 * k}
        />,
      );
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {dots}
      </svg>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, transparent 45%, ${ink} 100%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
