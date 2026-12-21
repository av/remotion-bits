import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Ink Stipple",
  description: "Ink dots thicken toward a drifting center.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-ink-stipple",
    title: "Ink Stipple",
    description: "Ink dots thicken toward a drifting center.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/InkStipple.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="ink-stipple" />
);
