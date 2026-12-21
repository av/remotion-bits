import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Shear Stripes",
  description: "Wide stripes shear across the frame.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-shear-stripes",
    title: "Shear Stripes",
    description: "Wide stripes shear across the frame.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/ShearStripes.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="shear-stripes" />
);
