import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Light Slit",
  description:
    "A door-thin slit of light opens and narrows in the dark, spilling onto a reflective floor",
  tags: ["motion-background", "light", "door", "volumetric", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-light-slit",
    title: "Light Slit",
    description:
      "A door-thin slit of light opens and narrows in the dark, spilling onto a reflective floor",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/LightSlit.tsx",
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
      <filter id="light-slit-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#light-slit-grain)" />
    </svg>
  );

  const open = 0.5 + 0.5 * Math.sin(phase - Math.PI / 2);
  const slitW = vmin * (0.4 + 2.6 * open);
  const cx = w * 0.5;
  const top = h * 0.16;
  const floor = h * 0.72;

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: cx - w * 0.35,
          width: w * 0.7,
          top: top - h * 0.1,
          height: floor - top + h * 0.2,
          background: `radial-gradient(ellipse at 50% 50%, ${amber}40 0%, transparent 60%)`,
          opacity: 0.4 + 0.6 * open,
          filter: `blur(${vmin * 3}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx - slitW / 2,
          width: slitW,
          top,
          height: floor - top,
          background: `linear-gradient(90deg, ${peach}, #ffffff 50%, ${peach})`,
          boxShadow: `0 0 ${vmin * 3}px ${vmin * 0.6}px ${amber}aa, 0 0 ${vmin * 12}px ${vmin * 2}px ${amber}44`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx - w * 0.5,
          width: w,
          top: floor,
          height: h - floor,
          background: `radial-gradient(ellipse at 50% 0%, ${peach}66 0%, ${amber}22 ${10 + 25 * open}%, transparent ${30 + 30 * open}%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx - slitW * 0.6,
          width: slitW * 1.2,
          top: floor,
          height: h * 0.24,
          background: `linear-gradient(180deg, ${peach}aa, transparent)`,
          filter: `blur(${vmin * 0.8}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: floor,
          height: 1,
          background: raised,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
