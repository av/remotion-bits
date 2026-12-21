import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Paper Relief",
  description:
    "Embossed paper relief whose raking light circles slowly, so the surface seems to turn",
  tags: [
    "motion-background",
    "texture",
    "paper",
    "relief",
    "light-ground",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-paper-relief",
    title: "Paper Relief",
    description:
      "Embossed paper relief whose raking light circles slowly, so the surface seems to turn",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/PaperRelief.tsx",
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
  const peach = "#fcc192";
  const ivory = "#fef6f0";
  const grainLayer = (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.06,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <filter id="paper-relief-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paper-relief-grain)" />
    </svg>
  );

  const azimuth = (phase * 180) / Math.PI;

  return (
    <AbsoluteFill style={{ backgroundColor: ivory, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <filter id="paper-relief-light" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={`${0.0024 * (1080 / h)} ${0.0036 * (1080 / h)}`}
            numOctaves={4}
            seed={7}
            result="noise"
          />
          <feDiffuseLighting
            in="noise"
            surfaceScale={vmin * 1.3}
            diffuseConstant={1.25}
            lightingColor={ivory}
            result="lit"
          >
            <feDistantLight azimuth={azimuth} elevation={36} />
          </feDiffuseLighting>
          <feComponentTransfer in="lit">
            <feFuncR type="linear" slope={1.05} intercept={-0.02} />
            <feFuncG type="linear" slope={1.02} intercept={-0.04} />
            <feFuncB type="linear" slope={0.98} intercept={-0.07} />
          </feComponentTransfer>
        </filter>
        <rect width={w} height={h} filter="url(#paper-relief-light)" />
      </svg>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at ${50 + 30 * Math.cos(phase)}% ${50 - 30 * Math.sin(phase)}%, ${peach}33 0%, transparent 60%)`,
          mixBlendMode: "multiply",
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
