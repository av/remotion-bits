import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "String Ribbon",
  description:
    "A twisted ribbon drawn from a hundred hairline strings that folds through itself",
  tags: ["motion-background", "structure", "lines", "ribbon", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-string-ribbon",
    title: "String Ribbon",
    description:
      "A twisted ribbon drawn from a hundred hairline strings that folds through itself",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/StringRibbon.tsx",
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
      <filter id="string-ribbon-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#string-ribbon-grain)" />
    </svg>
  );

  const strings = 110;
  const steps = 120;
  const paths = Array.from({ length: strings }, (_, i) => {
    const k = i / (strings - 1) - 0.5;
    let d = "";
    for (let s = 0; s <= steps; s++) {
      const x = s / steps;
      const center =
        h * 0.5 +
        Math.sin(x * 3.2 + phase) * h * 0.16 +
        Math.sin(x * 1.3 - phase) * h * 0.08;
      const twist = Math.cos(x * 4.2 - phase + Math.sin(phase) * 0.5);
      const y = center + k * h * 0.34 * twist;
      d += `${s === 0 ? "M" : "L"}${(x * w * 1.1 - w * 0.05).toFixed(1)},${y.toFixed(1)} `;
    }
    return { d, k };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {paths.map((path, i) => (
          <path
            key={i}
            d={path.d}
            fill="none"
            stroke={Math.abs(path.k) < 0.12 ? peach : amber}
            strokeWidth={1.1}
            opacity={0.18 + 0.5 * (1 - Math.abs(path.k) * 2)}
            style={{ mixBlendMode: "screen" }}
          />
        ))}
      </svg>
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, ${ink} 0%, transparent 18%, transparent 82%, ${ink} 100%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
