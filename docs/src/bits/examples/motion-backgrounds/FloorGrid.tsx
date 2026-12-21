import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Floor Grid",
  description:
    "A hairline floor grid glides toward the viewer and dissolves into a warm horizon haze",
  tags: ["motion-background", "structure", "grid", "perspective", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-floor-grid",
    title: "Floor Grid",
    description:
      "A hairline floor grid glides toward the viewer and dissolves into a warm horizon haze",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/FloorGrid.tsx",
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
      <filter id="floor-grid-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#floor-grid-grain)" />
    </svg>
  );

  const horizon = h * 0.46;
  const lines: React.ReactNode[] = [];
  const rows = 18;
  for (let i = 0; i < rows; i++) {
    const z = ((i + t * 2) % rows) / rows;
    const depth = Math.pow(z, 2.4);
    const y = horizon + (h - horizon) * depth * 1.05;
    lines.push(
      <line
        key={`r${i}`}
        x1={0}
        x2={w}
        y1={y}
        y2={y}
        stroke={peach}
        strokeWidth={1}
        opacity={0.15 + 0.75 * depth}
      />,
    );
  }
  const cols = 40;
  for (let i = -cols; i <= cols; i++) {
    const xb = w / 2 + (i / cols) * w * 2.6;
    lines.push(
      <line
        key={`c${i}`}
        x1={w / 2 + (i / cols) * w * 0.08}
        y1={horizon}
        x2={xb}
        y2={h}
        stroke={peach}
        strokeWidth={1.2}
        opacity={0.45}
      />,
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient
            id="floor-grid-fade"
            x1="0"
            y1={horizon}
            x2="0"
            y2={h}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity={0} />
            <stop offset="0.35" stopColor="white" stopOpacity={0.6} />
            <stop offset="1" stopColor="white" stopOpacity={1} />
          </linearGradient>
          <mask id="floor-grid-mask">
            <rect
              x={0}
              y={horizon}
              width={w}
              height={h - horizon}
              fill="url(#floor-grid-fade)"
            />
          </mask>
        </defs>
        <g mask="url(#floor-grid-mask)">{lines}</g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: horizon - h * 0.25,
          height: h * 0.5,
          background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${amber}55 0%, transparent 70%)`,
          opacity: 0.8 + 0.2 * Math.sin(phase),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: w * 0.15,
          right: w * 0.15,
          top: horizon - 1,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${peach}, transparent)`,
          opacity: 0.8,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
