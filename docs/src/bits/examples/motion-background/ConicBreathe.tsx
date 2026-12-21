import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Conic Breathe",
  description: "A slow conic of ink and amber turns.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-conic-breathe",
    title: "Conic Breathe",
    description: "A slow conic of ink and amber turns.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/ConicBreathe.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="conic-breathe" />
);
