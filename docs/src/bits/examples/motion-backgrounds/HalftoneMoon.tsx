import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Halftone Moon",
  description:
    "A two-screen halftone print of a lit sphere on warm paper as the light travels around it",
  tags: [
    "motion-background",
    "texture",
    "halftone",
    "print",
    "light-ground",
    "canvas",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-halftone-moon",
    title: "Halftone Moon",
    description:
      "A two-screen halftone print of a lit sphere on warm paper as the light travels around it",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/HalftoneMoon.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => {
  const frame = useCurrentFrame();
  const rect = useViewportRect();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const loopFrames = 300;
  const ink = "#100f0f";
  const amber = "#ec8b49";

  React.useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const w = rect.width;
    const h = rect.height;
    const unit = rect.vmin;
    const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
    const phase = t * Math.PI * 2;
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.62;
    const cy = h * 0.5;
    const radius = h * 0.36;
    const lightX = Math.cos(phase);
    const lightY = 0.45;
    const lightZ = 0.55 + 0.35 * Math.sin(phase);
    const len = Math.hypot(lightX, lightY, lightZ);
    const shade = (px: number, py: number) => {
      const dx = (px - cx) / radius;
      const dy = (cy - py) / radius;
      const r2 = dx * dx + dy * dy;
      if (r2 > 1) {
        const shadow = Math.exp(
          -(
            ((px - cx + lightX * radius * 0.5) / (radius * 1.2)) ** 2 +
            ((py - cy - radius * 1.05) / (radius * 0.18)) ** 2
          ),
        );
        return 0.04 + shadow * 0.45;
      }
      const dz = Math.sqrt(1 - r2);
      const d = Math.max(0, (dx * lightX + dy * lightY + dz * lightZ) / len);
      return 1 - (0.08 + d * 0.92);
    };
    const screens = [
      {
        angle: Math.PI / 4,
        step: unit * 1.5,
        color: amber,
        offset: unit * 0.35,
        gain: 1,
      },
      {
        angle: Math.PI / 12,
        step: unit * 1.5,
        color: ink,
        offset: 0,
        gain: 0.85,
      },
    ];
    for (const screen of screens) {
      const cos = Math.cos(screen.angle);
      const sin = Math.sin(screen.angle);
      const span = Math.hypot(w, h);
      ctx.fillStyle = screen.color;
      ctx.globalAlpha = screen.color === ink ? 0.88 : 0.95;
      for (let u = -span; u < span; u += screen.step) {
        for (let v = -span; v < span; v += screen.step) {
          const px = w / 2 + u * cos - v * sin + screen.offset;
          const py = h / 2 + u * sin + v * cos;
          if (
            px < -screen.step ||
            py < -screen.step ||
            px > w + screen.step ||
            py > h + screen.step
          )
            continue;
          const darkness =
            shade(px, py) * screen.gain - (screen.color === ink ? 0.35 : 0);
          if (darkness <= 0.02) continue;
          ctx.beginPath();
          ctx.arc(
            px,
            py,
            Math.sqrt(darkness) * screen.step * 0.62,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
    }
    ctx.globalAlpha = 1;
  }, [frame, rect]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef6f0" }}>
      <canvas
        ref={canvasRef}
        width={rect.width}
        height={rect.height}
        style={{ width: "100%", height: "100%" }}
      />
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.14,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="halftone-moon-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#halftone-moon-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
