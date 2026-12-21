import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Light Curtain",
  description: "Vertical curtains of bone light.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-light-curtain",
    title: "Light Curtain",
    description: "Vertical curtains of bone light.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/LightCurtain.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="light-curtain" />
);
