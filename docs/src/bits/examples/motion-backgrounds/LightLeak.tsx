import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Light Leak",
  description:
    "Warm film light leaks sweep in from the frame edge in soft bands and burn out again with a faint gate flicker",
  tags: ["motion-background", "light", "film", "analog", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-light-leak",
    title: "Light Leak",
    description:
      "Warm film light leaks sweep in from the frame edge in soft bands and burn out again with a faint gate flicker",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/LightLeak.tsx",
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
        opacity: 0.18,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="light-leak-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#light-leak-grain)" />
    </svg>
  );

  const flicker = 0.93 + 0.07 * Math.sin(frame * 2.7) * Math.sin(frame * 1.3);
  const surge = Math.pow(0.5 + 0.5 * Math.sin(phase - Math.PI / 2), 1.5);
  const bands = [
    { x: 0.82, width: 0.34, color: amber, alpha: 0.75, speed: 1, offset: 0 },
    { x: 0.95, width: 0.16, color: peach, alpha: 0.85, speed: 1, offset: 0.8 },
    { x: 0.7, width: 0.22, color: amber, alpha: 0.45, speed: 2, offset: 2.1 },
    {
      x: 1.0,
      width: 0.08,
      color: "#ffffff",
      alpha: 0.6,
      speed: 1,
      offset: 1.4,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      {bands.map((band, i) => {
        const drift =
          Math.sin(phase * band.speed + band.offset) * 0.08 - surge * 0.12;
        const width = band.width * w * (0.8 + 0.4 * surge);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: (band.x + drift) * w - width / 2,
              top: -h * 0.2,
              width,
              height: h * 1.4,
              transform: `rotate(${12 + i * 3}deg)`,
              background: `linear-gradient(90deg, transparent, ${band.color} 50%, transparent)`,
              opacity: band.alpha * (0.35 + 0.65 * surge) * flicker,
              filter: `blur(${vmin * (3 + i)}px)`,
              mixBlendMode: "screen",
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          right: -w * 0.1,
          top: h * 0.1,
          width: w * 0.45,
          height: h * 0.8,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${peach} 0%, ${amber}88 30%, transparent 70%)`,
          opacity: 0.25 + 0.6 * surge,
          filter: `blur(${vmin * 5}px)`,
          mixBlendMode: "screen",
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, ${ink} 0%, ${ink}cc 25%, transparent 65%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
