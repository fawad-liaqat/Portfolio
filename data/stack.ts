import type { StackLayerId } from "./projects";
import { seriesPath } from "./series";
import { series2Path } from "./series2";

/**
 * The three layers of Pakistan's digital public infrastructure, as drawn in
 * the stack diagram (components/portfolio/DpiStackDiagram.tsx).
 *
 * To update the diagram, edit the text here. To pin a project to a layer,
 * set its `layer` field in data/projects.ts. Only add facts that are verified.
 */
export interface StackLayer {
  id: StackLayerId;
  name: string;
  /** Short lines describing what exists in Pakistan on this layer. */
  facts: string[];
  /**
   * How the rail is drawn. "live" has pulses moving along it, "steady" is a
   * solid line, "draft" is a dashed, dim line.
   */
  state: "steady" | "live" | "draft";
  /** Optional short chip next to the layer name. */
  badge?: string;
  /** Series parts about this layer, linked from its panel. */
  series: { label: string; href: string }[];
}

/** What DPI is, shown in the diagram card. Its only home on the page. */
export const stackDefinition =
  "Digital public infrastructure means the shared systems a country runs its digital economy on: identity, payments and data sharing.";

export const stackTitle = "Pakistan's digital public infrastructure stack";

export const stackLayers: StackLayer[] = [
  {
    id: "identity",
    name: "Identity",
    facts: ["NADRA national ID"],
    state: "steady",
    series: [
      { label: "Series 2, Part 1: Identity: digitized or digital", href: series2Path(1) },
    ],
  },
  {
    id: "payments",
    name: "Payments",
    facts: ["Raast instant payments, live", "1LINK"],
    state: "live",
    badge: "Live",
    series: [
      { label: "Series 1, Part 1: How complete is the stack?", href: seriesPath(1) },
    ],
  },
  {
    id: "data",
    name: "Data sharing",
    facts: ["Open banking", "SBP draft regulations published October 2026"],
    state: "draft",
    badge: "Draft",
    series: [
      { label: "Series 1, Part 3: Open banking and the informed consumer", href: seriesPath(3) },
      { label: "Series 2, Part 3: Consent: the gate between layers", href: series2Path(3) },
    ],
  },
];

/** The layer that is open when the page loads. */
export const stackDefaultLayer: StackLayerId = "payments";

/** Labels used inside the diagram and its text version. */
export const stackLabels = {
  sectionTitle: "The system behind it",
  caption: "The stack, and where my work sits",
  hint: "Select a layer",
  layer: "Layer",
  facts: "In Pakistan",
  work: "My work on this layer",
  spanning: "Across all three layers",
  textVersion: "Read the diagram as text",
};
