import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Soft Bloom",
  description:
    "Three large out-of-focus blooms orbit slowly over ink, the classic quiet hero background",
  tags: ["motion-background", "light", "gradient", "bloom", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-soft-bloom",
    title: "Soft Bloom",
    description:
      "Three large out-of-focus blooms orbit slowly over ink, the classic quiet hero background",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/SoftBloom.tsx",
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
        opacity: 0.12,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="soft-bloom-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#soft-bloom-grain)" />
    </svg>
  );

  const blooms = [
    {
      color: amber,
      size: 0.95,
      x: 0.34,
      y: 0.58,
      rx: 0.12,
      ry: 0.08,
      speed: 1,
      offset: 0,
      alpha: 0.8,
    },
    {
      color: peach,
      size: 0.6,
      x: 0.66,
      y: 0.42,
      rx: 0.1,
      ry: 0.1,
      speed: -1,
      offset: 1.4,
      alpha: 0.55,
    },
    {
      color: amber,
      size: 0.45,
      x: 0.58,
      y: 0.74,
      rx: 0.14,
      ry: 0.05,
      speed: 2,
      offset: 3.1,
      alpha: 0.45,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      {blooms.map((bloom, i) => {
        const size = bloom.size * h;
        const x =
          (bloom.x + Math.cos(phase * bloom.speed + bloom.offset) * bloom.rx) *
          w;
        const y =
          (bloom.y + Math.sin(phase * bloom.speed + bloom.offset) * bloom.ry) *
          h;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${bloom.color} 0%, transparent 68%)`,
              opacity: bloom.alpha * (0.85 + 0.15 * Math.sin(phase * 2 + i)),
              filter: `blur(${vmin * 4}px)`,
              mixBlendMode: "screen",
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, transparent 40%, ${ink} 100%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
