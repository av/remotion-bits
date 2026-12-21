import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Anamorphic Flare",
  description:
    "A light source crosses the frame trailing a long horizontal streak and a line of lens ghosts",
  tags: ["motion-background", "light", "flare", "lens", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-anamorphic-flare",
    title: "Anamorphic Flare",
    description:
      "A light source crosses the frame trailing a long horizontal streak and a line of lens ghosts",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/AnamorphicFlare.tsx",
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
        opacity: 0.1,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="anamorphic-flare-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#anamorphic-flare-grain)" />
    </svg>
  );

  const sx = w * (0.5 + 0.24 * Math.sin(phase));
  const sy = h * (0.46 + 0.03 * Math.sin(phase * 2));
  const breath = 0.85 + 0.15 * Math.sin(phase * 3);
  const ghosts = [
    { k: -0.35, size: 3.2, alpha: 0.16, color: amber },
    { k: -0.7, size: 1.4, alpha: 0.22, color: peach },
    { k: -1.1, size: 7, alpha: 0.07, color: amber },
    { k: 0.4, size: 2, alpha: 0.12, color: peach },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: -w * 0.1,
          width: w * 1.2,
          top: sy - vmin * 0.45,
          height: vmin * 0.9,
          background: `linear-gradient(90deg, transparent 0%, ${amber}55 ${(sx / w) * 100 - 30}%, ${peach} ${(sx / w) * 100}%, ${amber}55 ${(sx / w) * 100 + 30}%, transparent 100%)`,
          filter: `blur(${vmin * 0.5}px)`,
          opacity: breath,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          width: w,
          top: sy - vmin * 0.08,
          height: vmin * 0.16,
          background: `linear-gradient(90deg, transparent 5%, ${peach} ${(sx / w) * 100}%, transparent 95%)`,
          opacity: 0.9 * breath,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: sx - vmin * 22,
          top: sy - vmin * 22,
          width: vmin * 44,
          height: vmin * 44,
          borderRadius: "50%",
          background: `radial-gradient(circle, #ffffff 0%, ${peach} 6%, ${amber}66 22%, transparent 62%)`,
          opacity: breath,
        }}
      />
      {ghosts.map((ghost, i) => {
        const gx = w / 2 + (sx - w / 2) * ghost.k;
        const gy = h / 2 + (sy - h / 2) * ghost.k;
        const size = vmin * ghost.size * 4;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: gx - size / 2,
              top: gy - size / 2,
              width: size,
              height: size,
              borderRadius: "50%",
              border: `${vmin * 0.12}px solid ${ghost.color}`,
              background: `radial-gradient(circle, ${ghost.color}33 0%, transparent 70%)`,
              opacity: ghost.alpha * 2,
              filter: `blur(${vmin * 0.25}px)`,
            }}
          />
        );
      })}
      {grainLayer}
    </AbsoluteFill>
  );
};
