import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Iso Plaid",
  description: "Two diagonal rulings slide across each other.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-iso-plaid",
    title: "Iso Plaid",
    description: "Two diagonal rulings slide across each other.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/IsoPlaid.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="iso-plaid" />
);
