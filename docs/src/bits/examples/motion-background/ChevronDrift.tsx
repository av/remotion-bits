import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Chevron Drift",
  description: "Chevrons march in one direction.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-chevron-drift",
    title: "Chevron Drift",
    description: "Chevrons march in one direction.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/ChevronDrift.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="chevron-drift" />
);
