import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Portal Tunnel",
  description: "Rounded frames recede endlessly toward a warm vanishing point",
  tags: ["motion-background", "structure", "tunnel", "depth", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-portal-tunnel",
    title: "Portal Tunnel",
    description:
      "Rounded frames recede endlessly toward a warm vanishing point",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/PortalTunnel.tsx",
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
      <filter id="portal-tunnel-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#portal-tunnel-grain)" />
    </svg>
  );

  const count = 26;
  const vx = w * 0.5 + Math.cos(phase) * w * 0.03;
  const vy = h * 0.5 + Math.sin(phase) * h * 0.03;
  const frames = Array.from({ length: count }, (_, i) => {
    const z = ((i + t * 3) % count) / count;
    const scale = Math.pow(z, 3) * 1.4 + 0.02;
    return { z, scale, i };
  }).sort((a, b) => a.z - b.z);

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: vx - h * 0.3,
          top: vy - h * 0.3,
          width: h * 0.6,
          height: h * 0.6,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${peach}cc 0%, ${amber}55 25%, transparent 65%)`,
          filter: `blur(${vmin * 1.5}px)`,
        }}
      />
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {frames.map((frameItem) => {
          const fw = w * frameItem.scale;
          const fh = h * frameItem.scale;
          const cx = w / 2 + (vx - w / 2) * (1 - frameItem.scale);
          const cy = h / 2 + (vy - h / 2) * (1 - frameItem.scale);
          const fadeIn = Math.min(1, frameItem.z * 6);
          const fadeOut = Math.min(1, (1 - frameItem.z) * 4);
          return (
            <rect
              key={frameItem.i}
              x={cx - fw / 2}
              y={cy - fh / 2}
              width={fw}
              height={fh}
              rx={Math.min(fw, fh) * 0.08}
              fill="none"
              stroke={frameItem.z < 0.35 ? peach : amber}
              strokeWidth={Math.max(1, frameItem.scale * vmin * 0.3)}
              opacity={fadeIn * fadeOut * (0.25 + 0.6 * (1 - frameItem.z))}
            />
          );
        })}
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
