import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Contour Lines",
  description: "Topographic rings drift off center.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-contour-lines",
    title: "Contour Lines",
    description: "Topographic rings drift off center.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/ContourLines.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="contour-lines" />
);
