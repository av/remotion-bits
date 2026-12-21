import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Glass Panes",
  description:
    "Frosted glass panels float at different depths over moving warm light",
  tags: ["motion-background", "light", "glass", "depth", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-glass-panes",
    title: "Glass Panes",
    description:
      "Frosted glass panels float at different depths over moving warm light",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/GlassPanes.tsx",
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
      <filter id="glass-panes-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#glass-panes-grain)" />
    </svg>
  );

  const panes = [
    { x: 0.12, y: 0.2, w: 0.3, h: 0.5, depth: 1, r: 2.4 },
    { x: 0.36, y: 0.36, w: 0.34, h: 0.46, depth: 0.6, r: 2.4 },
    { x: 0.62, y: 0.14, w: 0.24, h: 0.38, depth: 1.4, r: 2.4 },
    { x: 0.66, y: 0.58, w: 0.22, h: 0.26, depth: 0.8, r: 2 },
  ];
  const ax = w * (0.45 + 0.2 * Math.cos(phase));
  const ay = h * (0.5 + 0.18 * Math.sin(phase));
  const bx = w * (0.62 + 0.16 * Math.cos(-phase + 2));
  const by = h * (0.4 + 0.2 * Math.sin(-phase + 2));

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: ax - h * 0.4,
          top: ay - h * 0.4,
          width: h * 0.8,
          height: h * 0.8,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${amber} 0%, transparent 65%)`,
          opacity: 0.8,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: bx - h * 0.25,
          top: by - h * 0.25,
          width: h * 0.5,
          height: h * 0.5,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${peach} 0%, transparent 65%)`,
          opacity: 0.7,
        }}
      />
      {panes.map((pane, i) => {
        const dx = Math.cos(phase + i) * vmin * 1.5 * pane.depth;
        const dy = Math.sin(phase + i) * vmin * 1 * pane.depth;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: pane.x * w + dx,
              top: pane.y * h + dy,
              width: pane.w * w,
              height: pane.h * h,
              borderRadius: vmin * pane.r,
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02) 45%, rgba(255,255,255,0.05))",
              border: "1px solid rgba(255,255,255,0.14)",
              backdropFilter: `blur(${vmin * 3 * pane.depth}px)`,
              boxShadow: `0 ${vmin * 2}px ${vmin * 6}px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.2)`,
            }}
          />
        );
      })}
      {grainLayer}
    </AbsoluteFill>
  );
};
