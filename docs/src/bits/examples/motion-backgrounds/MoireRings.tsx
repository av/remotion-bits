import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Moire Rings",
  description:
    "Two fields of hairline rings drift against each other and throw slow moire interference",
  tags: ["motion-background", "structure", "moire", "rings", "optical", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-moire-rings",
    title: "Moire Rings",
    description:
      "Two fields of hairline rings drift against each other and throw slow moire interference",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/MoireRings.tsx",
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
        opacity: 0.08,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="moire-rings-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#moire-rings-grain)" />
    </svg>
  );

  const spacing = vmin * 1.15;
  const count = Math.ceil(Math.hypot(w, h) / spacing);
  const ax = w * 0.5 + Math.cos(phase) * vmin * 9;
  const ay = h * 0.5 + Math.sin(phase) * vmin * 5;
  const bx = w * 0.5 - Math.cos(phase) * vmin * 9;
  const by = h * 0.5 - Math.sin(phase) * vmin * 5;

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="moire-rings-fade" cx="50%" cy="50%" r="60%">
            <stop offset="0" stopColor="white" stopOpacity={1} />
            <stop offset="1" stopColor="white" stopOpacity={0} />
          </radialGradient>
          <mask id="moire-rings-mask">
            <rect width={w} height={h} fill="url(#moire-rings-fade)" />
          </mask>
        </defs>
        <g mask="url(#moire-rings-mask)" fill="none" strokeWidth={vmin * 0.28}>
          <g stroke={amber} opacity={0.8}>
            {Array.from({ length: count }, (_, i) => (
              <circle key={i} cx={ax} cy={ay} r={(i + 1) * spacing} />
            ))}
          </g>
          <g stroke={peach} opacity={0.55} style={{ mixBlendMode: "screen" }}>
            {Array.from({ length: count }, (_, i) => (
              <circle key={i} cx={bx} cy={by} r={(i + 1) * spacing} />
            ))}
          </g>
        </g>
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
