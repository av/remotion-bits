import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Dot Lattice",
  description: "A lattice of dots carries a brightness wave.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-dot-lattice",
    title: "Dot Lattice",
    description: "A lattice of dots carries a brightness wave.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/DotLattice.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="dot-lattice" />
);
