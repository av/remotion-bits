import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Twin Blobs",
  description: "Two metaballs circle and merge.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-twin-blobs",
    title: "Twin Blobs",
    description: "Two metaballs circle and merge.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/TwinBlobs.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="twin-blobs" />
);
