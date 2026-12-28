import { seriesPath } from "./series";
import { series2Path, series2DashboardLink } from "./series2";

/**
 * The opening scene on the home page (components/portfolio/JourneyScene.tsx):
 * one payment, followed in four steps. Each step says what the visitor sees,
 * and links to the work behind it. Edit the words here.
 */
export type JourneyStepId = "ask" | "follow" | "find" | "suggest";

export interface JourneyStep {
  id: JourneyStepId;
  label: string;
  /** One line under the picture. */
  text: string;
  /** What a screen reader hears instead of the picture. */
  picture: string;
  link: { label: string; href: string };
}

export const journeyLabels = {
  caption: "How I work, shown on one payment",
  pause: "Pause",
  play: "Play",
  steps: "Steps",
  /** Names at the two ends of the line. */
  from: "Government",
  to: "Recipient",
  /** Names at the gap, in Find and in Suggest. */
  gap: "Identity check",
  proposal: "Proposed",
};

export const journeySteps: JourneyStep[] = [
  {
    id: "ask",
    label: "Ask",
    text: "Pakistan has digital payments. Where do they still fail people?",
    picture: "A payment line stands ready while someone pays a shopkeeper with a note.",
    link: { label: "Read who is left out, and why", href: seriesPath(2) },
  },
  {
    id: "follow",
    label: "Follow",
    text: "To find out, I follow the path of a welfare payment, step by step.",
    picture: "A coin leaves the government's side and moves along the line, stop by stop, towards the recipient.",
    link: { label: "Step through the payment yourself", href: series2DashboardLink("layers-g2p-1") },
  },
  {
    id: "find",
    label: "Find",
    text: "It can stop here. When the identity check is down, people cannot withdraw their cash.",
    picture: "The line is broken. The coin has stopped before the gap and the recipient is still waiting.",
    link: { label: "See when this happened", href: `${series2Path(2)}#flow-1-step-6` },
  },
  {
    id: "suggest",
    label: "Suggest",
    text: "I propose a backup for that day: a one time code plus the identity card.",
    picture: "A proposed piece fills the gap, the coin crosses it and the recipient's phone shows a tick.",
    link: { label: "Read how the backup would work", href: `${series2Path(2)}#proposal-3` },
  },
];
