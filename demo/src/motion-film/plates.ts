import type React from "react";

type PlateModule = {
  metadata: {
    name: string;
    description: string;
    tags: string[];
    registry: { name: string };
  };
  Component: React.FC;
};

export type Plate = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  Component: React.FC;
};

declare const require: {
  context: (
    path: string,
    deep: boolean,
    filter: RegExp,
  ) => { keys: () => string[]; (key: string): PlateModule };
};

const context = require.context(
  "../../../docs/src/bits/examples/motion-backgrounds",
  false,
  /\.tsx$/,
);

export const plates: Plate[] = context.keys().map((key) => {
  const module = context(key);
  return {
    id: module.metadata.registry.name.replace(/^bit-/, ""),
    name: module.metadata.name,
    description: module.metadata.description,
    tags: module.metadata.tags,
    Component: module.Component,
  };
});

export const getPlate = (id: string): Plate => {
  const plate = plates.find((entry) => entry.id === id);
  if (!plate) {
    throw new Error(`Unknown motion background: ${id}`);
  }
  return plate;
};
