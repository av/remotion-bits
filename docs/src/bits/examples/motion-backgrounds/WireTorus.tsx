import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Wire Torus",
  description:
    "A large hairline torus turns slowly through the frame, fading with depth",
  tags: ["motion-background", "structure", "wireframe", "3d", "canvas", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-wire-torus",
    title: "Wire Torus",
    description:
      "A large hairline torus turns slowly through the frame, fading with depth",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/WireTorus.tsx",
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
  const raised = "#343331";
  const amber = "#ec8b49";
  const peach = "#fcc192";

  React.useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const w = rect.width;
    const h = rect.height;
    const unit = rect.vmin;
    const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
    const phase = t * Math.PI * 2;
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.56;
    const cy = h * 0.52;
    const scale = h * 0.42;
    const R = 1;
    const r = 0.42;
    const rotX = 1.05 + Math.sin(phase) * 0.12;
    const rotZ = phase / 2;
    const rotY = phase;
    const project = (u: number, v: number) => {
      let x = (R + r * Math.cos(v)) * Math.cos(u);
      let y = (R + r * Math.cos(v)) * Math.sin(u);
      let z = r * Math.sin(v);
      const x0 = x * Math.cos(rotY) - y * Math.sin(rotY);
      const y0 = x * Math.sin(rotY) + y * Math.cos(rotY);
      x = x0;
      y = y0;
      const y1 = y * Math.cos(rotX) - z * Math.sin(rotX);
      const z1 = y * Math.sin(rotX) + z * Math.cos(rotX);
      const x2 = x * Math.cos(rotZ * 0.3) - y1 * Math.sin(rotZ * 0.3);
      const y2 = x * Math.sin(rotZ * 0.3) + y1 * Math.cos(rotZ * 0.3);
      const persp = 4 / (4 - z1);
      return { x: cx + x2 * scale * persp, y: cy + y2 * scale * persp, z: z1 };
    };
    ctx.lineWidth = unit * 0.09;
    const drawRing = (fixed: number, isU: boolean, segments: number) => {
      let prev = null as null | { x: number; y: number; z: number };
      for (let s = 0; s <= segments; s++) {
        const a = (s / segments) * Math.PI * 2;
        const p = isU ? project(fixed, a) : project(a, fixed);
        if (prev) {
          const depth = ((p.z + prev.z) / 2 + 1.5) / 3;
          ctx.strokeStyle = depth > 0.6 ? peach : depth > 0.42 ? amber : raised;
          ctx.globalAlpha = 0.15 + depth * 0.75;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
        prev = p;
      }
    };
    for (let i = 0; i < 72; i++) drawRing((i / 72) * Math.PI * 2, true, 40);
    for (let i = 0; i < 18; i++) drawRing((i / 18) * Math.PI * 2, false, 120);
    ctx.globalAlpha = 1;
  }, [frame, rect]);

  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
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
          opacity: 0.1,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="wire-torus-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#wire-torus-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
