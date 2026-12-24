/**
 * The home page sections that are in the menu, in page order. This one list
 * drives the menu (components/portfolio/Navbar.tsx) and its highlight
 * (hooks/useActiveSection.ts). The order must match PortfolioZone.tsx, and
 * each id must match the section's id attribute.
 *
 * The Series 2 dashboard has a static copy of the header; change its menu in
 * the dashboard template too.
 */
export const HOME_SECTIONS = [
  { id: "about", label: "About" },
  { id: "start", label: "Start" },
  { id: "work", label: "Work" },
  { id: "training", label: "Background" },
  { id: "connect", label: "Connect" },
] as const;

export type SectionId = "hero" | (typeof HOME_SECTIONS)[number]["id"];
