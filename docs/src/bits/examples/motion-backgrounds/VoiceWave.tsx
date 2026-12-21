import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Voice Wave",
  description:
    "A calm voice waveform of rounded bars breathes in the centre of the frame over a soft glow",
  tags: [
    "motion-background",
    "structure",
    "audio",
    "voice",
    "waveform",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-voice-wave",
    title: "Voice Wave",
    description:
      "A calm voice waveform of rounded bars breathes in the centre of the frame over a soft glow",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/VoiceWave.tsx",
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
      <filter id="voice-wave-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves={2}
          seed={frame % 24}
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#voice-wave-grain)" />
    </svg>
  );

  const bars = 72;
  const gap = (w * 0.62) / bars;
  const barW = gap * 0.42;
  const x0 = w * 0.19;

  return (
    <AbsoluteFill style={{ backgroundColor: ink, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: w * 0.2,
          width: w * 0.6,
          top: h * 0.3,
          height: h * 0.4,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${amber}33 0%, transparent 70%)`,
          filter: `blur(${vmin * 3}px)`,
        }}
      />
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="voice-wave-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={peach} />
            <stop offset="0.5" stopColor={amber} />
            <stop offset="1" stopColor={peach} />
          </linearGradient>
        </defs>
        {Array.from({ length: bars }, (_, i) => {
          const x = i / (bars - 1);
          const envelope = Math.pow(Math.sin(x * Math.PI), 1.6);
          const speech = Math.abs(
            Math.sin(x * 19 + phase * 3) * 0.5 +
              Math.sin(x * 7 - phase * 2) * 0.35 +
              Math.sin(x * 43 + phase * 5) * 0.15,
          );
          const amp = h * 0.46 * envelope * (0.12 + 0.88 * speech);
          return (
            <rect
              key={i}
              x={x0 + i * gap}
              y={h / 2 - amp / 2}
              width={barW}
              height={Math.max(barW, amp)}
              rx={barW / 2}
              fill="url(#voice-wave-fill)"
              opacity={0.35 + 0.65 * envelope}
            />
          );
        })}
      </svg>
      {grainLayer}
    </AbsoluteFill>
  );
};
