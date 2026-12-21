import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Inset Frame",
  description: "An inset rectangle eases in and out.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-inset-frame",
    title: "Inset Frame",
    description: "An inset rectangle eases in and out.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/InsetFrame.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="inset-frame" />
);
