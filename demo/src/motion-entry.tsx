import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { MotionBackground, type MotionBackgroundName } from "../../src/components/MotionBackground";
import { PRESENTATION_FRAMES, Presentation } from "./motion/Presentation";

const Plate: React.FC<{ name: MotionBackgroundName }> = ({ name }) => (
  <AbsoluteFill>
    <MotionBackground name={name} />
  </AbsoluteFill>
);

const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="MotionBackgrounds"
      component={Presentation}
      durationInFrames={PRESENTATION_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="MotionBackgroundPlate"
      component={Plate}
      defaultProps={{ name: "floor-grid" }}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);

registerRoot(RemotionRoot);
