import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Orbit Pair",
  description: "Two rings turn in opposite directions.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-orbit-pair",
    title: "Orbit Pair",
    description: "Two rings turn in opposite directions.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/OrbitPair.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="orbit-pair" />
);
