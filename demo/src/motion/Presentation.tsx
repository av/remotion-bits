import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { MOTION_BACKGROUNDS, MotionBackground } from "../../../src/components/MotionBackground";

const TITLE = 60;
const PAGE = 90;
const END = 75;
const PER_PAGE = 6;

const pages: (typeof MOTION_BACKGROUNDS)[number][][] = [];
for (let index = 0; index < MOTION_BACKGROUNDS.length; index += PER_PAGE) {
  pages.push(MOTION_BACKGROUNDS.slice(index, index + PER_PAGE));
}

export const PRESENTATION_FRAMES = TITLE + pages.length * PAGE + END;

const Label: React.FC<{ text: string; light: boolean }> = ({ text, light }) => (
  <div
    style={{
      position: "absolute",
      left: 20,
      bottom: 18,
      color: light ? "#100f0f" : "#f2f0e5",
      backgroundColor: light ? "#f2f0e5" : "#100f0f",
      fontFamily: "Geist Sans, sans-serif",
      fontSize: 28,
      letterSpacing: 0.2,
      padding: "6px 12px",
    }}
  >
    {text}
  </div>
);

const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = Math.min(1, frame / 12);
  return (
    <AbsoluteFill style={{ backgroundColor: "#100f0f", color: "#f2f0e5", fontFamily: "Geist Sans, sans-serif" }}>
      <div style={{ position: "absolute", left: 120, bottom: 140, opacity }}>
        <div style={{ fontSize: 28, letterSpacing: 1.5, color: "#ec8b49" }}>remotion-bits</div>
        <div style={{ fontSize: 92, lineHeight: 1, marginTop: 16 }}>Motion backgrounds</div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#8a8680" }}>54 loops. Ink, bone, amber.</div>
      </div>
    </AbsoluteFill>
  );
};

const Page: React.FC<{ items: (typeof MOTION_BACKGROUNDS)[number][] }> = ({ items }) => {
  const { width, height } = useVideoConfig();
  const cellW = width / 3;
  const cellH = height / 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "#100f0f" }}>
      {items.map((item, index) => {
        const column = index % 3;
        const row = Math.floor(index / 3);
        const scale = Math.max(cellW / width, cellH / height);
        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: column * cellW,
              top: row * cellH,
              width: cellW,
              height: cellH,
              overflow: "hidden",
              backgroundColor: item.light ? "#f2f0e5" : "#100f0f",
            }}
          >
            <div
              style={{
                position: "absolute",
                width,
                height,
                left: (cellW - width * scale) / 2,
                top: (cellH - height * scale) / 2,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              <MotionBackground name={item.id} />
            </div>
            <Label text={item.title} light={item.light} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#100f0f", color: "#f2f0e5", fontFamily: "Geist Sans, sans-serif" }}>
    <div style={{ position: "absolute", left: 120, bottom: 160 }}>
      <div style={{ fontSize: 72 }}>Put a plate under the title.</div>
      <div style={{ fontSize: 36, marginTop: 18, color: "#ec8b49" }}>MotionBackground</div>
    </div>
  </AbsoluteFill>
);

export const Presentation: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={TITLE}>
      <TitleCard />
    </Sequence>
    {pages.map((items, index) => (
      <Sequence key={items[0].id} from={TITLE + index * PAGE} durationInFrames={PAGE}>
        <Page items={items} />
      </Sequence>
    ))}
    <Sequence from={TITLE + pages.length * PAGE} durationInFrames={END}>
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);
