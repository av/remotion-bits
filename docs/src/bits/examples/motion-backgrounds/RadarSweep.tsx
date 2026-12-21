import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Radar Sweep",
  description:
    "A polar grid swept by a soft amber beam that wakes up targets as it passes",
  tags: ["motion-background", "structure", "radar", "polar", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-radar-sweep",
    title: "Radar Sweep",
    description:
      "A polar grid swept by a soft amber beam that wakes up targets as it passes",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/RadarSweep.tsx",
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
      <filter id="radar-sweep-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#radar-sweep-grain)" />
    </svg>
  );

  const cx = w * 0.5;
  const cy = h * 0.5;
  const radius = h * 0.44;
  const sweep = phase;
  const blips = Array.from({ length: 16 }, (_, i) => ({
    a: random(`blip-a-${i}`) * Math.PI * 2,
    r: 0.15 + random(`blip-r-${i}`) * 0.8,
  }));

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: cx - radius,
          top: cy - radius,
          width: radius * 2,
          height: radius * 2,
          borderRadius: "50%",
          background: `conic-gradient(from ${(sweep * 180) / Math.PI + 90 - 110}deg, transparent 0deg, ${amber}08 40deg, ${amber}30 90deg, ${amber}88 109deg, ${peach} 110deg, transparent 110.6deg)`,
        }}
      />
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {[0.25, 0.5, 0.75, 1].map((k) => (
          <circle
            key={k}
            cx={cx}
            cy={cy}
            r={radius * k}
            fill="none"
            stroke={k === 1 ? amber : raised}
            strokeWidth={1}
            opacity={k === 1 ? 0.6 : 1}
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={cx + Math.cos(a) * radius}
              y2={cy + Math.sin(a) * radius}
              stroke={raised}
              strokeWidth={1}
            />
          );
        })}
        {Array.from({ length: 120 }, (_, i) => {
          const a = (i / 120) * Math.PI * 2;
          const long = i % 10 === 0;
          return (
            <line
              key={`t${i}`}
              x1={cx + Math.cos(a) * radius}
              y1={cy + Math.sin(a) * radius}
              x2={cx + Math.cos(a) * radius * (long ? 1.04 : 1.02)}
              y2={cy + Math.sin(a) * radius * (long ? 1.04 : 1.02)}
              stroke={long ? peach : raised}
              strokeWidth={1}
            />
          );
        })}
        {blips.map((blip, i) => {
          const behind =
            (((sweep - blip.a) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const glow = Math.exp(-behind * 1.4);
          const x = cx + Math.cos(blip.a) * blip.r * radius;
          const y = cy + Math.sin(blip.a) * blip.r * radius;
          return (
            <g key={`b${i}`} opacity={0.15 + 0.85 * glow}>
              <circle cx={x} cy={y} r={vmin * 0.45} fill={peach} />
              <circle
                cx={x}
                cy={y}
                r={vmin * (0.8 + 2.5 * (1 - glow))}
                fill="none"
                stroke={amber}
                strokeWidth={1}
                opacity={glow}
              />
            </g>
          );
        })}
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
