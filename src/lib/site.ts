export const siteConfig = {
  name: "Construction to Digital",
  shortName: "C2D",
  domain: "constructiontodigital.com",
  url: "https://constructiontodigital.com",
  contactEmail: "jarvisstone@agentmail.to",
  location: {
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    addressCountry: "US",
  },
  description:
    "Construction software and AI agents for roofing takeoffs, plan revisions, supplier pricing, crew scheduling, billing and job commissions.",
  tagline: "Physical work. Digital leverage.",
  primaryCta: "Request a demo",
  secondaryCta: "Explore solutions",
} as const;

export const navigation = [
  { label: "Solutions", href: "/#solutions" },
  { label: "How it works", href: "/#approach" },
  { label: "Build process", href: "/#process" },
  { label: "About", href: "/about" },
] as const;

export function inquiryMailto(name: string, intent: "demo" | "preview" = "demo") {
  const subject = `${name} ${intent} request`;
  const body = intent === "preview"
    ? `I’m interested in a private preview of ${name}.\n\nPreferred platform:\n\nBest way to reach me:\n`
    : "Company:\n\nCurrent tools:\n\nWorkflow I want to improve:\n\nBest way to reach me:\n";
  return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const demoMailto = inquiryMailto(siteConfig.name);
