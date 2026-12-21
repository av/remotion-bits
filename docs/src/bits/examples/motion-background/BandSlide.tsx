import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Band Slide",
  description: "A wide bone band slides across ink.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-band-slide",
    title: "Band Slide",
    description: "A wide bone band slides across ink.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/BandSlide.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="band-slide" />
);
