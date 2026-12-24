/**
 * "Where to start": three ways in, under the About section, and the one line
 * hooks at the top of each group in the Work section.
 *
 * Each item says who it is for, asks a question that visitor already has, and
 * names what the button does. No series names or acronyms. The page it opens
 * must answer the question near its top. The first item is the default.
 */
import { seriesPath } from "./series";
import { series2Path } from "./series2";

export interface GuideItem {
  id: string;
  /** Who it is for. */
  label: string;
  question: string;
  text: string;
  action: string;
  href: string;
}

export const guide = {
  title: "Where to start",
  intro: "Pick the question closest to yours. Each page opens with a short answer.",
  items: [
    {
      id: "cash",
      label: "New to this",
      question: "Why do so many Pakistanis still use cash?",
      text: "What holds people back, and why money skills are only part of it.",
      action: "Start here",
      href: seriesPath(2),
    },
    {
      id: "records",
      label: "For product teams",
      question: "What do you agree to when you share bank records?",
      text: "What the draft rules protect, who they leave out, and three suggestions.",
      action: "See the draft rules",
      href: seriesPath(3),
    },
    {
      id: "support",
      label: "For public programmes",
      question: "Where does government cash support get stuck?",
      text: "One payment followed to a phone wallet, step by step, and four ways to fix it.",
      action: "Follow the payment",
      href: series2Path(2),
    },
  ] satisfies GuideItem[],
};

/** Headings and hooks for the four groups in the Work section, in page order. */
export const workGroups = {
  title: "Series, articles and projects",
  series: {
    label: "Series 1",
    hook: "The big picture in four short parts, best read in order.",
  },
  /** Series 2. Its hook is the owner's line in data/series2.ts. */
  series2: {
    label: "Series 2",
  },
  articles: {
    label: "Articles",
    hook: "One question each, argued in depth.",
  },
  projects: {
    label: "Projects",
    hook: "Tools and dashboards you can open and try.",
  },
};
