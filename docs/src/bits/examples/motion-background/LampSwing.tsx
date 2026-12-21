import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Lamp Swing",
  description: "A lamp swings on a short arc.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-lamp-swing",
    title: "Lamp Swing",
    description: "A lamp swings on a short arc.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/LampSwing.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="lamp-swing" />
);
