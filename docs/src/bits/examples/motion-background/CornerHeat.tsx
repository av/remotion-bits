import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Corner Heat",
  description: "Amber pools in one corner and swells.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-corner-heat",
    title: "Corner Heat",
    description: "Amber pools in one corner and swells.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/CornerHeat.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="corner-heat" />
);
