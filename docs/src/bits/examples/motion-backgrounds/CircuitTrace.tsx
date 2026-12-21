import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Circuit Trace",
  description:
    "Routed circuit traces with 45 degree turns carry pulses of light between pads",
  tags: ["motion-background", "structure", "circuit", "lines", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-circuit-trace",
    title: "Circuit Trace",
    description:
      "Routed circuit traces with 45 degree turns carry pulses of light between pads",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/CircuitTrace.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => {
  const frame = useCurrentFrame();
  const rect = useViewportRect();
  const loopFrames = 300;
  const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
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
      <filter id="circuit-trace-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#circuit-trace-grain)" />
    </svg>
  );

  const grid = vmin * 2.4;
  const traces = Array.from({ length: 34 }, (_, i) => {
    let x = random(`ct-x-${i}`) < 0.5 ? -grid : w + grid;
    const dir = x < 0 ? 1 : -1;
    let y = Math.round((0.08 + random(`ct-y-${i}`) * 0.84) * (h / grid)) * grid;
    const pts: [number, number][] = [[x, y]];
    let len = 0;
    for (let s = 0; s < 5; s++) {
      const run = grid * (3 + Math.floor(random(`ct-r-${i}-${s}`) * 12));
      x += run * dir;
      pts.push([x, y]);
      len += run;
      if (s < 4) {
        const diag =
          grid *
          (1 + Math.floor(random(`ct-d-${i}-${s}`) * 3)) *
          (random(`ct-s-${i}-${s}`) < 0.5 ? -1 : 1);
        x += Math.abs(diag) * dir;
        y += diag;
        pts.push([x, y]);
        len += Math.abs(diag) * Math.SQRT2;
      }
    }
    return {
      d: pts
        .map(([px, py], k) => `${k === 0 ? "M" : "L"}${px},${py}`)
        .join(" "),
      len,
      end: pts[pts.length - 1],
      offset: random(`ct-o-${i}`),
      hot: random(`ct-h-${i}`) > 0.35,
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
        {traces.map((trace, i) => (
          <g key={i}>
            <path
              d={trace.d}
              fill="none"
              stroke={amber}
              strokeWidth={vmin * 0.16}
              strokeLinejoin="round"
              opacity={0.38}
            />
            {trace.hot && (
              <path
                d={trace.d}
                fill="none"
                stroke={i % 3 === 0 ? peach : amber}
                strokeWidth={vmin * 0.28}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={`${vmin * 14} ${trace.len * 2}`}
                strokeDashoffset={
                  -((t + trace.offset) % 1) * (trace.len * 2 + vmin * 14) +
                  vmin * 14
                }
              />
            )}
            <circle
              cx={trace.end[0]}
              cy={trace.end[1]}
              r={vmin * 0.5}
              fill={ink}
              stroke={trace.hot ? peach : amber}
              strokeWidth={vmin * 0.15}
            />
          </g>
        ))}
      </svg>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, transparent 30%, ${ink} 95%)`,
        }}
      />
      {grainLayer}
    </AbsoluteFill>
  );
};
