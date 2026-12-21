import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Poster Blocks",
  description: "Large cells flicker between ink and bone.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-poster-blocks",
    title: "Poster Blocks",
    description: "Large cells flicker between ink and bone.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/PosterBlocks.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="poster-blocks" />
);
