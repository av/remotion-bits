import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Horizon Glow",
  description: "A low amber band breathes on a dark sky.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-horizon-glow",
    title: "Horizon Glow",
    description: "A low amber band breathes on a dark sky.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/HorizonGlow.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="horizon-glow" />
);
