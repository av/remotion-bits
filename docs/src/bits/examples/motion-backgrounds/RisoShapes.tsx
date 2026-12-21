import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Riso Shapes",
  description:
    "Two-ink risograph shapes drift and overprint on warm paper with slight misregistration",
  tags: [
    "motion-background",
    "texture",
    "print",
    "riso",
    "light-ground",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-riso-shapes",
    title: "Riso Shapes",
    description:
      "Two-ink risograph shapes drift and overprint on warm paper with slight misregistration",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/RisoShapes.tsx",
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
        opacity: 0.2,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="riso-shapes-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#riso-shapes-grain)" />
    </svg>
  );

  const ease = (x: number) => 0.5 - 0.5 * Math.cos(x);
  const circleX = w * (0.38 + 0.08 * Math.sin(phase));
  const circleY = h * (0.48 + 0.04 * Math.cos(phase));
  const arcX = w * (0.6 - 0.06 * Math.sin(phase + 1));
  const barY = h * (0.24 + 0.5 * ease(phase));
  const shift = vmin * 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: ivory, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <filter id="riso-shapes-ink">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves={1}
              seed={3}
              result="speck"
            />
            <feColorMatrix
              in="speck"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6"
              result="mask"
            />
            <feComposite in="SourceGraphic" in2="mask" operator="in" />
          </filter>
        </defs>
        <g filter="url(#riso-shapes-ink)" style={{ mixBlendMode: "multiply" }}>
          <circle cx={circleX} cy={circleY} r={h * 0.27} fill={amber} />
          <rect
            x={w * 0.08}
            y={barY - h * 0.045}
            width={w * 0.84}
            height={h * 0.09}
            fill={amber}
            opacity={0.85}
          />
        </g>
        <g
          filter="url(#riso-shapes-ink)"
          style={{ mixBlendMode: "multiply" }}
          transform={`translate(${shift} ${-shift})`}
        >
          <path
            d={`M ${arcX - h * 0.3} ${h * 0.78} A ${h * 0.3} ${h * 0.3} 0 0 1 ${arcX + h * 0.3} ${h * 0.78} Z`}
            fill={ink}
            opacity={0.94}
          />
          <circle
            cx={w * 0.78}
            cy={h * 0.26}
            r={h * 0.06}
            fill={ink}
            opacity={0.94}
          />
        </g>
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
