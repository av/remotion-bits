import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Quiet Cross",
  description: "A large cross drifts a little off center.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-quiet-cross",
    title: "Quiet Cross",
    description: "A large cross drifts a little off center.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/QuietCross.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="quiet-cross" />
);
