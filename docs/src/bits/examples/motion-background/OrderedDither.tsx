import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Ordered Dither",
  description: "A gradient held in a Bayer dot screen.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-ordered-dither",
    title: "Ordered Dither",
    description: "A gradient held in a Bayer dot screen.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/OrderedDither.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="ordered-dither" />
);
