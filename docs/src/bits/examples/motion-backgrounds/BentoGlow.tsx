import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Bento Glow",
  description:
    "A bento grid of dark cards with light travelling underneath so the seams and edges glow",
  tags: ["motion-background", "structure", "grid", "cards", "ui", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-bento-glow",
    title: "Bento Glow",
    description:
      "A bento grid of dark cards with light travelling underneath so the seams and edges glow",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/BentoGlow.tsx",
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
  const surface = "#1c1b1a";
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
      <filter id="bento-glow-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#bento-glow-grain)" />
    </svg>
  );

  const pad = vmin * 5;
  const gap = vmin * 1.8;
  const colW = (w - pad * 2 - gap * 3) / 4;
  const rowH = (h - pad * 2 - gap * 2) / 3;
  const cards = [
    { c: 0, r: 0, cw: 2, rh: 2 },
    { c: 2, r: 0, cw: 1, rh: 1 },
    { c: 3, r: 0, cw: 1, rh: 2 },
    { c: 2, r: 1, cw: 1, rh: 1 },
    { c: 0, r: 2, cw: 1, rh: 1 },
    { c: 1, r: 2, cw: 2, rh: 1 },
    { c: 3, r: 2, cw: 1, rh: 1 },
  ];
  const lx = w * (0.5 + 0.3 * Math.cos(phase));
  const ly = h * (0.5 + 0.22 * Math.sin(phase * 2));

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: lx - h * 0.45,
          top: ly - h * 0.45,
          width: h * 0.9,
          height: h * 0.9,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${peach} 0%, ${amber} 20%, transparent 60%)`,
          opacity: 0.9,
        }}
      />
      {cards.map((card, i) => {
        const x = pad + card.c * (colW + gap);
        const y = pad + card.r * (rowH + gap);
        const cw = card.cw * colW + (card.cw - 1) * gap;
        const ch = card.rh * rowH + (card.rh - 1) * gap;
        const near = Math.exp(
          -Math.hypot(x + cw / 2 - lx, y + ch / 2 - ly) / (h * 0.35),
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: cw,
              height: ch,
              borderRadius: vmin * 1.6,
              background: `linear-gradient(160deg, ${surface}, ${ink} 70%)`,
              border: `1px solid rgba(252,193,146,${0.08 + 0.4 * near})`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,${0.04 + 0.08 * near})`,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at ${(lx / w) * 100}% ${(ly / h) * 100}%, ${amber}14 0%, transparent 45%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
