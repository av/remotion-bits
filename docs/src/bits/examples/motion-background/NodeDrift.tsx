import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Node Drift",
  description: "A handful of large nodes ease around the frame.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-node-drift",
    title: "Node Drift",
    description: "A handful of large nodes ease around the frame.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/NodeDrift.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="node-drift" />
);
