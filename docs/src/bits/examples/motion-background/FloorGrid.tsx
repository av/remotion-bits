import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Floor Grid",
  description: "A perspective floor scrolls toward a vanishing point.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-floor-grid",
    title: "Floor Grid",
    description: "A perspective floor scrolls toward a vanishing point.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/FloorGrid.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="floor-grid" />
);
