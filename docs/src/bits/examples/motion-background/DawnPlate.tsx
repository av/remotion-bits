import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Dawn Plate",
  description: "The plate lifts from ink toward bone and back.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-dawn-plate",
    title: "Dawn Plate",
    description: "The plate lifts from ink toward bone and back.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/DawnPlate.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="dawn-plate" />
);
