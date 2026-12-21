import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Sunburst",
  description:
    "Hundreds of hairline rays fan up from below the frame while bands of light rotate through them",
  tags: ["motion-background", "structure", "rays", "light", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-sunburst",
    title: "Sunburst",
    description:
      "Hundreds of hairline rays fan up from below the frame while bands of light rotate through them",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/Sunburst.tsx",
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
      <filter id="sunburst-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#sunburst-grain)" />
    </svg>
  );

  const cx = w * 0.5;
  const cy = h * 1.08;
  const count = 220;
  const length = Math.hypot(w, h) * 1.1;

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient
            id="sunburst-fade"
            cx={cx}
            cy={cy}
            r={length * 0.75}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity={1} />
            <stop offset="1" stopColor="white" stopOpacity={0} />
          </radialGradient>
          <mask id="sunburst-mask">
            <rect width={w} height={h} fill="url(#sunburst-fade)" />
          </mask>
        </defs>
        <g mask="url(#sunburst-mask)">
          {Array.from({ length: count }, (_, i) => {
            const a = Math.PI + (i / (count - 1)) * Math.PI;
            const band =
              Math.pow(0.5 + 0.5 * Math.sin(a * 7 + phase), 6) +
              0.6 * Math.pow(0.5 + 0.5 * Math.sin(a * 3 - phase * 2), 8);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(a) * length}
                y2={cy + Math.sin(a) * length}
                stroke={band > 0.5 ? peach : amber}
                strokeWidth={1.2}
                opacity={0.1 + 0.7 * band}
              />
            );
          })}
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: cx - h * 0.6,
          top: h - h * 0.3,
          width: h * 1.2,
          height: h * 0.6,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${peach}aa 0%, ${amber}44 30%, transparent 65%)`,
          filter: `blur(${vmin * 2}px)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
