import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Arc Sweep",
  description: "An amber arc draws itself around the frame.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-arc-sweep",
    title: "Arc Sweep",
    description: "An amber arc draws itself around the frame.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/ArcSweep.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="arc-sweep" />
);
