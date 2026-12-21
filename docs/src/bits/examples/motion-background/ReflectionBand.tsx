import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Reflection Band",
  description: "A glossy band slides down the plate.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-reflection-band",
    title: "Reflection Band",
    description: "A glossy band slides down the plate.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/ReflectionBand.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="reflection-band" />
);
