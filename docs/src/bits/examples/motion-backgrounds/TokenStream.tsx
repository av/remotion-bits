import React from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useViewportRect } from "remotion-bits";

export const metadata = {
  name: "Token Stream",
  description:
    "Rows of monospace tokens stream past at different speeds, with a few lit in amber",
  tags: [
    "motion-background",
    "texture",
    "type",
    "tokens",
    "text",
    "canvas",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-token-stream",
    title: "Token Stream",
    description:
      "Rows of monospace tokens stream past at different speeds, with a few lit in amber",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["use-viewport-rect"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/TokenStream.tsx",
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

  const vocabulary = [
    "frame",
    "the",
    "light",
    "0.42",
    "render",
    "·",
    "token",
    "spring",
    "layer",
    "{",
    "}",
    "=>",
    "motion",
    "vmin",
    "ease",
    "300",
    "loop",
    "fade",
    "grain",
    "glow",
    "a",
    "with",
    "plate",
    "scene",
    "step",
    "x",
    "y",
    "opacity",
  ];
  const rows = React.useMemo(
    () =>
      Array.from({ length: 22 }, (_, r) => ({
        words: Array.from(
          { length: 40 },
          (_, i) =>
            vocabulary[Math.floor(random(`tok-${r}-${i}`) * vocabulary.length)],
        ),
        lit: Array.from(
          { length: 40 },
          (_, i) => random(`tok-lit-${r}-${i}`) > 0.93,
        ),
        speed: 1 + Math.floor(random(`tok-speed-${r}`) * 3),
        dir: r % 2 === 0 ? 1 : -1,
      })),
    [],
  );

  React.useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const w = rect.width;
    const h = rect.height;
    const t = (((frame % loopFrames) + loopFrames) % loopFrames) / loopFrames;
    ctx.clearRect(0, 0, w, h);
    const rowH = h / rows.length;
    const size = rowH * 0.46;
    ctx.font = `${size}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "middle";
    rows.forEach((row, r) => {
      const widths = row.words.map(
        (word) => ctx.measureText(word).width + size * 1.4,
      );
      const total = widths.reduce((a, b) => a + b, 0);
      const shift = (t * row.speed * total * row.dir) % total;
      const y = (r + 0.5) * rowH;
      const vertical = Math.sin(((r + 0.5) / rows.length) * Math.PI);
      for (let copy = -1; copy <= 1; copy++) {
        let x = copy * total - shift;
        row.words.forEach((word, i) => {
          if (x > -widths[i] && x < w) {
            const edge = Math.sin(Math.min(1, Math.max(0, x / w)) * Math.PI);
            ctx.fillStyle = peach;
            ctx.globalAlpha =
              (row.lit[i] ? 1 : 0.34) *
              Math.sqrt(edge) *
              (0.45 + 0.55 * vertical);
            ctx.fillText(word, x, y);
            if (row.lit[i]) {
              ctx.globalAlpha *= 0.18;
              ctx.fillStyle = amber;
              ctx.fillRect(
                x - size * 0.3,
                y - rowH * 0.36,
                widths[i] - size * 0.8,
                rowH * 0.72,
              );
            }
          }
          x += widths[i];
        });
      }
    });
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
        <filter id="token-stream-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#token-stream-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
