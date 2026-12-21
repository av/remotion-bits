import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Vignette Breathe",
  description: "The dark edge tightens and loosens.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-vignette-breathe",
    title: "Vignette Breathe",
    description: "The dark edge tightens and loosens.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/VignetteBreathe.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="vignette-breathe" />
);
