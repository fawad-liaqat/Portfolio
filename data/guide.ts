/**
 * "Where to start": the short guide under the hero, and the one line hooks
 * at the top of each group in the Work section.
 *
 * Each guide item is a question a reader might have and where to go for it.
 * `href` can point at a series part, a section on this page or a live tool.
 * Keep the wording short: a question, then an action.
 */
import { seriesPath } from "./series";
import { series2Path } from "./series2";

export interface GuideItem {
  id: string;
  question: string;
  action: string;
  href: string;
  /** True for links that leave the site (they open in a new tab). */
  external?: boolean;
}

export const guide = {
  eyebrow: "Where to start",
  title: "Pick what you came for",
  items: [
    {
      id: "dpi",
      question: "Want to understand DPI?",
      action: "Start with Part 1",
      href: seriesPath(1),
    },
    {
      id: "layers",
      question: "Want to see how the layers connect?",
      action: "Open Series 2",
      href: series2Path(1),
    },
    {
      id: "visual",
      question: "Prefer to see the data?",
      action: "Open the Raast tracker",
      href: "https://fawad-liaqat.github.io/raast-tracker/",
      external: true,
    },
    {
      id: "protection",
      question: "Care about consumer protection?",
      action: "Read Part 3 on open banking",
      href: seriesPath(3),
    },
    {
      id: "cases",
      question: "Want real examples?",
      action: "See the use cases in Part 4",
      href: seriesPath(4),
    },
  ] satisfies GuideItem[],
};

/** Headings and hooks for the four groups in the Work section, in page order. */
export const workGroups = {
  title: "Series, articles and projects",
  series: {
    label: "Series 1",
    hook: "The big picture in four short parts. New here? Start with Part 1.",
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
