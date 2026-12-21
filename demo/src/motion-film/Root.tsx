import React from "react";
import { Composition, Sequence, useCurrentFrame } from "remotion";
import { MotionBackgroundsFilm, timeline } from "./Film";
import { getPlate, plates } from "./plates";

const PlateView: React.FC<{ id: string }> = ({ id }) => {
  const Plate = getPlate(id).Component;
  return <Plate />;
};

const ContactFrames: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const plate = plates[frame % plates.length];
  const Plate = plate.Component;
  return (
    <Sequence from={frame - at} key={plate.id}>
      <Plate />
    </Sequence>
  );
};

export const MotionFilmRoot: React.FC = () => (
  <>
    <Composition
      id="MotionBackgroundsFilm"
      component={MotionBackgroundsFilm}
      durationInFrames={timeline.total}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="MotionBackgroundPlate"
      component={PlateView}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ id: plates[0].id }}
    />
    <Composition
      id="MotionBackgroundContact"
      component={ContactFrames}
      durationInFrames={plates.length}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ at: 75 }}
    />
  </>
);
