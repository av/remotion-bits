import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Caustic Lines",
  description: "Interference curves crawl across the plate.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-caustic-lines",
    title: "Caustic Lines",
    description: "Interference curves crawl across the plate.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/CausticLines.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="caustic-lines" />
);
