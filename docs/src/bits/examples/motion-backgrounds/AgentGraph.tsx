import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Agent Graph",
  description:
    "A layered node graph where pulses of light hand off between agents along curved edges",
  tags: [
    "motion-background",
    "structure",
    "network",
    "graph",
    "agents",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-agent-graph",
    title: "Agent Graph",
    description:
      "A layered node graph where pulses of light hand off between agents along curved edges",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/AgentGraph.tsx",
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
      <filter id="agent-graph-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#agent-graph-grain)" />
    </svg>
  );

  const layers = [3, 5, 6, 5, 3];
  const nodes = layers.flatMap((count, l) =>
    Array.from({ length: count }, (_, k) => ({
      l,
      x: w * (0.14 + (l / (layers.length - 1)) * 0.72),
      y:
        h * (0.5 + (k - (count - 1) / 2) * 0.15) +
        Math.sin(phase + l + k) * vmin * 0.6,
    })),
  );
  const edges: {
    a: (typeof nodes)[number];
    b: (typeof nodes)[number];
    seed: number;
  }[] = [];
  nodes.forEach((a, ai) => {
    nodes.forEach((b, bi) => {
      if (b.l === a.l + 1 && random(`edge-${ai}-${bi}`) > 0.45)
        edges.push({ a, b, seed: random(`pulse-${ai}-${bi}`) });
    });
  });
  const bez = (
    a: { x: number; y: number },
    b: { x: number; y: number },
    k: number,
  ) => {
    const mx = (a.x + b.x) / 2;
    const u = 1 - k;
    return {
      x:
        u * u * u * a.x +
        3 * u * u * k * mx +
        3 * u * k * k * mx +
        k * k * k * b.x,
      y:
        u * u * u * a.y +
        3 * u * u * k * a.y +
        3 * u * k * k * b.y +
        k * k * k * b.y,
    };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {edges.map((edge, i) => {
          const mx = (edge.a.x + edge.b.x) / 2;
          return (
            <path
              key={i}
              d={`M${edge.a.x},${edge.a.y} C${mx},${edge.a.y} ${mx},${edge.b.y} ${edge.b.x},${edge.b.y}`}
              fill="none"
              stroke={amber}
              strokeWidth={1.4}
              opacity={0.28}
            />
          );
        })}
        {edges.map((edge, i) => {
          const local = (t * 2 + edge.seed) % 1;
          const k = (local - edge.a.l * 0.12) / 0.3;
          if (k < 0 || k > 1) return null;
          const p = bez(edge.a, edge.b, k);
          return (
            <g key={`p${i}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r={vmin * 1.4}
                fill={amber}
                opacity={0.18}
              />
              <circle cx={p.x} cy={p.y} r={vmin * 0.35} fill={peach} />
            </g>
          );
        })}
        {nodes.map((node, i) => {
          const active = Math.pow(
            0.5 + 0.5 * Math.sin(phase * 2 - node.l * 1.2 + i),
            4,
          );
          const s = vmin * 1.6;
          return (
            <g key={`n${i}`}>
              <rect
                x={node.x - s}
                y={node.y - s}
                width={s * 2}
                height={s * 2}
                rx={s * 0.5}
                fill={surface}
                stroke={active > 0.5 ? peach : amber}
                strokeWidth={2}
                opacity={0.5 + 0.5 * active}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={s * 0.32}
                fill={active > 0.5 ? peach : amber}
              />
              {active > 0.5 && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={s * 2.4}
                  fill={amber}
                  opacity={0.12 * active}
                />
              )}
            </g>
          );
        })}
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
