import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Light Leak",
  description: "A warm leak rotates out of the corner.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-light-leak",
    title: "Light Leak",
    description: "A warm leak rotates out of the corner.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/LightLeak.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="light-leak" />
);
