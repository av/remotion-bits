import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Iso Blocks",
  description:
    "An isometric field of columns rises and falls in a slow wave, lit amber at the crest",
  tags: ["motion-background", "structure", "isometric", "data", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-iso-blocks",
    title: "Iso Blocks",
    description:
      "An isometric field of columns rises and falls in a slow wave, lit amber at the crest",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/IsoBlocks.tsx",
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
      <filter id="iso-blocks-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#iso-blocks-grain)" />
    </svg>
  );

  const n = 13;
  const tile = vmin * 5.2;
  const cx = w * 0.5;
  const cy = h * 0.2;
  const cells: { x: number; y: number; z: number; i: number; j: number }[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const u = i / (n - 1) - 0.5;
      const v = j / (n - 1) - 0.5;
      const wave =
        0.5 +
        0.5 *
          Math.sin(u * 6 + v * 4 - phase * 2) *
          Math.cos(v * 5 - u * 2 + phase);
      cells.push({
        x: cx + (i - j) * tile,
        y: cy + (i + j) * tile * 0.5,
        z: vmin * (1.5 + 20 * Math.pow(wave, 2)),
        i,
        j,
      });
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {cells.map((cell) => {
          const { x, y, z } = cell;
          const hot = z / (vmin * 21.5);
          const top = `${x},${y - z} ${x + tile},${y + tile * 0.5 - z} ${x},${y + tile - z} ${x - tile},${y + tile * 0.5 - z}`;
          const left = `${x - tile},${y + tile * 0.5 - z} ${x},${y + tile - z} ${x},${y + tile} ${x - tile},${y + tile * 0.5}`;
          const right = `${x + tile},${y + tile * 0.5 - z} ${x},${y + tile - z} ${x},${y + tile} ${x + tile},${y + tile * 0.5}`;
          return (
            <g key={`${cell.i}-${cell.j}`}>
              <polygon
                points={left}
                fill={surface}
                stroke={ink}
                strokeWidth={1}
              />
              <polygon
                points={right}
                fill={ink}
                stroke={surface}
                strokeWidth={1}
              />
              <polygon
                points={top}
                fill={hot > 0.7 ? amber : raised}
                stroke={hot > 0.7 ? peach : surface}
                strokeWidth={1}
                opacity={0.6 + 0.4 * hot}
              />
            </g>
          );
        })}
      </svg>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 55%, transparent 40%, ${ink} 90%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
