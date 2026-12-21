import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Ink Drift",
  description: "Two bone blooms drift on ink.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-ink-drift",
    title: "Ink Drift",
    description: "Two bone blooms drift on ink.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/InkDrift.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="ink-drift" />
);
