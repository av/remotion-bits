import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

export const metadata = {
  name: "Engraving",
  description:
    "A lit sphere drawn in engraved hatch lines on warm paper as the light circles it",
  tags: [
    "motion-background",
    "texture",
    "hatch",
    "paper",
    "light-ground",
    "shader",
    "loop",
  ],
  duration: 300,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-engraving",
    title: "Engraving",
    description:
      "A lit sphere drawn in engraved hatch lines on warm paper as the light circles it",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: [],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-backgrounds/Engraving.tsx",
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
      vec3 L = normalize(vec3(cos(uPhase) * 0.8, 0.55, 0.6 + 0.25 * sin(uPhase)));
      vec2 c = vec2(0.22, 0.04);
      float radius = 0.36;
      vec2 d = p - c;
      float r = length(d);
      float shade;
      float dir;
      if (r < radius) {
      vec3 n = vec3(d, sqrt(radius * radius - r * r)) / radius;
      shade = clamp(dot(n, L), 0.0, 1.0) * 0.9 + 0.08;
      dir = asin(n.y) * 26.0 + n.x * 3.0;
      } else {
      vec2 sh = (p - vec2(c.x - L.x * 0.25, -0.42)) * vec2(1.0, 4.0);
      shade = 0.92 - 0.55 * exp(-pow(length(sh) / 0.38, 2.0)) * step(p.y, -0.32);
      shade -= 0.25 * smoothstep(-0.3, -0.36, p.y) * 0.4;
      dir = (p.x + p.y) * 70.0;
      }
      float k = 1.0 - shade;
      float px = 1.0 / uRes.y;
      float l1 = abs(fract(dir) - 0.5);
      float l2 = abs(fract((gl_FragCoord.x - gl_FragCoord.y) / 7.0) - 0.5);
      float l3 = abs(fract(gl_FragCoord.y / 6.0) - 0.5);
      float ink = smoothstep(k * 0.55 + 0.02, k * 0.55 - 0.05, 0.5 - l1);
      ink = max(ink, smoothstep(0.38, 0.32, l2) * smoothstep(0.42, 0.62, k));
      ink = max(ink, smoothstep(0.33, 0.26, l3) * smoothstep(0.66, 0.85, k));
      col = mix(IVORY, INK * 1.4, ink * 0.92);
      col = mix(col, AMBER, (r < radius ? 1.0 : 0.0) * smoothstep(0.75, 1.0, shade) * 0.18);
      col *= 1.0 - 0.12 * pow(length(uv - 0.5) * 1.3, 2.5);
      col += grain() * 0.03;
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
    <AbsoluteFill style={{ backgroundColor: "#fcc192" }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ width: "100%", height: "100%" }}
      />
    </AbsoluteFill>
  );
};
