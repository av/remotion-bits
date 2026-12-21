import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Single Spot",
  description: "One amber spot travels the width of the frame.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-single-spot",
    title: "Single Spot",
    description: "One amber spot travels the width of the frame.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/SingleSpot.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="single-spot" />
);
