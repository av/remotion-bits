import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Orbit Stack",
  description: "Five rings, one amber arc among them.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-orbit-stack",
    title: "Orbit Stack",
    description: "Five rings, one amber arc among them.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/OrbitStack.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="orbit-stack" />
);
