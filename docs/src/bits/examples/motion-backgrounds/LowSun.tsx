import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Low Sun",
  description:
    "A soft sun sits low in a warm paper sky while thin haze bands drift across it",
  tags: ["motion-background", "light", "sun", "sky", "light-ground", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-low-sun",
    title: "Low Sun",
    description:
      "A soft sun sits low in a warm paper sky while thin haze bands drift across it",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/LowSun.tsx",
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
  const amber = "#ec8b49";
  const peach = "#fcc192";
  const ivory = "#fef6f0";
  const grainLayer = (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.14,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="low-sun-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#low-sun-grain)" />
    </svg>
  );

  const horizon = h * 0.68;
  const sunY = horizon - h * (0.1 + 0.03 * Math.sin(phase));
  const sunSize = h * 0.3;
  const bands = [0.52, 0.6, 0.76];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ivory,
        backgroundImage: `linear-gradient(180deg, ${ivory} 0%, ${ivory} 25%, ${peach} 68%, ${ivory} 68.1%, ${peach}88 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: w * 0.5 - sunSize * 1.5,
          top: sunY - sunSize * 1.5,
          width: sunSize * 3,
          height: sunSize * 3,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${peach} 0%, ${peach}66 30%, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: w * 0.5 - sunSize / 2,
          top: sunY - sunSize / 2,
          width: sunSize,
          height: sunSize,
          borderRadius: "50%",
          background: `radial-gradient(circle at 50% 40%, ${peach} 0%, ${amber} 100%)`,
          clipPath: `inset(0 0 ${Math.max(0, sunY + sunSize / 2 - horizon)}px 0)`,
        }}
      />
      {bands.map((band, i) => {
        const y = h * band + Math.sin(phase + i) * h * 0.006;
        const drift =
          Math.sin(phase * (i % 2 === 0 ? 1 : -1) + i * 1.7) * w * 0.05;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: w * (0.1 + (i % 3) * 0.08) + drift,
              width: w * (0.5 + (i % 2) * 0.25),
              top: y,
              height: h * (0.006 + (i % 3) * 0.004),
              borderRadius: h,
              background: band < 0.68 ? ivory : peach,
              opacity: band < 0.68 ? 0.6 : 0.45,
              filter: `blur(${vmin * 0.9}px)`,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: horizon,
          height: 1,
          background: amber,
          opacity: 0.35,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
