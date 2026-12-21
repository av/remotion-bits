import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Latent Cloud",
  description:
    "A rotating point cloud that breathes between a sphere and a torus, lit by depth",
  tags: [
    "motion-background",
    "matter",
    "points",
    "3d",
    "data",
    "canvas",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-latent-cloud",
    title: "Latent Cloud",
    description:
      "A rotating point cloud that breathes between a sphere and a torus, lit by depth",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/LatentCloud.tsx",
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

  const points = React.useMemo(
    () =>
      Array.from({ length: 4200 }, (_, i) => ({
        u: random(`latent-u-${i}`) * Math.PI * 2,
        v: random(`latent-v-${i}`) * Math.PI * 2,
        j: random(`latent-j-${i}`),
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
    const cy = h * 0.5;
    const scale = h * 0.3;
    const morph = 0.5 - 0.5 * Math.cos(phase);
    const rotY = phase;
    const rotX = 0.5 + Math.sin(phase) * 0.2;
    const projected = points.map((p) => {
      const sx = Math.cos(p.u) * Math.sin(p.v * 0.5) * 1.1;
      const sy = Math.cos(p.v * 0.5) * 1.1;
      const sz = Math.sin(p.u) * Math.sin(p.v * 0.5) * 1.1;
      const tr = 1 + 0.42 * Math.cos(p.v);
      const tx = Math.cos(p.u) * tr;
      const ty = 0.42 * Math.sin(p.v);
      const tz = Math.sin(p.u) * tr;
      const jitter = 1 + (p.j - 0.5) * 0.06;
      let x = (sx + (tx - sx) * morph) * jitter;
      let y = (sy + (ty - sy) * morph) * jitter;
      let z = (sz + (tz - sz) * morph) * jitter;
      const x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
      const z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);
      const y1 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
      x = x1;
      y = y1;
      z = z2;
      const persp = 3.2 / (3.2 - z);
      return { x: cx + x * scale * persp, y: cy - y * scale * persp, z };
    });
    projected.sort((a, b) => a.z - b.z);
    for (const p of projected) {
      const depth = (p.z + 1.5) / 3;
      ctx.fillStyle = depth > 0.62 ? peach : depth > 0.4 ? amber : raised;
      ctx.globalAlpha = 0.2 + depth * 0.8;
      const size = unit * (0.12 + depth * 0.3);
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fill();
    }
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
        <filter id="latent-cloud-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#latent-cloud-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
