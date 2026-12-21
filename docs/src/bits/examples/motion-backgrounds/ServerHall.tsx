import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Server Hall",
  description:
    "A slow dolly down a dark corridor of racks with amber status lights",
  tags: ["motion-background", "structure", "perspective", "corridor", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-server-hall",
    title: "Server Hall",
    description:
      "A slow dolly down a dark corridor of racks with amber status lights",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/ServerHall.tsx",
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
      <filter id="server-hall-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#server-hall-grain)" />
    </svg>
  );

  const cx = w * 0.5;
  const cy = h * 0.47;
  const focal = h * 0.62;
  const count = 14;
  const depth = 0.9;
  const project = (x: number, y: number, z: number) => ({
    x: cx + (x / z) * focal,
    y: cy + (y / z) * focal,
  });
  const racks = Array.from({ length: count }, (_, k) => ({
    k,
    z: 0.45 + ((((k - t * 2) % count) + count) % count) * 1.05,
  })).sort((a, b) => b.z - a.z);
  const shapes: React.ReactNode[] = [];
  racks.forEach(({ k, z }) => {
    const fog = Math.min(1, 2.4 / z) * Math.min(1, (z - 0.45) / 0.5);
    for (const side of [-1, 1]) {
      const x = side * 1.15;
      const a = project(x, -0.9, z);
      const b = project(x, -0.9, z + depth);
      const c = project(x, 0.75, z + depth);
      const d = project(x, 0.75, z);
      shapes.push(
        <polygon
          key={`r-${k}-${side}`}
          points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y} ${d.x},${d.y}`}
          fill={surface}
          stroke={amber}
          strokeWidth={1}
          strokeOpacity={0.25}
          opacity={fog}
        />,
      );
      for (let row = 0; row < 16; row++) {
        const y = -0.82 + row * 0.1;
        if (random(`led-${k}-${side}-${row}`) < 0.3) continue;
        const blink = Math.sin(phase * (1 + (row % 3)) + k * 1.7 + row) > -0.2;
        const start = 0.08 + random(`ledz-${k}-${side}-${row}`) * 0.5;
        const p1 = project(x, y, z + start);
        const p2 = project(x, y, z + start + 0.08);
        shapes.push(
          <line
            key={`l-${k}-${side}-${row}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={row % 4 === 0 ? peach : amber}
            strokeWidth={Math.max(1.5, (vmin * 0.8) / z)}
            opacity={fog * (blink ? 1 : 0.15)}
            strokeLinecap="round"
          />,
        );
      }
    }
    const f1 = project(-1.15, 0.75, z);
    const f2 = project(1.15, 0.75, z);
    shapes.push(
      <line
        key={`f-${k}`}
        x1={f1.x}
        y1={f1.y}
        x2={f2.x}
        y2={f2.y}
        stroke={raised}
        strokeWidth={1}
        opacity={fog * 0.6}
      />,
    );
  });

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
          background: `radial-gradient(circle, ${peach}aa 0%, ${amber}66 25%, transparent 60%)`,
          filter: `blur(${vmin * 2}px)`,
        }}
      />
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {shapes}
      </svg>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 47%, transparent 30%, ${ink}aa 100%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
