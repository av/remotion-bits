import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Embedding Map",
  description:
    "Clusters of points drift on a dark map while a query moves between them and links its neighbours",
  tags: [
    "motion-background",
    "structure",
    "points",
    "data",
    "map",
    "canvas",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-embedding-map",
    title: "Embedding Map",
    description:
      "Clusters of points drift on a dark map while a query moves between them and links its neighbours",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/EmbeddingMap.tsx",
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

  const clusters = React.useMemo(
    () =>
      Array.from({ length: 9 }, (_, c) => ({
        x: 0.14 + random(`emb-x-${c}`) * 0.72,
        y: 0.16 + random(`emb-y-${c}`) * 0.68,
        spread: 0.05 + random(`emb-s-${c}`) * 0.07,
      })),
    [],
  );
  const points = React.useMemo(
    () =>
      Array.from({ length: 1500 }, (_, i) => {
        const c = i % clusters.length;
        const angle = random(`emb-a-${i}`) * Math.PI * 2;
        const dist =
          Math.sqrt(-2 * Math.log(random(`emb-d-${i}`) + 1e-6)) *
          clusters[c].spread *
          0.6;
        return {
          c,
          x: clusters[c].x + Math.cos(angle) * dist * 0.75,
          y: clusters[c].y + Math.sin(angle) * dist,
          o: random(`emb-o-${i}`) * Math.PI * 2,
        };
      }),
    [clusters],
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
    const stops = [0, 4, 7];
    const seg = t * stops.length;
    const from = clusters[stops[Math.floor(seg) % stops.length]];
    const to = clusters[stops[(Math.floor(seg) + 1) % stops.length]];
    const k = seg % 1;
    const ease = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const qx = (from.x + (to.x - from.x) * ease) * w;
    const qy = (from.y + (to.y - from.y) * ease) * h;
    const placed = points.map((p) => ({
      ...p,
      px: p.x * w + Math.cos(phase + p.o) * unit * 0.5,
      py: p.y * h + Math.sin(phase + p.o) * unit * 0.5,
    }));
    const near = placed
      .map((p) => ({ p, d: Math.hypot(p.px - qx, p.py - qy) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 14);
    ctx.lineWidth = unit * 0.08;
    ctx.strokeStyle = amber;
    for (const n of near) {
      ctx.globalAlpha = 0.6 * (1 - n.d / (unit * 40));
      ctx.beginPath();
      ctx.moveTo(qx, qy);
      ctx.lineTo(n.p.px, n.p.py);
      ctx.stroke();
    }
    for (const p of placed) {
      const d = Math.hypot(p.px - qx, p.py - qy);
      const lit = Math.exp(-d / (unit * 16));
      ctx.globalAlpha = 0.45 + 0.55 * lit;
      ctx.fillStyle = lit > 0.3 ? peach : amber;
      const size = unit * (0.42 + lit * 0.3);
      ctx.fillRect(p.px - size / 2, p.py - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = peach;
    ctx.lineWidth = unit * 0.12;
    ctx.beginPath();
    ctx.arc(qx, qy, unit * 1.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.arc(qx, qy, unit * (3 + 3 * ((t * 9) % 1)), 0, Math.PI * 2);
    ctx.stroke();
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
        <filter id="embedding-map-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#embedding-map-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
