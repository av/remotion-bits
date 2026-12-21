import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Horizon Grid",
  description: "Sky, horizon, and a receding floor.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-horizon-grid",
    title: "Horizon Grid",
    description: "Sky, horizon, and a receding floor.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/HorizonGrid.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="horizon-grid" />
);
