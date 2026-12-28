export const siteConfig = {
  name: "Fawad Liaqat",
  title: "Fawad Liaqat \u00B7 Digital Payments and Public Infrastructure",
  description:
    "Pakistan built the rails for digital payments. I study why adoption lags, what global evidence teaches for our demographics, and I explain it in plain language.",
  tagline: "Digital Public Infrastructure \u00B7 Payments \u00B7 Policy",
  oneliner: "Pakistan built the rails. Adoption is the hard part.",
  url: "https://fawad-liaqat.netlify.app/",
  email: "fawadliaqat666@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/fawad-liaqat/",
    github: "https://github.com/fawad-liaqat",
  },
  hero: {
    label: "Overview",
    headline: "Pakistan built the rails. Adoption is the hard part.",
    sub: "The rails are the shared systems that prove who you are, move your money and share your data with your consent. I follow how they work for the people using them, where they break, and what could fix them.",
    status: "Islamabad. Open to product roles in open banking and embedded finance.",
    primaryCta: "See the work",
    secondaryCta: "Where to start",
  },
  connect: {
    intro:
      "Open to conversations about digital payments, public infrastructure and policy, and to roles in strategy, research and programme delivery, product roles in open banking and embedded finance, and short term technical assistance. I welcome feedback and other views.",
  },
  about: {
    intro:
      "Pakistan has built much of its digital public infrastructure. Raast moves money in real time, NADRA anchors identity, and the State Bank has published draft open banking regulations. My interest is in what happens next: whether people and businesses actually use these systems, and why many still do not.",
    standard:
      "I also want this to be understood outside finance. Adoption depends on design, cost, trust and whether people know what a tool does for them, so each part of the series opens with a short answer in plain language. Every figure traces to a source or states its assumption.",
    pillars: [
      {
        title: "Infrastructure as one system",
        desc: "Identity, payments and data sharing work as a stack. I look at how the layers depend on each other, and where Pakistan's stack is strong, partial or missing.",
      },
      {
        title: "Inclusion first",
        desc: "A working rail is not the same as a used one. I study who is left out, starting with the gap between women and men, and what stands in the way: cost, trust, acceptance, design and financial literacy.",
      },
      {
        title: "Global evidence, local fit",
        desc: "India's UPI, Brazil's Pix and other cases are useful only when read against Pakistan's own demographics and institutions.",
      },
      {
        title: "Customer protection and experience",
        desc: "People use what is safe, affordable and easy to understand. That means clear consent, recourse when something goes wrong, and a customer experience that makes sense to someone new to digital money.",
      },
    ],
  },
  networkNodes: [
    { id: "SBP", x: 0.5, y: 0.45, r: 22, color: "#C840E9" },
    { id: "Raast", x: 0.5, y: 0.25, r: 18, color: "#7B61FF" },
    { id: "1LINK", x: 0.3, y: 0.3, r: 14, color: "#FF6B9D" },
    { id: "JazzCash", x: 0.2, y: 0.5, r: 12, color: "#C840E9" },
    { id: "Easypaisa", x: 0.15, y: 0.7, r: 12, color: "#C840E9" },
    { id: "Alfalah", x: 0.35, y: 0.65, r: 11, color: "#7B61FF" },
    { id: "HBL", x: 0.65, y: 0.65, r: 11, color: "#7B61FF" },
    { id: "MCB", x: 0.8, y: 0.5, r: 11, color: "#7B61FF" },
    { id: "UBL", x: 0.85, y: 0.7, r: 11, color: "#7B61FF" },
    { id: "NADRA", x: 0.7, y: 0.3, r: 15, color: "#FF6B9D" },
    { id: "NTC", x: 0.75, y: 0.15, r: 10, color: "#A8A3B8" },
    { id: "Karandaaz", x: 0.35, y: 0.15, r: 10, color: "#00FF88" },
    { id: "PTA", x: 0.2, y: 0.2, r: 12, color: "#FF6B9D" },
    { id: "SECP", x: 0.6, y: 0.82, r: 12, color: "#FF6B9D" },
  ],
  networkEdges: [
    ["SBP", "Raast"],
    ["SBP", "1LINK"],
    ["SBP", "NADRA"],
    ["SBP", "SECP"],
    ["SBP", "PTA"],
    ["Raast", "JazzCash"],
    ["Raast", "Easypaisa"],
    ["Raast", "Alfalah"],
    ["Raast", "HBL"],
    ["Raast", "MCB"],
    ["Raast", "UBL"],
    ["1LINK", "JazzCash"],
    ["1LINK", "Alfalah"],
    ["NADRA", "NTC"],
    ["NADRA", "Raast"],
    ["PTA", "NTC"],
    ["Karandaaz", "SBP"],
    ["SECP", "Alfalah"],
  ],
} as const;
