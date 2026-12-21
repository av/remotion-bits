import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Grain Field",
  description: "Sparse bone grain on a still ink plate.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-grain-field",
    title: "Grain Field",
    description: "Sparse bone grain on a still ink plate.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/GrainField.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="grain-field" />
);
