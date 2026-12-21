import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Bone Wash",
  description: "A warm field with one ink shadow crossing it.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-bone-wash",
    title: "Bone Wash",
    description: "A warm field with one ink shadow crossing it.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/BoneWash.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="bone-wash" />
);
