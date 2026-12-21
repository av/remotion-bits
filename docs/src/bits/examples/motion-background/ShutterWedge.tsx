import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Shutter Wedge",
  description: "A soft wedge of light scans the circle.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-shutter-wedge",
    title: "Shutter Wedge",
    description: "A soft wedge of light scans the circle.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/ShutterWedge.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="shutter-wedge" />
);
