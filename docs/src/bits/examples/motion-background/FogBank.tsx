import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Fog Bank",
  description: "Wide fog bands slide sideways.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-fog-bank",
    title: "Fog Bank",
    description: "Wide fog bands slide sideways.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/FogBank.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="fog-bank" />
);
