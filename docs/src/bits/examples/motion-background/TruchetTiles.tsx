import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Truchet Tiles",
  description: "Quarter-circle tiles, a few of them turning.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-truchet-tiles",
    title: "Truchet Tiles",
    description: "Quarter-circle tiles, a few of them turning.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/TruchetTiles.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="truchet-tiles" />
);
