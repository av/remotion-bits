import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const INK = "#100f0f";
const BONE = "#f2f0e5";
const PRIMARY = "#ec8b49";
const SOFT = "#fcc192";
const MIST = "#8a8680";

export type MotionBackgroundSpec = {
  id: MotionBackgroundName;
  title: string;
  description: string;
  light: boolean;
};

export const MOTION_BACKGROUNDS = [
  { id: "ink-drift", title: "Ink Drift", description: "Two bone blooms drift on ink.", light: false },
  { id: "bone-wash", title: "Bone Wash", description: "A warm field with one ink shadow crossing it.", light: true },
  { id: "single-spot", title: "Single Spot", description: "One amber spot travels the width of the frame.", light: false },
  { id: "grain-field", title: "Grain Field", description: "Sparse bone grain on a still ink plate.", light: false },
  { id: "light-leak", title: "Light Leak", description: "A warm leak rotates out of the corner.", light: false },
  { id: "horizon-glow", title: "Horizon Glow", description: "A low amber band breathes on a dark sky.", light: false },
  { id: "dual-bloom", title: "Dual Bloom", description: "Two amber blooms trade places.", light: false },
  { id: "conic-breathe", title: "Conic Breathe", description: "A slow conic of ink and amber turns.", light: false },
  { id: "corner-heat", title: "Corner Heat", description: "Amber pools in one corner and swells.", light: false },
  { id: "band-slide", title: "Band Slide", description: "A wide bone band slides across ink.", light: false },
  { id: "stacked-haze", title: "Stacked Haze", description: "Three bone hazes drift at different heights.", light: false },
  { id: "eclipse", title: "Eclipse", description: "An ink disc eats an amber glow, then releases it.", light: false },
  { id: "floor-grid", title: "Floor Grid", description: "A perspective floor scrolls toward a vanishing point.", light: false },
  { id: "dot-lattice", title: "Dot Lattice", description: "A lattice of dots carries a brightness wave.", light: false },
  { id: "contour-lines", title: "Contour Lines", description: "Topographic rings drift off center.", light: false },
  { id: "iso-plaid", title: "Iso Plaid", description: "Two diagonal rulings slide across each other.", light: false },
  { id: "rule-lines", title: "Rule Lines", description: "A few hairlines, one of them traveling.", light: false },
  { id: "horizon-grid", title: "Horizon Grid", description: "Sky, horizon, and a receding floor.", light: false },
  { id: "orbit-pair", title: "Orbit Pair", description: "Two rings turn in opposite directions.", light: false },
  { id: "orbit-stack", title: "Orbit Stack", description: "Five rings, one amber arc among them.", light: false },
  { id: "constellation", title: "Constellation", description: "A fixed field of points with faint links.", light: false },
  { id: "pulse-ring", title: "Pulse Ring", description: "A ring expands, fades, and starts again.", light: false },
  { id: "node-drift", title: "Node Drift", description: "A handful of large nodes ease around the frame.", light: false },
  { id: "slow-beam", title: "Slow Beam", description: "One thin beam rotates through the plate.", light: false },
  { id: "ordered-dither", title: "Ordered Dither", description: "A gradient held in a Bayer dot screen.", light: false },
  { id: "halftone-sweep", title: "Halftone Sweep", description: "Halftone dots swell under a moving light.", light: false },
  { id: "paper-fiber", title: "Paper Fiber", description: "Short fibers on a bone sheet.", light: true },
  { id: "ink-stipple", title: "Ink Stipple", description: "Ink dots thicken toward a drifting center.", light: true },
  { id: "riso-offset", title: "Riso Offset", description: "Two misregistered discs, amber and ink.", light: true },
  { id: "poster-blocks", title: "Poster Blocks", description: "Large cells flicker between ink and bone.", light: false },
  { id: "bokeh-depth", title: "Bokeh Depth", description: "Soft discs at three sizes drift on separate planes.", light: false },
  { id: "rising-dust", title: "Rising Dust", description: "Sparse specks rise and wrap.", light: false },
  { id: "fog-bank", title: "Fog Bank", description: "Wide fog bands slide sideways.", light: false },
  { id: "light-curtain", title: "Light Curtain", description: "Vertical curtains of bone light.", light: false },
  { id: "caustic-lines", title: "Caustic Lines", description: "Interference curves crawl across the plate.", light: false },
  { id: "depth-dots", title: "Depth Dots", description: "Dots swell and shrink as if on a wheel.", light: false },
  { id: "wave-lines", title: "Wave Lines", description: "Horizontal rules bend in a slow wave.", light: false },
  { id: "shear-stripes", title: "Shear Stripes", description: "Wide stripes shear across the frame.", light: false },
  { id: "truchet-tiles", title: "Truchet Tiles", description: "Quarter-circle tiles, a few of them turning.", light: false },
  { id: "diamond-field", title: "Diamond Field", description: "Diamonds breathe in a staggered grid.", light: false },
  { id: "chevron-drift", title: "Chevron Drift", description: "Chevrons march in one direction.", light: false },
  { id: "ripple-point", title: "Ripple Point", description: "Rings leave a point that walks the plate.", light: false },
  { id: "shutter-wedge", title: "Shutter Wedge", description: "A soft wedge of light scans the circle.", light: false },
  { id: "vignette-breathe", title: "Vignette Breathe", description: "The dark edge tightens and loosens.", light: false },
  { id: "prism-edge", title: "Prism Edge", description: "Two offset rings, amber and bone.", light: false },
  { id: "reflection-band", title: "Reflection Band", description: "A glossy band slides down the plate.", light: false },
  { id: "lamp-swing", title: "Lamp Swing", description: "A lamp swings on a short arc.", light: false },
  { id: "dawn-plate", title: "Dawn Plate", description: "The plate lifts from ink toward bone and back.", light: true },
  { id: "twin-blobs", title: "Twin Blobs", description: "Two metaballs circle and merge.", light: false },
  { id: "split-blob", title: "Split Blob", description: "One blob divides and comes back together.", light: false },
  { id: "gap-ring", title: "Gap Ring", description: "A ring with a gap turns.", light: false },
  { id: "quiet-cross", title: "Quiet Cross", description: "A large cross drifts a little off center.", light: false },
  { id: "arc-sweep", title: "Arc Sweep", description: "An amber arc draws itself around the frame.", light: false },
  { id: "inset-frame", title: "Inset Frame", description: "An inset rectangle eases in and out.", light: false }
] as const satisfies readonly MotionBackgroundSpec[];

export type MotionBackgroundName = "ink-drift"
  | "bone-wash"
  | "single-spot"
  | "grain-field"
  | "light-leak"
  | "horizon-glow"
  | "dual-bloom"
  | "conic-breathe"
  | "corner-heat"
  | "band-slide"
  | "stacked-haze"
  | "eclipse"
  | "floor-grid"
  | "dot-lattice"
  | "contour-lines"
  | "iso-plaid"
  | "rule-lines"
  | "horizon-grid"
  | "orbit-pair"
  | "orbit-stack"
  | "constellation"
  | "pulse-ring"
  | "node-drift"
  | "slow-beam"
  | "ordered-dither"
  | "halftone-sweep"
  | "paper-fiber"
  | "ink-stipple"
  | "riso-offset"
  | "poster-blocks"
  | "bokeh-depth"
  | "rising-dust"
  | "fog-bank"
  | "light-curtain"
  | "caustic-lines"
  | "depth-dots"
  | "wave-lines"
  | "shear-stripes"
  | "truchet-tiles"
  | "diamond-field"
  | "chevron-drift"
  | "ripple-point"
  | "shutter-wedge"
  | "vignette-breathe"
  | "prism-edge"
  | "reflection-band"
  | "lamp-swing"
  | "dawn-plate"
  | "twin-blobs"
  | "split-blob"
  | "gap-ring"
  | "quiet-cross"
  | "arc-sweep"
  | "inset-frame";

function phase(timeSeconds: number): number {
  const turns = timeSeconds / 8;
  return turns - Math.floor(turns);
}

function wave(timeSeconds: number, speed = 1): number {
  return Math.sin(phase(timeSeconds) * Math.PI * 2 * speed);
}

function hash(n: number): number {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function plate(ctx: CanvasRenderingContext2D, width: number, height: number, color: string) {
  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, width, height);
}

function bloom(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  inner: string,
  outer: string,
  alpha: number,
) {
  const safe = Math.max(radius, 1);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, safe);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(1, outer);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, safe, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

export function paintMotionBackground(
  ctx: CanvasRenderingContext2D,
  name: MotionBackgroundName,
  timeSeconds: number,
  width: number,
  height: number,
) {
  const u = phase(timeSeconds);
  const s = wave(timeSeconds);
  const c = Math.cos(u * Math.PI * 2);
  const cx = width / 2;
  const cy = height / 2;
  const vmin = Math.min(width, height);

  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = "butt";
  ctx.lineJoin = "miter";
  ctx.setLineDash([]);

  switch (name) {
    case "ink-drift": {
      plate(ctx, width, height, INK);
      bloom(ctx, cx + s * width * 0.18, cy + c * height * 0.08, vmin * 0.55, BONE, INK, 0.22);
      bloom(ctx, cx - c * width * 0.2, cy - s * height * 0.1, vmin * 0.4, BONE, INK, 0.14);
      break;
    }
    case "bone-wash": {
      plate(ctx, width, height, BONE);
      bloom(ctx, cx + s * width * 0.22, cy * 0.9, vmin * 0.7, INK, BONE, 0.18);
      break;
    }
    case "single-spot": {
      plate(ctx, width, height, INK);
      bloom(ctx, width * (0.12 + u), cy, vmin * 0.42, PRIMARY, INK, 0.85);
      break;
    }
    case "grain-field": {
      plate(ctx, width, height, INK);
      const step = Math.max(10, vmin / 70);
      const dot = Math.max(2, vmin * 0.004);
      ctx.fillStyle = BONE;
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const n = hash(x * 0.17 + y * 1.3 + Math.floor(u * 16) * 19);
          if (n > 0.72) {
            ctx.globalAlpha = (n - 0.72) * 1.6;
            ctx.fillRect(x, y, dot, dot);
          }
        }
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "light-leak": {
      plate(ctx, width, height, INK);
      const angle = u * Math.PI * 2;
      bloom(
        ctx,
        cx + Math.cos(angle) * width * 0.42,
        cy + Math.sin(angle) * height * 0.42,
        vmin * 0.65,
        SOFT,
        INK,
        0.55,
      );
      break;
    }
    case "horizon-glow": {
      const shift = s * height * 0.04;
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, INK);
      gradient.addColorStop(Math.min(0.92, 0.72 + shift / height), INK);
      gradient.addColorStop(Math.min(0.98, 0.82 + shift / height), PRIMARY);
      gradient.addColorStop(1, INK);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      break;
    }
    case "dual-bloom": {
      plate(ctx, width, height, INK);
      bloom(ctx, cx + s * width * 0.22, cy, vmin * 0.38, PRIMARY, INK, 0.7);
      bloom(ctx, cx - s * width * 0.22, cy + c * height * 0.06, vmin * 0.3, SOFT, INK, 0.45);
      break;
    }
    case "conic-breathe": {
      plate(ctx, width, height, INK);
      const gradient = ctx.createConicGradient(u * Math.PI * 2, cx, cy);
      gradient.addColorStop(0, INK);
      gradient.addColorStop(0.35, PRIMARY);
      gradient.addColorStop(0.55, INK);
      gradient.addColorStop(1, INK);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      break;
    }
    case "corner-heat": {
      plate(ctx, width, height, INK);
      bloom(ctx, width * 0.08, height * 0.92, vmin * (0.45 + s * 0.12), PRIMARY, INK, 0.8);
      break;
    }
    case "band-slide": {
      plate(ctx, width, height, INK);
      const y = height * u;
      const gradient = ctx.createLinearGradient(0, y - height * 0.18, 0, y + height * 0.18);
      gradient.addColorStop(0, INK);
      gradient.addColorStop(0.5, BONE);
      gradient.addColorStop(1, INK);
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      break;
    }
    case "stacked-haze": {
      plate(ctx, width, height, INK);
      for (let index = 0; index < 3; index += 1) {
        const local = phase(timeSeconds + index * 2.2);
        bloom(ctx, width * local, height * (0.25 + index * 0.25), vmin * 0.45, BONE, INK, 0.16);
      }
      break;
    }
    case "eclipse": {
      plate(ctx, width, height, INK);
      bloom(ctx, cx, cy, vmin * 0.34, PRIMARY, INK, 0.9);
      ctx.globalAlpha = 1;
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(cx + s * vmin * 0.16, cy, vmin * 0.28, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "floor-grid": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = MIST;
      ctx.lineWidth = Math.max(1, vmin * 0.002);
      ctx.globalAlpha = 0.55;
      const vanishY = height * 0.42;
      const rows = 14;
      for (let row = 0; row < rows; row += 1) {
        const depth = (row + u) / rows;
        const y = vanishY + depth * depth * (height - vanishY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      const cols = 16;
      for (let col = 0; col <= cols; col += 1) {
        const x = ((col / cols) - 0.5) * width * 1.4 + cx;
        ctx.beginPath();
        ctx.moveTo(cx, vanishY);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "dot-lattice": {
      plate(ctx, width, height, INK);
      const gap = vmin * 0.055;
      ctx.fillStyle = BONE;
      for (let y = gap; y < height; y += gap) {
        for (let x = gap; x < width; x += gap) {
          const bright = 0.15 + 0.85 * (0.5 + 0.5 * Math.sin((x + y) / gap + u * Math.PI * 2));
          ctx.globalAlpha = bright * 0.8;
          ctx.beginPath();
          ctx.arc(x, y, vmin * 0.006, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "contour-lines": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1, vmin * 0.003);
      ctx.globalAlpha = 0.45;
      for (let ring = 1; ring <= 10; ring += 1) {
        ctx.beginPath();
        ctx.ellipse(
          cx + s * width * 0.06,
          cy + c * height * 0.04,
          vmin * 0.08 * ring,
          vmin * 0.045 * ring,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "iso-plaid": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = MIST;
      ctx.lineWidth = Math.max(1, vmin * 0.002);
      ctx.globalAlpha = 0.5;
      const gap = vmin * 0.08;
      const shift = u * gap;
      for (let x = -height; x < width + height; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x + shift, 0);
        ctx.lineTo(x + shift + height, height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - shift, 0);
        ctx.lineTo(x - shift - height, height);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "rule-lines": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = BONE;
      const lines = [0.2, 0.4, 0.62, 0.8];
      lines.forEach((ratio, index) => {
        ctx.globalAlpha = index === 2 ? 0.9 : 0.28;
        ctx.lineWidth = index === 2 ? vmin * 0.006 : vmin * 0.002;
        const y = height * ratio + (index === 2 ? s * height * 0.04 : 0);
        ctx.beginPath();
        ctx.moveTo(width * 0.08, y);
        ctx.lineTo(width * 0.92, y);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      break;
    }
    case "horizon-grid": {
      const sky = ctx.createLinearGradient(0, 0, 0, height * 0.5);
      sky.addColorStop(0, INK);
      sky.addColorStop(1, "#1c1b1a");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height * 0.5);
      ctx.fillStyle = INK;
      ctx.fillRect(0, height * 0.5, width, height * 0.5);
      ctx.strokeStyle = PRIMARY;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = Math.max(1, vmin * 0.002);
      const rows = 12;
      for (let row = 0; row < rows; row += 1) {
        const depth = (row + u) / rows;
        const y = height * 0.5 + depth * depth * height * 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let col = 0; col <= 12; col += 1) {
        const x = ((col / 12) - 0.5) * width * 1.6 + cx;
        ctx.beginPath();
        ctx.moveTo(cx, height * 0.5);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "orbit-pair": {
      plate(ctx, width, height, INK);
      ctx.lineWidth = Math.max(1.5, vmin * 0.004);
      ctx.strokeStyle = BONE;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.arc(cx, cy, vmin * 0.28, u * Math.PI * 2, u * Math.PI * 2 + Math.PI * 1.3);
      ctx.stroke();
      ctx.strokeStyle = PRIMARY;
      ctx.beginPath();
      ctx.arc(cx, cy, vmin * 0.18, -u * Math.PI * 2, -u * Math.PI * 2 + Math.PI);
      ctx.stroke();
      ctx.globalAlpha = 1;
      break;
    }
    case "orbit-stack": {
      plate(ctx, width, height, INK);
      ctx.lineWidth = Math.max(1, vmin * 0.003);
      for (let index = 0; index < 5; index += 1) {
        ctx.strokeStyle = index === 2 ? PRIMARY : MIST;
        ctx.globalAlpha = index === 2 ? 0.9 : 0.4;
        ctx.beginPath();
        ctx.arc(cx, cy, vmin * (0.1 + index * 0.06), u * Math.PI * 2, u * Math.PI * 2 + Math.PI * 1.6);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "constellation": {
      plate(ctx, width, height, INK);
      const points = Array.from({ length: 28 }, (_, index) => ({
        x: hash(index + 3) * width,
        y: hash(index + 40) * height,
      }));
      ctx.strokeStyle = MIST;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1;
      points.forEach((point, index) => {
        points.slice(index + 1).forEach((other) => {
          const dx = point.x - other.x;
          const dy = point.y - other.y;
          if (dx * dx + dy * dy < vmin * vmin * 0.04) {
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
      });
      ctx.fillStyle = BONE;
      ctx.globalAlpha = 0.8;
      points.forEach((point, index) => {
        const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2 + index));
        ctx.globalAlpha = twinkle;
        ctx.beginPath();
        ctx.arc(point.x, point.y, vmin * 0.005, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      break;
    }
    case "pulse-ring": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1, vmin * 0.004);
      for (let index = 0; index < 3; index += 1) {
        const local = (u + index / 3) % 1;
        ctx.globalAlpha = 1 - local;
        ctx.beginPath();
        ctx.arc(cx, cy, vmin * (0.05 + local * 0.45), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "node-drift": {
      plate(ctx, width, height, INK);
      for (let index = 0; index < 7; index += 1) {
        const x = width * (0.15 + 0.7 * hash(index + 2)) + wave(timeSeconds, 0.5 + index * 0.1) * vmin * 0.04;
        const y = height * (0.2 + 0.6 * hash(index + 9));
        bloom(ctx, x, y, vmin * 0.16, BONE, INK, 0.2);
      }
      break;
    }
    case "slow-beam": {
      plate(ctx, width, height, INK);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(u * Math.PI * 2);
      const gradient = ctx.createLinearGradient(0, -vmin * 0.01, 0, vmin * 0.01);
      gradient.addColorStop(0, INK);
      gradient.addColorStop(0.5, SOFT);
      gradient.addColorStop(1, INK);
      ctx.fillStyle = gradient;
      ctx.globalAlpha = 0.8;
      ctx.fillRect(-width, -vmin * 0.012, width * 2, vmin * 0.024);
      ctx.restore();
      ctx.globalAlpha = 1;
      break;
    }
    case "ordered-dither": {
      const bayer = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ];
      const cell = Math.max(6, vmin / 90);
      for (let y = 0; y < height; y += cell) {
        for (let x = 0; x < width; x += cell) {
          const shade = x / width * 0.85 + 0.08 * s;
          const threshold = bayer[Math.floor(y / cell) % 4][Math.floor(x / cell) % 4] / 16;
          ctx.fillStyle = shade > threshold ? BONE : INK;
          ctx.fillRect(x, y, cell + 0.5, cell + 0.5);
        }
      }
      break;
    }
    case "halftone-sweep": {
      plate(ctx, width, height, BONE);
      const lightX = width * u;
      const gap = vmin * 0.04;
      ctx.fillStyle = INK;
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const dx = (x - lightX) / width;
          const radius = gap * 0.42 * Math.max(0, 1 - Math.abs(dx) * 3);
          if (radius > 0.4) {
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      break;
    }
    case "paper-fiber": {
      plate(ctx, width, height, BONE);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      for (let index = 0; index < 180; index += 1) {
        const x = hash(index) * width;
        const y = hash(index + 4) * height;
        const length = vmin * (0.01 + hash(index + 8) * 0.03);
        const angle = hash(index + 12) * Math.PI + s * 0.15;
        ctx.globalAlpha = 0.15 + hash(index + 1) * 0.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "ink-stipple": {
      plate(ctx, width, height, BONE);
      const originX = cx + s * width * 0.15;
      const originY = cy;
      ctx.fillStyle = INK;
      const gap = vmin * 0.028;
      for (let y = gap; y < height; y += gap) {
        for (let x = gap; x < width; x += gap) {
          const dx = (x - originX) / width;
          const dy = (y - originY) / height;
          const density = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 2.4);
          if (hash(x * 3 + y) < density) {
            ctx.globalAlpha = 0.35 + density * 0.6;
            ctx.fillRect(x, y, vmin * 0.008, vmin * 0.008);
          }
        }
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "riso-offset": {
      plate(ctx, width, height, BONE);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = PRIMARY;
      ctx.beginPath();
      ctx.arc(cx - vmin * 0.04 + s * 6, cy, vmin * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(cx + vmin * 0.05, cy + vmin * 0.02, vmin * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      break;
    }
    case "poster-blocks": {
      const cols = 8;
      const rows = 5;
      const cellW = width / cols;
      const cellH = height / rows;
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const n = hash(col * 9 + row * 3 + Math.floor(u * 8));
          ctx.fillStyle = n > 0.72 ? PRIMARY : n > 0.45 ? "#1c1b1a" : INK;
          ctx.fillRect(col * cellW, row * cellH, cellW + 1, cellH + 1);
        }
      }
      break;
    }
    case "bokeh-depth": {
      plate(ctx, width, height, INK);
      for (let index = 0; index < 16; index += 1) {
        const depth = 0.4 + hash(index) * 1.6;
        const x = (hash(index + 2) + u * 0.15 * depth) % 1;
        const y = hash(index + 5) * height + wave(timeSeconds, depth) * 12;
        bloom(ctx, x * width, y, vmin * 0.04 * depth, BONE, INK, 0.18 / depth);
      }
      break;
    }
    case "rising-dust": {
      plate(ctx, width, height, INK);
      ctx.fillStyle = BONE;
      for (let index = 0; index < 70; index += 1) {
        const x = hash(index + 1) * width;
        const y = (hash(index + 6) - u * (0.3 + hash(index) * 0.7) + 1) % 1;
        ctx.globalAlpha = 0.2 + hash(index + 3) * 0.6;
        ctx.fillRect(x, y * height, 2, 2);
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "fog-bank": {
      plate(ctx, width, height, INK);
      for (let index = 0; index < 4; index += 1) {
        const y = height * (0.2 + index * 0.2) + wave(timeSeconds, 0.6 + index * 0.2) * 16;
        bloom(ctx, cx + wave(timeSeconds, 0.4 + index) * width * 0.1, y, width * 0.55, BONE, INK, 0.12);
      }
      break;
    }
    case "light-curtain": {
      plate(ctx, width, height, INK);
      const curtains = 7;
      for (let index = 0; index < curtains; index += 1) {
        const x = ((index + u) % curtains) / curtains * width;
        const gradient = ctx.createLinearGradient(x - width * 0.04, 0, x + width * 0.04, 0);
        gradient.addColorStop(0, INK);
        gradient.addColorStop(0.5, BONE);
        gradient.addColorStop(1, INK);
        ctx.globalAlpha = 0.18;
        ctx.fillStyle = gradient;
        ctx.fillRect(x - width * 0.04, 0, width * 0.08, height);
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "caustic-lines": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = SOFT;
      ctx.lineWidth = Math.max(1, vmin * 0.004);
      ctx.globalAlpha = 0.55;
      for (let line = 0; line < 18; line += 1) {
        ctx.beginPath();
        for (let step = 0; step <= 24; step += 1) {
          const x = (step / 24) * width;
          const y = cy + Math.sin(step * 0.55 + u * Math.PI * 2 + line) * height * 0.08 + (line - 9) * height * 0.035;
          if (step === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "depth-dots": {
      plate(ctx, width, height, INK);
      ctx.fillStyle = BONE;
      for (let index = 0; index < 40; index += 1) {
        const around = (hash(index) + u) % 1;
        const angle = around * Math.PI * 2;
        const radius = vmin * (0.05 + hash(index + 2) * 0.35);
        const depth = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(angle));
        ctx.globalAlpha = 0.3 + depth * 0.6;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius * 0.55, vmin * 0.01 * depth, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "wave-lines": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1, vmin * 0.003);
      ctx.globalAlpha = 0.4;
      const gap = height / 16;
      for (let row = 1; row < 16; row += 1) {
        ctx.beginPath();
        for (let step = 0; step <= 32; step += 1) {
          const x = (step / 32) * width;
          const y = row * gap + Math.sin(step * 0.4 + u * Math.PI * 2) * gap * 0.35;
          if (step === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "shear-stripes": {
      plate(ctx, width, height, INK);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.4);
      const stripe = vmin * 0.09;
      for (let index = -16; index < 16; index += 1) {
        ctx.fillStyle = index % 2 === 0 ? "#1c1b1a" : INK;
        if (index % 5 === 0) ctx.fillStyle = PRIMARY;
        ctx.globalAlpha = index % 5 === 0 ? 0.8 : 1;
        ctx.fillRect(-width, index * stripe + u * stripe * 2, width * 2, stripe);
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      break;
    }
    case "truchet-tiles": {
      plate(ctx, width, height, INK);
      const tile = vmin * 0.09;
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1.5, vmin * 0.004);
      ctx.globalAlpha = 0.7;
      for (let y = 0; y < height + tile; y += tile) {
        for (let x = 0; x < width + tile; x += tile) {
          const turn = hash(x * 0.2 + y) > 0.5;
          const spin = Math.floor(u * 4) % 2 === 0 && hash(x + y * 2) > 0.85 ? !turn : turn;
          ctx.beginPath();
          if (spin) {
            ctx.arc(x, y, tile * 0.5, 0, Math.PI / 2);
            ctx.arc(x + tile, y + tile, tile * 0.5, Math.PI, Math.PI * 1.5);
          } else {
            ctx.arc(x + tile, y, tile * 0.5, Math.PI / 2, Math.PI);
            ctx.arc(x, y + tile, tile * 0.5, -Math.PI / 2, 0);
          }
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "diamond-field": {
      plate(ctx, width, height, INK);
      const gap = vmin * 0.1;
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1, vmin * 0.003);
      for (let y = gap; y < height; y += gap) {
        for (let x = gap; x < width; x += gap) {
          const scale = 0.25 + 0.2 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2 + x * 0.01 + y * 0.01));
          ctx.globalAlpha = 0.35 + scale;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-gap * scale, -gap * scale, gap * scale * 2, gap * scale * 2);
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "chevron-drift": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1.5, vmin * 0.004);
      ctx.globalAlpha = 0.55;
      const gap = vmin * 0.07;
      const shift = u * gap;
      for (let x = -gap; x < width + gap; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x + shift, height * 0.15);
        ctx.lineTo(x + shift + gap * 0.45, cy);
        ctx.lineTo(x + shift, height * 0.85);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "ripple-point": {
      plate(ctx, width, height, INK);
      const originX = width * (0.3 + 0.4 * (0.5 + 0.5 * s));
      const originY = height * (0.35 + 0.3 * (0.5 + 0.5 * c));
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1, vmin * 0.003);
      for (let ring = 0; ring < 8; ring += 1) {
        const local = (u + ring / 8) % 1;
        ctx.globalAlpha = 1 - local;
        ctx.beginPath();
        ctx.arc(originX, originY, vmin * local * 0.7, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      break;
    }
    case "shutter-wedge": {
      plate(ctx, width, height, INK);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(u * Math.PI * 2);
      const gradient = ctx.createConicGradient(0, 0, 0);
      gradient.addColorStop(0, SOFT);
      gradient.addColorStop(0.18, INK);
      gradient.addColorStop(1, INK);
      ctx.fillStyle = gradient;
      ctx.fillRect(-width, -height, width * 2, height * 2);
      ctx.restore();
      break;
    }
    case "vignette-breathe": {
      plate(ctx, width, height, "#1c1b1a");
      const inner = vmin * (0.2 + (s + 1) * 0.12);
      const gradient = ctx.createRadialGradient(cx, cy, inner, cx, cy, vmin * 0.75);
      gradient.addColorStop(0, "#1c1b1a");
      gradient.addColorStop(1, INK);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      break;
    }
    case "prism-edge": {
      plate(ctx, width, height, INK);
      ctx.lineWidth = Math.max(2, vmin * 0.008);
      ctx.strokeStyle = PRIMARY;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(cx - vmin * 0.01, cy, vmin * 0.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = BONE;
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(cx + vmin * 0.015, cy + vmin * 0.008, vmin * 0.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      break;
    }
    case "reflection-band": {
      plate(ctx, width, height, "#1c1b1a");
      ctx.save();
      ctx.translate(0, height * u);
      const gradient = ctx.createLinearGradient(0, -height * 0.08, 0, height * 0.08);
      gradient.addColorStop(0, "#1c1b1a");
      gradient.addColorStop(0.5, BONE);
      gradient.addColorStop(1, "#1c1b1a");
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, -height * 0.08, width, height * 0.16);
      ctx.restore();
      ctx.globalAlpha = 1;
      break;
    }
    case "lamp-swing": {
      plate(ctx, width, height, INK);
      const x = cx + s * width * 0.28;
      bloom(ctx, x, cy * 0.7, vmin * 0.5, SOFT, INK, 0.75);
      break;
    }
    case "dawn-plate": {
      const lift = (s + 1) / 2;
      plate(ctx, width, height, lift > 0.5 ? BONE : INK);
      ctx.globalAlpha = Math.abs(lift - 0.5) * 2;
      ctx.fillStyle = lift > 0.5 ? INK : BONE;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 0.15 + lift * 0.2;
      ctx.fillStyle = PRIMARY;
      ctx.fillRect(0, height * 0.72, width, height * 0.08);
      ctx.globalAlpha = 1;
      break;
    }
    case "twin-blobs": {
      plate(ctx, width, height, INK);
      bloom(ctx, cx + c * vmin * 0.16, cy + s * vmin * 0.1, vmin * 0.28, PRIMARY, INK, 0.75);
      bloom(ctx, cx - c * vmin * 0.16, cy - s * vmin * 0.08, vmin * 0.24, SOFT, INK, 0.65);
      break;
    }
    case "split-blob": {
      plate(ctx, width, height, INK);
      const split = Math.abs(s) * vmin * 0.18;
      bloom(ctx, cx - split, cy, vmin * 0.26, PRIMARY, INK, 0.8);
      bloom(ctx, cx + split, cy, vmin * 0.26, PRIMARY, INK, 0.8);
      break;
    }
    case "gap-ring": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(2, vmin * 0.01);
      ctx.beginPath();
      ctx.arc(cx, cy, vmin * 0.28, u * Math.PI * 2, u * Math.PI * 2 + Math.PI * 1.65);
      ctx.stroke();
      break;
    }
    case "quiet-cross": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = BONE;
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = Math.max(1, vmin * 0.003);
      const x = cx + s * width * 0.04;
      const y = cy + c * height * 0.03;
      ctx.beginPath();
      ctx.moveTo(width * 0.12, y);
      ctx.lineTo(width * 0.88, y);
      ctx.moveTo(x, height * 0.12);
      ctx.lineTo(x, height * 0.88);
      ctx.stroke();
      ctx.globalAlpha = 1;
      break;
    }
    case "arc-sweep": {
      plate(ctx, width, height, INK);
      ctx.strokeStyle = PRIMARY;
      ctx.lineWidth = Math.max(3, vmin * 0.012);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy, vmin * 0.32, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2);
      ctx.stroke();
      ctx.lineCap = "butt";
      break;
    }
    case "inset-frame": {
      plate(ctx, width, height, INK);
      const inset = vmin * (0.06 + (s + 1) * 0.02);
      ctx.strokeStyle = BONE;
      ctx.lineWidth = Math.max(1.5, vmin * 0.004);
      ctx.strokeRect(inset, inset, width - inset * 2, height - inset * 2);
      ctx.strokeStyle = PRIMARY;
      ctx.globalAlpha = 0.8;
      ctx.strokeRect(inset + vmin * 0.02, inset + vmin * 0.02, width - (inset + vmin * 0.02) * 2, height - (inset + vmin * 0.02) * 2);
      ctx.globalAlpha = 1;
      break;
    }
    default: {
      plate(ctx, width, height, INK);
    }
  }
}

export const MotionBackground: React.FC<{ name: MotionBackgroundName }> = ({ name }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    paintMotionBackground(context, name, frame / fps, width, height);
  }, [frame, fps, height, name, width]);

  return (
    <AbsoluteFill>
      <canvas ref={ref} width={width} height={height} style={{ width: "100%", height: "100%", display: "block" }} />
    </AbsoluteFill>
  );
};
