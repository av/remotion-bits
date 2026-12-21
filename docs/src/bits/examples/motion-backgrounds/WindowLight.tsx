import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export const metadata = {
  name: "Window Light",
  description:
    "Slatted light falls through a dark room, catching drifting dust in each beam",
  tags: [
    "motion-background",
    "light",
    "volumetric",
    "dust",
    "atmosphere",
    "shader",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-window-light",
    title: "Window Light",
    description:
      "Slatted light falls through a dark room, catching drifting dust in each beam",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/WindowLight.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const glRef = React.useRef<{
    gl: WebGLRenderingContext;
    program: WebGLProgram;
  } | null>(null);
  const loopFrames = 300;

  const fragment = `
    precision highp float;
    uniform vec2 uRes;
    uniform float uPhase;
    uniform float uT;
    uniform float uFrame;
    const vec3 INK = vec3(0.063, 0.059, 0.059);
    const vec3 SURFACE = vec3(0.110, 0.106, 0.102);
    const vec3 RAISED = vec3(0.204, 0.200, 0.192);
    const vec3 AMBER = vec3(0.925, 0.545, 0.286);
    const vec3 PEACH = vec3(0.988, 0.757, 0.573);
    const vec3 IVORY = vec3(0.998, 0.966, 0.940);
    const vec3 WHITE = vec3(1.0, 0.97, 0.93);
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
      vec2 i = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
      m = m * m;
      m = m * m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
      vec3 g;
      g.x = a0.x * x0.x + h.x * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }
    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
      for (int i = 0; i < 5; i++) {
        v += a * snoise(p);
        p = r * p * 2.03 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }
    float fbs(vec2 p) {
      float v = 0.0;
      float a = 0.55;
      mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
      for (int i = 0; i < 3; i++) {
        v += a * snoise(p);
        p = r * p * 1.9 + vec2(1.7, 9.2);
        a *= 0.45;
      }
      return v;
    }
    vec2 orbit(float radius, float speed, float offset) {
      return radius * vec2(cos(uPhase * speed + offset), sin(uPhase * speed + offset));
    }
    float grain() { return hash(gl_FragCoord.xy + fract(uFrame * 0.618034) * vec2(113.0, 71.0)) - 0.5; }
    void main() {
      vec2 uv = gl_FragCoord.xy / uRes;
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      vec3 col = INK;
      vec2 src = vec2(-1.25, 0.95);
      vec2 d = p - src;
      float ang = atan(d.y, d.x);
      float dist = length(d);
      float slat = fract(ang * 18.0);
      float slats = smoothstep(0.05, 0.4, slat) * smoothstep(0.98, 0.7, slat);
      float window = smoothstep(-1.02, -0.9, ang) * smoothstep(-0.2, -0.32, ang);
      float flicker = 0.7 + 0.3 * fbm(vec2(ang * 5.0, 0.0) + orbit(0.25, 1.0, 0.0));
      float haze = 0.55 + 0.45 * fbm(p * 1.4 + orbit(0.35, 1.0, 1.0));
      float beam = slats * window * flicker * haze * exp(-dist * 0.55);
      col = INK + SURFACE * 0.12;
      col += AMBER * beam * 0.75 + PEACH * pow(beam, 1.6) * 0.8;
      col += AMBER * window * exp(-dist * 1.2) * 0.06;
      float dust = 0.0;
      for (int k = 0; k < 2; k++) {
      float sc = k == 0 ? 24.0 : 47.0;
      vec2 gp = p * sc + orbit(1.6 + float(k), 1.0, float(k) * 2.0);
      vec2 id = floor(gp);
      vec2 f = fract(gp) - 0.5;
      float h = hash(id + float(k) * 7.0);
      vec2 o = vec2(hash(id + 3.1), hash(id + 5.7)) - 0.5;
      dust += smoothstep(0.09, 0.0, length(f - o * 0.7)) * step(0.8, h) * (0.5 + 0.5 * sin(uPhase * 3.0 + h * 30.0));
      }
      col += PEACH * dust * smoothstep(0.0, 0.25, beam) * 1.2;
      col *= 1.0 - 0.3 * pow(length(uv - 0.5) * 1.3, 2.5);
      col += grain() * 0.045;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  React.useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!glRef.current) {
      const gl = canvas.getContext("webgl", {
        preserveDrawingBuffer: true,
        antialias: false,
      });
      if (!gl) return;
      gl.getExtension("OES_standard_derivatives");
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.error(gl.getShaderInfoLog(shader));
        }
        return shader;
      };
      const program = gl.createProgram()!;
      gl.attachShader(
        program,
        compile(
          gl.VERTEX_SHADER,
          "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }",
        ),
      );
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
      gl.bindAttribLocation(program, 0, "p");
      gl.linkProgram(program);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      glRef.current = { gl, program };
    }
    const { gl, program } = glRef.current;
    const loopFrame = ((frame % loopFrames) + loopFrames) % loopFrames;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(gl.getUniformLocation(program, "uRes"), width, height);
    gl.uniform1f(
      gl.getUniformLocation(program, "uPhase"),
      (loopFrame / loopFrames) * Math.PI * 2,
    );
    gl.uniform1f(gl.getUniformLocation(program, "uT"), loopFrame / loopFrames);
    gl.uniform1f(gl.getUniformLocation(program, "uFrame"), loopFrame);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }, [frame, width, height]);

  React.useEffect(
    () => () => {
      glRef.current?.gl.getExtension("WEBGL_lose_context")?.loseContext();
      glRef.current = null;
    },
    [],
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#100f0f" }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ width: "100%", height: "100%" }}
      />
    </AbsoluteFill>
  );
};
