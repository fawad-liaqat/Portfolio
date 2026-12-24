/**
 * Background section content (components/portfolio/CredentialsSection.tsx).
 * Two blocks, each a list of rows: when or what kind, then the title, who ran
 * it and what it covered. `href` is the certificate link. `parts`
 * holds the courses inside a specialization.
 */
export interface BackgroundPart {
  title: string;
  text: string;
  href: string;
}

export interface BackgroundRow {
  when: string;
  title: string;
  org: string;
  text?: string;
  href?: string;
  parts?: BackgroundPart[];
}

export interface BackgroundBlock {
  id: string;
  label: string;
  rows: BackgroundRow[];
}

export const background: BackgroundBlock[] = [
  {
    id: "experience",
    label: "Experience",
    rows: [
      {
        when: "April 2026",
        title: "Moderator, Inside the Engine Room",
        org: "Industry panel, FAST NUCES Islamabad",
        text: "Moderated two panels with JazzCash and Jazz product managers on building payment products for women and underserved users. I prepared the research brief and the audience questions.",
      },
      {
        when: "2026 cohort",
        title: "EAG Associate",
        org: "Economic Advisory Group",
        text: "Workshops on macroeconomic policy, trade, international economics and structural transformation.",
      },
      {
        when: "June to August 2025",
        title: "AI Research Intern",
        org: "Texinity Technologies, Islamabad",
        text: "Researched how modern AI works, from transformers and embeddings to large language models, with a focus on explainability and dependable use in practice.",
      },
    ],
  },
  {
    id: "learning",
    label: "Education and courses",
    rows: [
      {
        when: "Degree",
        title: "BS Financial Technology",
        org: "FAST NUCES Islamabad",
      },
      {
        when: "Specialization",
        title: "AI in Financial Services: Foundations through Future Trends",
        org: "Saïd Business School, University of Oxford, on Coursera",
        text: "Three Oxford courses that move from how AI works, to how open finance shares data, to how both become services people use. What I took from it: the technology is rarely the hard part. People adopt a service when they understand it, control their data and know who answers when something goes wrong.",
        href: "https://coursera.org/verify/specialization/ON6XDW86WUQ3",
        parts: [
          {
            title: "AI Fundamentals in Financial Services",
            text: "How AI learns from data, and how finance uses it to spot fraud, score credit and serve customers, along with its risks and ethics. For someone with no credit history, the data behind a score matters as much as the model.",
            href: "https://coursera.org/verify/G6NGUEGO5V3G",
          },
          {
            title: "Designing the Future of Finance",
            text: "How open banking grew into open finance, which also covers investments, insurance and pensions. I compared how regions regulate it and studied the APIs and consent that keep customers in control. The capstone was an inclusive open finance strategy for a fictional country, a question Pakistan's draft rules raise for real.",
            href: "https://coursera.org/verify/7VDYCBAH22QP",
          },
          {
            title: "Open Data and Intelligent Finance",
            text: "What the UK, India, Brazil and Australia do with open data, and how AI turns it into faster credit and more personal services. It also covered what can go wrong: unequal data, unclear consent, and finance hidden inside other apps. Design and intent decide who gets included.",
            href: "https://coursera.org/verify/W1FNR2PTR0T2",
          },
        ],
      },
      {
        when: "Course",
        title: "ISO 20022 Essentials",
        org: "Alison",
        text: "ISO 20022 gives payment messages one shared structure, so different systems can read the same data. The course covered who governs the standard, how a message goes from a business need to a tested format, and how variants adapt it to local use. Raast and PRISM+ both use it, so it shapes how Pakistan's payment systems connect.",
        href: "https://alison.com/verify/8af8a8a177",
      },
    ],
  },
];
