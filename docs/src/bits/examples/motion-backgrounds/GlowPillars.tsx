import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Glow Pillars",
  description:
    "Tall rounded pillars of graded light rise and settle in a slow wave over a reflective floor",
  tags: ["motion-background", "light", "bars", "gradient", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-glow-pillars",
    title: "Glow Pillars",
    description:
      "Tall rounded pillars of graded light rise and settle in a slow wave over a reflective floor",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/GlowPillars.tsx",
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
  const raised = "#343331";
  const amber = "#ec8b49";
  const peach = "#fcc192";
  const grainLayer = (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.1,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="glow-pillars-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#glow-pillars-grain)" />
    </svg>
  );

  const count = 15;
  const gap = vmin * 1.6;
  const pillarW = (w * 0.8 - gap * (count - 1)) / count;
  const floor = h * 0.76;

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      {Array.from({ length: count }, (_, i) => {
        const x = w * 0.1 + i * (pillarW + gap);
        const k = i / (count - 1);
        const height =
          h *
          (0.2 +
            0.42 *
              Math.pow(Math.sin(k * Math.PI), 1.5) *
              (0.7 + 0.3 * Math.sin(phase * 2 - k * 6)));
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: "absolute",
                left: x,
                top: floor - height,
                width: pillarW,
                height,
                borderRadius: pillarW / 2,
                background: `linear-gradient(0deg, ${amber}00 0%, ${amber}88 55%, ${peach} 100%)`,
                opacity: 0.9,
                boxShadow: `0 ${-vmin}px ${vmin * 3}px ${amber}33`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: x,
                top: floor + vmin * 0.6,
                width: pillarW,
                height: height * 0.45,
                borderRadius: pillarW / 2,
                background: `linear-gradient(0deg, transparent, ${amber}33)`,
                filter: `blur(${vmin * 0.6}px)`,
              }}
            />
          </React.Fragment>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: h * 0.2,
          height: h * 0.6,
          background: `radial-gradient(ellipse at 50% 80%, ${amber}26, transparent 60%)`,
          filter: `blur(${vmin * 4}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: floor,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${raised}, transparent)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
