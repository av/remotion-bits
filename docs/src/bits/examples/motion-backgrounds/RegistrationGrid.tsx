import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Registration Grid",
  description:
    "A hairline grid with registration crosses, lit by a soft scanning band",
  tags: ["motion-background", "structure", "grid", "blueprint", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-registration-grid",
    title: "Registration Grid",
    description:
      "A hairline grid with registration crosses, lit by a soft scanning band",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/RegistrationGrid.tsx",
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
      <filter id="registration-grid-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#registration-grid-grain)" />
    </svg>
  );

  const step = vmin * 6;
  const cols = Math.ceil(w / step) + 1;
  const rows = Math.ceil(h / step) + 1;
  const ox = (w - Math.floor(w / step) * step) / 2;
  const oy = (h - Math.floor(h / step) * step) / 2;
  const bandX = w * (0.5 - 0.42 * Math.cos(phase));
  const gridLines = (stroke: string, opacity: number) => (
    <>
      {Array.from({ length: cols }, (_, i) => (
        <line
          key={`v${i}`}
          x1={ox + i * step}
          x2={ox + i * step}
          y1={0}
          y2={h}
          stroke={stroke}
          strokeWidth={1}
          opacity={opacity}
        />
      ))}
      {Array.from({ length: rows }, (_, i) => (
        <line
          key={`h${i}`}
          y1={oy + i * step}
          y2={oy + i * step}
          x1={0}
          x2={w}
          stroke={stroke}
          strokeWidth={1}
          opacity={opacity}
        />
      ))}
    </>
  );
  const crosses: React.ReactNode[] = [];
  for (let i = 0; i < cols; i += 3) {
    for (let j = 0; j < rows; j += 3) {
      const x = ox + i * step;
      const y = oy + j * step;
      const lit = Math.exp(-Math.pow((x - bandX) / (w * 0.12), 2));
      const s = vmin * (0.8 + 0.4 * lit);
      crosses.push(
        <g
          key={`${i}-${j}`}
          stroke={lit > 0.2 ? peach : amber}
          strokeWidth={1.5}
          opacity={0.35 + 0.65 * lit}
        >
          <line x1={x - s} x2={x + s} y1={y} y2={y} />
          <line x1={x} x2={x} y1={y - s} y2={y + s} />
        </g>,
      );
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient
            id="registration-grid-band"
            x1={bandX - w * 0.2}
            x2={bandX + w * 0.2}
            y1={0}
            y2={0}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" stopOpacity={0} />
            <stop offset="0.5" stopColor="white" stopOpacity={1} />
            <stop offset="1" stopColor="white" stopOpacity={0} />
          </linearGradient>
          <mask id="registration-grid-mask">
            <rect width={w} height={h} fill="url(#registration-grid-band)" />
          </mask>
        </defs>
        {gridLines(peach, 0.16)}
        <g mask="url(#registration-grid-mask)">{gridLines(amber, 0.75)}</g>
        {crosses}
      </svg>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: bandX - w * 0.2,
          width: w * 0.4,
          background: `linear-gradient(90deg, transparent, ${amber}14, transparent)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, transparent 35%, ${ink} 95%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
