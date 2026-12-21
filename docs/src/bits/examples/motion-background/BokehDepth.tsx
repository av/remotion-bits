import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Bokeh Depth",
  description: "Soft discs at three sizes drift on separate planes.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-bokeh-depth",
    title: "Bokeh Depth",
    description: "Soft discs at three sizes drift on separate planes.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/BokehDepth.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="bokeh-depth" />
);
