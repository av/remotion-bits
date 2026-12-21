import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Orbit Plane",
  description:
    "Hairline orbits on a tilted plane with small bodies tracing them around a warm centre",
  tags: ["motion-background", "structure", "orbit", "rings", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-orbit-plane",
    title: "Orbit Plane",
    description:
      "Hairline orbits on a tilted plane with small bodies tracing them around a warm centre",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/OrbitPlane.tsx",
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
      <filter id="orbit-plane-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#orbit-plane-grain)" />
    </svg>
  );

  const cx = w * 0.5;
  const cy = h * 0.55;
  const tilt = 0.28 + 0.03 * Math.sin(phase);
  const orbits = [0.12, 0.2, 0.29, 0.39, 0.5, 0.63, 0.78].map((r, i) => ({
    r: r * w * 0.55,
    speed: [5, 4, 3, 2, 2, 1, 1][i],
    offset: i * 1.9,
    size: vmin * (0.35 + (i % 3) * 0.2),
  }));

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: cx - h * 0.35,
          top: cy - h * 0.35,
          width: h * 0.7,
          height: h * 0.7,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${amber}66 0%, transparent 60%)`,
          filter: `blur(${vmin * 2}px)`,
        }}
      />
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {orbits.map((orbit, i) => {
          const a = phase * orbit.speed + orbit.offset;
          const px = cx + Math.cos(a) * orbit.r;
          const py = cy + Math.sin(a) * orbit.r * tilt;
          const front = Math.sin(a) > 0;
          return (
            <g key={i}>
              <ellipse
                cx={cx}
                cy={cy}
                rx={orbit.r}
                ry={orbit.r * tilt}
                fill="none"
                stroke={i === 3 ? amber : peach}
                strokeWidth={1}
                opacity={i === 3 ? 0.7 : 0.28}
              />
              <circle
                cx={px}
                cy={py}
                r={orbit.size * (front ? 1.15 : 0.85)}
                fill={front ? peach : amber}
                opacity={front ? 1 : 0.55}
              />
              <circle
                cx={px}
                cy={py}
                r={orbit.size * 3}
                fill={amber}
                opacity={0.12}
              />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={vmin * 1.6} fill={peach} />
        <circle cx={cx} cy={cy} r={vmin * 3.2} fill={amber} opacity={0.25} />
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
