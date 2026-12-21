import React from "react";
import { MotionBackground } from "remotion-bits";

export const metadata = {
  name: "Rule Lines",
  description: "A few hairlines, one of them traveling.",
  tags: ["background", "motion", "loop"],
  duration: 240,
  width: 1920,
  height: 1080,
  registry: {
    name: "bit-rule-lines",
    title: "Rule Lines",
    description: "A few hairlines, one of them traveling.",
    type: "bit" as const,
    add: "when-needed" as const,
    registryDependencies: ["motion-background"],
    dependencies: [],
    files: [
      {
        path: "docs/src/bits/examples/motion-background/RuleLines.tsx",
      },
    ],
  },
};

export const Component: React.FC = () => (
  <MotionBackground name="rule-lines" />
);
