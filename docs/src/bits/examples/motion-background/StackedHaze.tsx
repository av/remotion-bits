import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Stacked Haze",
  description: "Three bone hazes drift at different heights.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-stacked-haze",
    title: "Stacked Haze",
    description: "Three bone hazes drift at different heights.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/StackedHaze.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="stacked-haze" />
);
