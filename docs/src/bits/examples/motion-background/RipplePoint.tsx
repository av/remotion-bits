import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Ripple Point",
  description: "Rings leave a point that walks the plate.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-ripple-point",
    title: "Ripple Point",
    description: "Rings leave a point that walks the plate.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/RipplePoint.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="ripple-point" />
);
