import { describe, expect, it } from "vitest";
import { MOTION_BACKGROUNDS, paintMotionBackground, type MotionBackgroundName } from "../MotionBackground";

function recordingContext() {
  const ops: string[] = [];
  const gradient = { addColorStop() { ops.push("stop"); } };
  const ctx = {
    canvas: { width: 320, height: 180 },
    fillStyle: "",
    strokeStyle: "",
    globalAlpha: 1,
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    clearRect() { ops.push("clear"); },
    fillRect(x: number, y: number, w: number, h: number) { ops.push(`rect ${this.fillStyle} ${x} ${y} ${w} ${h}`); },
    strokeRect(x: number, y: number, w: number, h: number) { ops.push(`srect ${this.strokeStyle} ${x} ${y} ${w} ${h}`); },
    beginPath() { ops.push("begin"); },
    moveTo(x: number, y: number) { ops.push(`move ${x} ${y}`); },
    lineTo(x: number, y: number) { ops.push(`line ${x} ${y}`); },
    arc(x: number, y: number, r: number) { ops.push(`arc ${x} ${y} ${r}`); },
    ellipse(x: number, y: number, rx: number, ry: number) { ops.push(`ellipse ${x} ${y} ${rx} ${ry}`); },
    fill() { ops.push(`fill ${this.fillStyle}`); },
    stroke() { ops.push(`stroke ${this.strokeStyle} ${this.lineWidth}`); },
    save() { ops.push("save"); },
    restore() { ops.push("restore"); },
    translate(x: number, y: number) { ops.push(`translate ${x} ${y}`); },
    rotate(radians: number) { ops.push(`rotate ${radians}`); },
    clip() {},
    rect() {},
    setLineDash() {},
    createLinearGradient() { ops.push("linear"); return gradient; },
    createRadialGradient() { ops.push("radial"); return gradient; },
    createConicGradient() { ops.push("conic"); return gradient; },
  };
  return { ctx: ctx as unknown as CanvasRenderingContext2D, ops };
}

describe("paintMotionBackground", () => {
  it("lists 54 plates", () => {
    expect(MOTION_BACKGROUNDS).toHaveLength(54);
    expect(new Set(MOTION_BACKGROUNDS.map((item) => item.id)).size).toBe(54);
  });

  it("paints every plate without throwing, and neighbors differ", () => {
    const signatures = MOTION_BACKGROUNDS.map((item) => {
      const { ctx, ops } = recordingContext();
      paintMotionBackground(ctx, item.id as MotionBackgroundName, 1.5, 320, 180);
      expect(ops.length).toBeGreaterThan(0);
      return ops.join("|");
    });
    const unique = new Set(signatures);
    expect(unique.size).toBe(54);
  });
});
