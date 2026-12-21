import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Constellation",
  description: "A fixed field of points with faint links.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-constellation",
    title: "Constellation",
    description: "A fixed field of points with faint links.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/Constellation.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="constellation" />
);
