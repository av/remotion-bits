import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Depth Dots",
  description: "Dots swell and shrink as if on a wheel.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-depth-dots",
    title: "Depth Dots",
    description: "Dots swell and shrink as if on a wheel.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/DepthDots.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="depth-dots" />
);
