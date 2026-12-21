import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadSans } from "@remotion/google-fonts/Geist";
import { loadFont as loadMono } from "@remotion/google-fonts/GeistMono";
import { getPlate, plates, type Plate } from "./plates";

const serif = loadSerif("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;
const sans = loadSans("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
}).fontFamily;
const mono = loadMono("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;

const INK = "#100f0f";
const AMBER = "#ec8b49";
const PEACH = "#fcc192";
const IVORY = "#fef6f0";

const WIDTH = 1920;
const HEIGHT = 1080;
const FADE = 12;
const OPEN = 165;
const HERO = 120;
const ITEM = 45;
const WALL = 330;
const END = 180;

const FRAME = { x: 160, y: 56, width: 1600, height: 900 };

type Chapter = {
  number: string;
  title: string;
  line: string;
  ground: "dark" | "light";
  hero: string;
  items: string[];
  align: "left" | "right";
};

const OPENING_PLATE = "horizon-eclipse";

const chapters: Chapter[] = [
  {
    number: "01",
    title: "Light",
    line: "Light that stays out of the way.",
    ground: "dark",
    hero: "stage-light",
    align: "left",
    items: [
      "soft-bloom",
      "anamorphic-flare",
      "light-pillars",
      "window-light",
      "light-slit",
      "light-leak",
      "ember-smoke",
      "glass-panes",
      "fluted-glass",
      "glow-pillars",
      "sunburst",
    ],
  },
  {
    number: "02",
    title: "Structure",
    line: "Lines, grids and depth.",
    ground: "dark",
    hero: "floor-grid",
    align: "left",
    items: [
      "registration-grid",
      "contour-map",
      "ridgelines",
      "flow-lines",
      "string-ribbon",
      "moire-rings",
      "orbit-plane",
      "halo-rings",
      "portal-tunnel",
      "server-hall",
      "iso-blocks",
      "tile-flip",
      "bento-glow",
      "radar-sweep",
    ],
  },
  {
    number: "03",
    title: "Signal",
    line: "Data, drawn quietly.",
    ground: "dark",
    hero: "dot-globe",
    align: "left",
    items: [
      "agent-graph",
      "circuit-trace",
      "embedding-map",
      "token-stream",
      "glyph-field",
      "voice-wave",
      "signal-dots",
      "led-wall",
      "dither-sun",
      "latent-cloud",
    ],
  },
  {
    number: "04",
    title: "Matter",
    line: "Surfaces you could touch.",
    ground: "dark",
    hero: "plasma-core",
    align: "left",
    items: [
      "glass-orb",
      "liquid-chrome",
      "silk-fold",
      "brushed-dial",
      "lava-drift",
      "wire-torus",
    ],
  },
  {
    number: "05",
    title: "Paper",
    line: "Warm grounds for daylight.",
    ground: "light",
    hero: "dappled-light",
    align: "left",
    items: [
      "caustics",
      "dune-light",
      "ink-bloom",
      "low-sun",
      "engraving",
      "halftone-moon",
      "pen-plot",
      "riso-shapes",
      "paper-relief",
    ],
  },
];

type Segment =
  | { kind: "open"; from: number; duration: number }
  | {
      kind: "hero";
      from: number;
      duration: number;
      chapter: Chapter;
      index: number;
    }
  | {
      kind: "item";
      from: number;
      duration: number;
      chapter: Chapter;
      plate: Plate;
      index: number;
    }
  | { kind: "wall"; from: number; duration: number }
  | { kind: "end"; from: number; duration: number };

const buildTimeline = () => {
  const segments: Segment[] = [];
  let cursor = 0;
  let index = 1;
  const push = (segment: Segment) => {
    segments.push(segment);
    cursor = segment.from + segment.duration;
  };
  push({ kind: "open", from: 0, duration: OPEN });
  index += 1;
  for (const chapter of chapters) {
    push({
      kind: "hero",
      from: cursor,
      duration: HERO,
      chapter,
      index: index++,
    });
    for (const id of chapter.items) {
      push({
        kind: "item",
        from: cursor,
        duration: ITEM,
        chapter,
        plate: getPlate(id),
        index: index++,
      });
    }
  }
  const shown = [
    OPENING_PLATE,
    ...chapters.flatMap((chapter) => [chapter.hero, ...chapter.items]),
  ];
  const missing = plates
    .filter((plate) => !shown.includes(plate.id))
    .map((plate) => plate.id);
  if (missing.length > 0 || new Set(shown).size !== shown.length) {
    throw new Error(
      `Film must show every motion background exactly once. Missing: ${missing.join(", ")}`,
    );
  }
  push({ kind: "wall", from: cursor, duration: WALL });
  push({ kind: "end", from: cursor, duration: END });
  return { segments, total: cursor + 30, count: index - 1 };
};

export const timeline = buildTimeline();

const ease = Easing.bezier(0.22, 1, 0.36, 1);

const Reveal: React.FC<{
  delay: number;
  children: React.ReactNode;
  rise?: number;
  style?: React.CSSProperties;
}> = ({ delay, children, rise = 18, style }) => {
  const frame = useCurrentFrame() - delay;
  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.quad,
  });
  const y = interpolate(frame, [0, 30], [rise, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  return (
    <div style={{ opacity, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};

const FadeIn: React.FC<{ duration: number; children: React.ReactNode }> = ({
  duration,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, FADE, duration, duration + FADE],
    [0, 1, 1, 1],
    { extrapolateRight: "clamp", easing: Easing.quad },
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const PlateLayer: React.FC<{
  plate: Plate;
  drift?: number;
  duration: number;
}> = ({ plate, drift = 0.03, duration }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration + FADE], [1, 1 + drift], {
    extrapolateRight: "clamp",
  });
  const Component = plate.Component;
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})` }}>
      <Component />
    </AbsoluteFill>
  );
};

const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [OPEN - 20, OPEN + FADE], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: INK }}>
      <PlateLayer
        plate={getPlate(OPENING_PLATE)}
        duration={OPEN}
        drift={0.06}
      />
      <AbsoluteFill
        style={{ alignItems: "center", paddingTop: 300, opacity: out }}
      >
        <Reveal delay={18}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 150,
              lineHeight: 1,
              color: IVORY,
            }}
          >
            Motion backgrounds
          </div>
        </Reveal>
        <Reveal delay={30} style={{ marginTop: 28 }}>
          <div
            style={{
              fontFamily: sans,
              fontSize: 30,
              color: IVORY,
              opacity: 0.72,
              textAlign: "center",
            }}
          >
            {timeline.count} looping plates for Remotion, in remotion-bits.
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Hero: React.FC<{ chapter: Chapter; index: number }> = ({
  chapter,
  index,
}) => {
  const frame = useCurrentFrame();
  const plate = getPlate(chapter.hero);
  const light = chapter.ground === "light";
  const textColor = light ? INK : IVORY;
  const settle = interpolate(frame, [HERO - 22, HERO + FADE], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const scale = 1 - (1 - FRAME.width / WIDTH) * settle;
  const textOut = interpolate(frame, [HERO - 26, HERO - 10], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrim = light
    ? "radial-gradient(ellipse 70% 80% at 0% 100%, rgba(254,246,240,0.85), rgba(254,246,240,0) 70%)"
    : "radial-gradient(ellipse 70% 80% at 0% 100%, rgba(16,15,15,0.85), rgba(16,15,15,0) 70%)";
  return (
    <AbsoluteFill style={{ backgroundColor: light ? IVORY : INK }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${(FRAME.x / (WIDTH - FRAME.width)) * 100}% ${(FRAME.y / (HEIGHT - FRAME.height)) * 100}%`,
          transform: `scale(${scale})`,
          borderRadius: 14 * settle,
          overflow: "hidden",
        }}
      >
        <PlateLayer plate={plate} duration={HERO} drift={0.04} />
        <AbsoluteFill style={{ background: scrim, opacity: textOut }} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          padding: "0 0 120px 140px",
          opacity: textOut,
        }}
      >
        <Reveal delay={8}>
          <div
            style={{
              fontFamily: mono,
              fontSize: 24,
              color: light ? AMBER : PEACH,
              display: "flex",
              gap: 22,
            }}
          >
            <span>{chapter.number}</span>
            <span
              style={{ fontFamily: sans, fontWeight: 500, color: textColor }}
            >
              {chapter.title}
            </span>
          </div>
        </Reveal>
        <Reveal delay={16} style={{ marginTop: 18 }}>
          <div
            style={{
              fontFamily: serif,
              fontSize: 112,
              lineHeight: 1.02,
              color: textColor,
              maxWidth: 1600,
            }}
          >
            {chapter.line}
          </div>
        </Reveal>
        <Reveal delay={26} style={{ marginTop: 26 }}>
          <div
            style={{
              fontFamily: sans,
              fontSize: 24,
              color: textColor,
              opacity: 0.7,
            }}
          >
            {plate.name}
            <span style={{ fontFamily: mono, marginLeft: 20, opacity: 0.8 }}>
              bit-{plate.id} · {String(index).padStart(2, "0")}/{timeline.count}
            </span>
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Item: React.FC<{ chapter: Chapter; plate: Plate; index: number }> = ({
  chapter,
  plate,
  index,
}) => {
  const light = chapter.ground === "light";
  const textColor = light ? INK : IVORY;
  return (
    <AbsoluteFill style={{ backgroundColor: light ? IVORY : INK }}>
      <div
        style={{
          position: "absolute",
          left: FRAME.x,
          top: FRAME.y,
          width: FRAME.width,
          height: FRAME.height,
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: light
            ? "0 0 0 1px rgba(16,15,15,0.08)"
            : "0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            width: WIDTH,
            height: HEIGHT,
            transform: `scale(${FRAME.width / WIDTH})`,
            transformOrigin: "0 0",
          }}
        >
          <PlateLayer plate={plate} duration={ITEM} drift={0.025} />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: FRAME.x,
          width: FRAME.width,
          top: FRAME.y + FRAME.height + 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          color: textColor,
        }}
      >
        <Reveal delay={4} rise={10}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 34 }}>
              {plate.name}
            </span>
            <span
              style={{
                fontFamily: sans,
                fontSize: 21,
                opacity: 0.6,
                maxWidth: 900,
              }}
            >
              {plate.description}
            </span>
          </div>
        </Reveal>
        <Reveal delay={8} rise={10}>
          <div
            style={{
              fontFamily: mono,
              fontSize: 20,
              opacity: 0.65,
              display: "flex",
              gap: 22,
            }}
          >
            <span>{chapter.title}</span>
            <span style={{ color: light ? AMBER : PEACH }}>
              {String(index).padStart(2, "0")}/{timeline.count}
            </span>
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

const WALL_ORDER = [
  OPENING_PLATE,
  ...chapters.flatMap((chapter) => [chapter.hero, ...chapter.items]),
];
const WALL_COLS = 6;
const WALL_GAP = 20;
const WALL_PAD = 120;
const TILE_W = (WIDTH - WALL_PAD * 2 - WALL_GAP * (WALL_COLS - 1)) / WALL_COLS;
const TILE_H = (TILE_W * 9) / 16;
const ROW_H = TILE_H + 48;

const Wall: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = Math.ceil(WALL_ORDER.length / WALL_COLS);
  const travel = rows * ROW_H + 300 - HEIGHT;
  const scroll = interpolate(frame, [20, WALL - 20], [0, travel], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const lead = interpolate(frame, [0, 40, WALL - 40, WALL], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: INK, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: WALL_PAD,
          top: 110 - scroll,
          fontFamily: serif,
          fontSize: 84,
          color: IVORY,
          opacity: lead,
        }}
      >
        All {timeline.count}, each a ten second loop.
      </div>
      {WALL_ORDER.map((id, i) => {
        const col = i % WALL_COLS;
        const row = Math.floor(i / WALL_COLS);
        const x = WALL_PAD + col * (TILE_W + WALL_GAP);
        const y = 260 + row * ROW_H - scroll;
        if (y > HEIGHT + 20 || y + ROW_H < -20) return null;
        const plate = getPlate(id);
        const Component = plate.Component;
        return (
          <div
            key={id}
            style={{ position: "absolute", left: x, top: y, width: TILE_W }}
          >
            <div
              style={{
                width: TILE_W,
                height: TILE_H,
                borderRadius: 8,
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
              }}
            >
              <Sequence
                from={-((i * 37) % 300)}
                width={Math.round(TILE_W * 2)}
                height={Math.round(TILE_H * 2)}
                layout="none"
              >
                <div
                  style={{
                    width: TILE_W * 2,
                    height: TILE_H * 2,
                    transform: "scale(0.5)",
                    transformOrigin: "0 0",
                    position: "relative",
                  }}
                >
                  <Component />
                </div>
              </Sequence>
            </div>
            <div
              style={{
                marginTop: 10,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: sans,
                fontSize: 18,
                color: IVORY,
              }}
            >
              <span style={{ opacity: 0.85 }}>{plate.name}</span>
              <span style={{ fontFamily: mono, fontSize: 15, opacity: 0.45 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        );
      })}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${INK} 0%, transparent 10%, transparent 88%, ${INK} 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [END - 30, END], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: INK }}>
      <AbsoluteFill style={{ opacity: out }}>
        <PlateLayer
          plate={getPlate("soft-bloom")}
          duration={END}
          drift={0.04}
        />
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <Reveal delay={10}>
            <div
              style={{
                fontFamily: serif,
                fontSize: 140,
                lineHeight: 1,
                color: IVORY,
              }}
            >
              remotion-bits
            </div>
          </Reveal>
          <Reveal delay={22} style={{ marginTop: 26 }}>
            <div
              style={{
                fontFamily: sans,
                fontSize: 30,
                color: IVORY,
                opacity: 0.75,
              }}
            >
              {timeline.count} motion backgrounds. Docs page, playground and
              source for each.
            </div>
          </Reveal>
          <Reveal delay={32} style={{ marginTop: 40 }}>
            <div style={{ fontFamily: mono, fontSize: 24, color: PEACH }}>
              github.com/av/remotion-bits
            </div>
          </Reveal>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MotionBackgroundsFilm: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: INK }}>
    {timeline.segments.map((segment, i) => {
      const length = segment.duration + (segment.kind === "end" ? 0 : FADE);
      let content: React.ReactNode;
      if (segment.kind === "open") content = <Opening />;
      else if (segment.kind === "hero")
        content = <Hero chapter={segment.chapter} index={segment.index} />;
      else if (segment.kind === "item")
        content = (
          <Item
            chapter={segment.chapter}
            plate={segment.plate}
            index={segment.index}
          />
        );
      else if (segment.kind === "wall") content = <Wall />;
      else content = <EndCard />;
      return (
        <Sequence key={i} from={segment.from} durationInFrames={length}>
          {i === 0 ? (
            content
          ) : (
            <FadeIn duration={segment.duration}>{content}</FadeIn>
          )}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
