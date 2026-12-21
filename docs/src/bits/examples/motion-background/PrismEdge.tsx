import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Prism Edge",
  description: "Two offset rings, amber and bone.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-prism-edge",
    title: "Prism Edge",
    description: "Two offset rings, amber and bone.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/PrismEdge.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="prism-edge" />
);
