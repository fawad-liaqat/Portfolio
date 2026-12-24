export interface Signal {
  id: string;
  value: string;
  label: string;
  context: string;
  /** Optional longer note, with its sources, shown behind "Details" so the strip stays short. */
  details?: string;
}

// Account ownership: World Bank, Global Findex 2025, Table B.1 (S4 in Series 1,
// Part 1). All other figures: State Bank of Pakistan, Payment Systems Review FY26
// (July 2025 to June 2026). FY26 figures are provisional in the source.
/** The figures' home: Series 1, Part 1, where each sits with its source and context. */
export const signalsHome = {
  href: "/series/part-1/",
  label: "These figures in context: Series 1, Part 1",
};

export const signalsSource =
  "Sources: World Bank, Global Findex 2025, for account ownership; State Bank of Pakistan, Payment Systems Review FY26, for the rest. FY26 figures are provisional.";

export const signals: Signal[] = [
  {
    id: "accounts",
    value: "27%",
    label: "Adults with an account",
    context: "India is at 89% and Brazil at 86%.",
  },
  {
    id: "digital-share",
    value: "92% vs 38%",
    label: "Digital share by number vs by value",
    context:
      "Most transactions are digital. Most of the money is not. The value share was 29% in FY25.",
  },
  {
    id: "raast-p2m",
    value: "182.5 million",
    label: "Raast merchant payments in FY26",
    context: "Up from 4.9 million in FY25.",
  },
  {
    id: "qr",
    value: "3.8 million",
    label: "QR enabled merchants",
    context:
      "Up from 1.1 million in June 2025, under a government subsidy.",
    details:
      "The subsidy ran from 1 September 2025 to 30 June 2026 (SBP Governor's Annual Report 2025-26, p. 58). On 13 November 2026 the government said it would continue subsidising merchant fees on Raast QR payments; the terms were not published (Business Recorder).",
  },
];
