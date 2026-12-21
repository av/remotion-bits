import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Tile Flip",
  description:
    "A mosaic of dark tiles flips in a diagonal wave to reveal their amber backs",
  tags: ["motion-background", "structure", "tiles", "3d", "mosaic", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-tile-flip",
    title: "Tile Flip",
    description:
      "A mosaic of dark tiles flips in a diagonal wave to reveal their amber backs",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/TileFlip.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => {
  const frame = useCurrentFrame();
  const rect = useViewportRect();
  const loopFrames = 300;
  const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
  const w = rect.width;
  const h = rect.height;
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
        opacity: 0.08,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="tile-flip-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#tile-flip-grain)" />
    </svg>
  );

  const cols = 16;
  const rows = 9;
  const size = w / cols;

  return (
    <AbsoluteFill
      style={{ backgroundColor: ink, overflow: "hidden", perspective: w * 1.2 }}
    >
      {Array.from({ length: cols * rows }, (_, n) => {
        const i = n % cols;
        const j = Math.floor(n / cols);
        const wave = (i / cols) * 0.55 + (j / rows) * 0.45;
        const local = (((t * 2 - wave) % 1) + 1) % 1;
        const flip =
          local < 0.25
            ? 0
            : local < 0.45
              ? (local - 0.25) / 0.2
              : local < 0.6
                ? 1
                : local < 0.8
                  ? 1 - (local - 0.6) / 0.2
                  : 0;
        const eased = 0.5 - 0.5 * Math.cos(flip * Math.PI);
        const angle = eased * 180;
        const showBack = angle > 90;
        const lit = Math.sin(eased * Math.PI);
        return (
          <div
            key={n}
            style={{
              position: "absolute",
              left: i * size + size * 0.06,
              top: j * size + (h - rows * size) / 2 + size * 0.06,
              width: size * 0.88,
              height: size * 0.88,
              borderRadius: size * 0.12,
              transform: `rotateY(${angle}deg)`,
              background: showBack
                ? `linear-gradient(135deg, ${peach}, ${amber})`
                : `linear-gradient(135deg, ${raised}, ${surface})`,
              boxShadow:
                lit > 0.1 ? `0 0 ${size * 0.4 * lit}px ${amber}55` : "none",
              opacity: showBack ? 0.9 : 1,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, transparent 35%, ${ink}ee 100%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
