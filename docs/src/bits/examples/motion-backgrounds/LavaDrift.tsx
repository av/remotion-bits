import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Lava Drift",
  description:
    "Gooey amber blobs merge and split like a slow lava lamp under a soft glow",
  tags: ["motion-background", "matter", "blobs", "liquid", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-lava-drift",
    title: "Lava Drift",
    description:
      "Gooey amber blobs merge and split like a slow lava lamp under a soft glow",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/LavaDrift.tsx",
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
      <filter id="lava-drift-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#lava-drift-grain)" />
    </svg>
  );

  const blobs = Array.from({ length: 9 }, (_, i) => {
    const speed = (i % 3) + 1;
    const dir = i % 2 === 0 ? 1 : -1;
    const angle = phase * speed * dir + i * 2.1;
    return {
      x: w * (0.3 + 0.4 * ((i * 0.37) % 1)) + Math.cos(angle) * w * 0.12,
      y: h * 0.5 + Math.sin(angle * 0.5 + i) * h * 0.3 * (i % 2 === 0 ? 1 : -1),
      r: vmin * (7 + (i % 4) * 3.5),
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <filter id="lava-drift-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation={vmin * 2.2} />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12" />
          </filter>
          <radialGradient id="lava-drift-fill" cx="40%" cy="35%" r="75%">
            <stop offset="0%" stopColor={peach} />
            <stop offset="55%" stopColor={amber} />
            <stop offset="100%" stopColor={amber} stopOpacity={0.7} />
          </radialGradient>
          <filter id="lava-drift-glow">
            <feGaussianBlur stdDeviation={vmin * 6} />
          </filter>
        </defs>
        <g filter="url(#lava-drift-glow)" opacity={0.35}>
          {blobs.map((blob, i) => (
            <circle key={i} cx={blob.x} cy={blob.y} r={blob.r} fill={amber} />
          ))}
        </g>
        <g filter="url(#lava-drift-goo)">
          <rect x={0} y={0} width={w} height={h} fill="transparent" />
          {blobs.map((blob, i) => (
            <circle
              key={i}
              cx={blob.x}
              cy={blob.y}
              r={blob.r}
              fill="url(#lava-drift-fill)"
            />
          ))}
        </g>
      </svg>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, transparent 45%, ${ink} 100%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
