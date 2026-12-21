import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Ridgelines",
  description:
    "Stacked signal ridgelines rise in the middle of the frame and roll like a slow pulse",
  tags: ["motion-background", "structure", "lines", "signal", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-ridgelines",
    title: "Ridgelines",
    description:
      "Stacked signal ridgelines rise in the middle of the frame and roll like a slow pulse",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/Ridgelines.tsx",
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
      <filter id="ridgelines-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#ridgelines-grain)" />
    </svg>
  );

  const count = 44;
  const top = h * 0.16;
  const gap = (h * 0.74) / count;
  const points = 140;
  const paths = Array.from({ length: count }, (_, i) => {
    const baseY = top + i * gap;
    let d = "";
    for (let p = 0; p <= points; p++) {
      const x = p / points;
      const envelope = Math.exp(-Math.pow((x - 0.5) / 0.17, 2));
      const signal =
        Math.sin(x * 23 + i * 0.7 + phase * 2) * 0.35 +
        Math.sin(x * 41 - i * 1.3 + phase * 3) * 0.25 +
        Math.sin(x * 9 + i * 0.31 - phase) * 0.5;
      const y = baseY - envelope * (0.6 + 0.4 * Math.abs(signal)) * gap * 5.5;
      d += `${p === 0 ? "M" : "L"}${(x * w).toFixed(1)},${y.toFixed(1)} `;
    }
    return { d, baseY, i };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {paths.map((path) => {
          const k = path.i / count;
          return (
            <g key={path.i}>
              <path d={`${path.d} L${w},${h} L0,${h} Z`} fill={ink} />
              <path
                d={path.d}
                fill="none"
                stroke={k > 0.55 && k < 0.75 ? peach : amber}
                strokeWidth={vmin * 0.11}
                opacity={0.25 + 0.75 * Math.sin(k * Math.PI)}
              />
            </g>
          );
        })}
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
