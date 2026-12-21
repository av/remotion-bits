import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Halo Rings",
  description:
    "Concentric dashed and partial arcs turn at different speeds around an off-centre point",
  tags: ["motion-background", "structure", "rings", "arcs", "hud", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-halo-rings",
    title: "Halo Rings",
    description:
      "Concentric dashed and partial arcs turn at different speeds around an off-centre point",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/HaloRings.tsx",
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
        opacity: 0.08,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="halo-rings-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#halo-rings-grain)" />
    </svg>
  );

  const cx = w * 0.68;
  const cy = h * 0.52;
  const rings = [
    { r: 0.16, dash: [2, 6], width: 0.25, speed: 1, color: raised, arc: 1 },
    { r: 0.24, dash: [40, 12], width: 0.12, speed: -1, color: peach, arc: 0.7 },
    { r: 0.3, dash: [1, 3], width: 0.9, speed: 2, color: raised, arc: 1 },
    {
      r: 0.38,
      dash: [120, 40],
      width: 0.12,
      speed: 1,
      color: amber,
      arc: 0.45,
    },
    { r: 0.47, dash: [6, 10], width: 0.12, speed: -2, color: raised, arc: 1 },
    {
      r: 0.58,
      dash: [300, 60],
      width: 0.18,
      speed: -1,
      color: amber,
      arc: 0.3,
    },
    { r: 0.72, dash: [2, 14], width: 0.4, speed: 1, color: raised, arc: 1 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: cx - h * 0.3,
          top: cy - h * 0.3,
          width: h * 0.6,
          height: h * 0.6,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${amber}44 0%, transparent 60%)`,
        }}
      />
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {rings.map((ring, i) => {
          const r = ring.r * h;
          const circumference = Math.PI * 2 * r;
          const scale = vmin * 0.1;
          const dash =
            ring.arc < 1
              ? `${circumference * ring.arc} ${circumference}`
              : ring.dash.map((d) => d * scale * 4).join(" ");
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={ring.color}
              strokeWidth={vmin * ring.width}
              strokeDasharray={dash}
              strokeLinecap={ring.arc < 1 ? "round" : "butt"}
              transform={`rotate(${(phase * ring.speed * 180) / Math.PI + i * 40} ${cx} ${cy})`}
              opacity={ring.color === raised ? 1 : 0.85}
            />
          );
        })}
        <circle cx={cx} cy={cy} r={vmin * 1} fill={peach} />
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
