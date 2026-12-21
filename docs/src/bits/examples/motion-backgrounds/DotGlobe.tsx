import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Dot Globe",
  description:
    "A rotating globe of dots with arcs that draw between points on its surface",
  tags: [
    "motion-background",
    "matter",
    "globe",
    "network",
    "dots",
    "canvas",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-dot-globe",
    title: "Dot Globe",
    description:
      "A rotating globe of dots with arcs that draw between points on its surface",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/DotGlobe.tsx",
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
  const peach = "#fcc192";

  const points = React.useMemo(() => {
    const count = 9000;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const land =
        Math.sin(x * 3.1 + 1.2) * Math.cos(y * 2.6 - 0.4) +
        Math.sin(z * 4.3 + y * 2.2) * 0.6 +
        Math.sin(x * 9 + z * 7) * 0.15;
      return { x, y, z, land: land > 0.0 };
    });
  }, []);
  const arcs = React.useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        a: Math.floor(random(`globe-a-${i}`) * 9000),
        b: Math.floor(random(`globe-b-${i}`) * 9000),
        start: random(`globe-s-${i}`),
      })),
    [],
  );

  React.useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const w = rect.width;
    const h = rect.height;
    const unit = rect.vmin;
    const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
    const phase = t * Math.PI * 2;
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.56;
    const radius = h * 0.42;
    const rot = phase;
    const tilt = -0.38;
    const project = (p: { x: number; y: number; z: number }) => {
      const x1 = p.x * Math.cos(rot) + p.z * Math.sin(rot);
      const z1 = -p.x * Math.sin(rot) + p.z * Math.cos(rot);
      const y2 = p.y * Math.cos(tilt) - z1 * Math.sin(tilt);
      const z2 = p.y * Math.sin(tilt) + z1 * Math.cos(tilt);
      return { x: cx + x1 * radius, y: cy - y2 * radius, z: z2 };
    };
    const halo = ctx.createRadialGradient(
      cx,
      cy,
      radius * 0.9,
      cx,
      cy,
      radius * 1.5,
    );
    halo.addColorStop(0, "rgba(236,139,73,0.08)");
    halo.addColorStop(1, "rgba(236,139,73,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);
    for (const p of points) {
      const s = project(p);
      if (s.z < -0.05) continue;
      const depth = Math.max(0, s.z);
      ctx.fillStyle = p.land ? peach : amber;
      ctx.globalAlpha = p.land ? 0.6 + 0.4 * depth : 0.22 + 0.25 * depth;
      const size = unit * (p.land ? 0.44 : 0.26) * (0.6 + 0.4 * depth);
      ctx.fillRect(s.x - size / 2, s.y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.lineWidth = unit * 0.14;
    for (const arc of arcs) {
      const a = points[arc.a];
      const b = points[arc.b];
      const local = (t + arc.start) % 1;
      const grow = Math.min(1, local / 0.45);
      const fade = local > 0.75 ? 1 - (local - 0.75) / 0.25 : 1;
      const steps = 48;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps * grow; i++) {
        const k = i / steps;
        const omega = Math.acos(
          Math.max(-0.999, Math.min(0.999, a.x * b.x + a.y * b.y + a.z * b.z)),
        );
        const wa = Math.sin((1 - k) * omega) / Math.sin(omega);
        const wb = Math.sin(k * omega) / Math.sin(omega);
        const lift = 1 + Math.sin(k * Math.PI) * 0.16;
        const x = (a.x * wa + b.x * wb) * lift;
        const y = (a.y * wa + b.y * wb) * lift;
        const z = (a.z * wa + b.z * wb) * lift;
        const s = project({ x, y, z });
        if (s.z < -0.1) {
          started = false;
          continue;
        }
        if (started) ctx.lineTo(s.x, s.y);
        else ctx.moveTo(s.x, s.y);
        started = true;
      }
      ctx.strokeStyle = amber;
      ctx.globalAlpha = 0.9 * fade;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(252,193,146,0.35)";
    ctx.lineWidth = unit * 0.1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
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
        <filter id="dot-globe-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dot-globe-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
