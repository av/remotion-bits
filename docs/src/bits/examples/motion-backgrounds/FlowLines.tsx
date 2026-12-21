import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Flow Lines",
  description:
    "Hundreds of hairline streamlines follow a smooth field while light pulses travel along them",
  tags: ["motion-background", "structure", "lines", "flow", "canvas", "loop"],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-flow-lines",
    title: "Flow Lines",
    description:
      "Hundreds of hairline streamlines follow a smooth field while light pulses travel along them",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/FlowLines.tsx",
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

  const lines = React.useMemo(() => {
    const field = (x: number, y: number) =>
      Math.sin(x * 2.1 + Math.sin(y * 1.7) * 1.4) * 1.3 +
      Math.cos(y * 2.6 - x * 0.8) * 0.9;
    return Array.from({ length: 700 }, (_, i) => {
      let x = random(`flow-x-${i}`) * 2.2 - 0.3;
      let y = random(`flow-y-${i}`) * 1.2 - 0.1;
      const path: [number, number][] = [];
      for (let s = 0; s < 70; s++) {
        path.push([x, y]);
        const a = field(x * 1.6, y * 1.6);
        x += Math.cos(a) * 0.006;
        y += Math.sin(a) * 0.006;
      }
      return {
        path,
        offset: random(`flow-o-${i}`),
        bright: random(`flow-b-${i}`) > 0.85,
      };
    });
  }, []);

  React.useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const w = rect.width;
    const h = rect.height;
    const unit = rect.vmin;
    const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
    ctx.clearRect(0, 0, w, h);
    const sx = w / 1.6;
    const sy = h;
    ctx.lineCap = "round";
    for (const line of lines) {
      ctx.beginPath();
      line.path.forEach(([x, y], i) =>
        i === 0 ? ctx.moveTo(x * sx, y * sy) : ctx.lineTo(x * sx, y * sy),
      );
      ctx.strokeStyle = raised;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = unit * 0.07;
      ctx.stroke();
      const head = ((t * 2 + line.offset) % 1) * line.path.length;
      const tail = Math.max(0, head - 16);
      ctx.beginPath();
      for (
        let i = Math.floor(tail);
        i < Math.min(line.path.length, head);
        i++
      ) {
        const [x, y] = line.path[i];
        if (i === Math.floor(tail)) ctx.moveTo(x * sx, y * sy);
        else ctx.lineTo(x * sx, y * sy);
      }
      ctx.strokeStyle = line.bright ? peach : amber;
      ctx.globalAlpha = line.bright ? 0.95 : 0.55;
      ctx.lineWidth = unit * (line.bright ? 0.16 : 0.1);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const fade = ctx.createRadialGradient(
      w / 2,
      h / 2,
      h * 0.2,
      w / 2,
      h / 2,
      w * 0.7,
    );
    fade.addColorStop(0, "rgba(16,15,15,0)");
    fade.addColorStop(1, "rgba(16,15,15,0.85)");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, w, h);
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
        <filter id="flow-lines-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#flow-lines-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
