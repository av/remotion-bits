import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Riso Offset",
  description: "Two misregistered discs, amber and ink.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-riso-offset",
    title: "Riso Offset",
    description: "Two misregistered discs, amber and ink.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/RisoOffset.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="riso-offset" />
);
