import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Halftone Sweep",
  description: "Halftone dots swell under a moving light.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-halftone-sweep",
    title: "Halftone Sweep",
    description: "Halftone dots swell under a moving light.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/HalftoneSweep.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="halftone-sweep" />
);
