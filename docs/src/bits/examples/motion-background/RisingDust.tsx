import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Rising Dust",
  description: "Sparse specks rise and wrap.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-rising-dust",
    title: "Rising Dust",
    description: "Sparse specks rise and wrap.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/RisingDust.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="rising-dust" />
);
