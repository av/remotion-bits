import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Pen Plot",
  description:
    "Plotter-drawn concentric loops wobble on warm paper with one ring inked in amber",
  tags: [
    "motion-background",
    "texture",
    "plotter",
    "lines",
    "light-ground",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-pen-plot",
    title: "Pen Plot",
    description:
      "Plotter-drawn concentric loops wobble on warm paper with one ring inked in amber",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/PenPlot.tsx",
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
  const ivory = "#fef6f0";
  const grainLayer = (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.12,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="pen-plot-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#pen-plot-grain)" />
    </svg>
  );

  const cx = w * 0.5;
  const cy = h * 0.5;
  const loops = 46;
  const steps = 220;
  const paths = Array.from({ length: loops }, (_, i) => {
    const base = h * (0.05 + i * 0.0105);
    let d = "";
    for (let s = 0; s <= steps; s++) {
      const a = (s / steps) * Math.PI * 2;
      const wob =
        Math.sin(a * 3 + phase + i * 0.12) * (i * 0.0015) * h +
        Math.sin(a * 5 - phase * 2 + i * 0.07) * (i * 0.0009) * h +
        Math.sin(a * 2 + i * 0.3) * h * 0.01;
      const r = base + wob;
      d += `${s === 0 ? "M" : "L"}${(cx + Math.cos(a) * r * 1.25).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)} `;
    }
    return d + "Z";
  });

  return (
    <AbsoluteFill style={{ backgroundColor: ivory, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i === 31 ? amber : ink}
            strokeWidth={i === 31 ? vmin * 0.35 : vmin * 0.09}
            opacity={i === 31 ? 1 : 0.72}
          />
        ))}
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
