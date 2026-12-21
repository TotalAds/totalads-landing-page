export type SiteNavLink = {
  kind: "link";
  id: string;
  label: string;
  href: string;
};

export type SiteNavMenuItem = {
  label: string;
  href: string;
  desc?: string;
};

export type SiteNavMenu = {
  kind: "menu";
  id: string;
  label: string;
  items: SiteNavMenuItem[];
  extra?: { heading: string; items: SiteNavMenuItem[] };
};

export type SiteNavEntry = SiteNavLink | SiteNavMenu;

export const coldEmailNavItems: SiteNavMenuItem[] = [
  {
    label: "Cold Email Software",
    href: "/cold-email-software",
    desc: "Full platform with verification and pacing",
  },
  {
    label: "Email Deliverability",
    href: "/email-deliverability",
    desc: "Monitor SPF, DKIM, DMARC and health",
  },
  {
    label: "Cold Email Infrastructure",
    href: "/cold-email-infrastructure",
    desc: "Domains, mailboxes and managed SES",
  },
  {
    label: "AI Email Generator",
    href: "/ai-cold-email-generator",
    desc: "AI-powered cold email writing",
  },
];

export const comparisonNavItems: SiteNavMenuItem[] = [
  { label: "vs Instantly", href: "/vs/instantly" },
  { label: "vs Smartlead", href: "/vs/smartlead" },
  { label: "vs Apollo", href: "/vs/apollo" },
  { label: "vs Lemlist", href: "/vs/lemlist" },
  { label: "vs Mailshake", href: "/vs/mailshake" },
];

export const siteNavEntries: SiteNavEntry[] = [
  { kind: "link", id: "pricing", label: "Pricing", href: "/pricing" },
  {
    kind: "menu",
    id: "cold-email",
    label: "Cold Email",
    items: coldEmailNavItems,
    extra: { heading: "Alternatives", items: comparisonNavItems },
  },
  { kind: "link", id: "blog", label: "Blog", href: "/blog" },
  { kind: "link", id: "services", label: "Services", href: "/services" },
  {
    kind: "link",
    id: "calculator",
    label: "Cost Calculator",
    href: "/savings-calculator",
  },
  { kind: "link", id: "about", label: "About", href: "/about" },
  { kind: "link", id: "contact", label: "Contact", href: "/contact" },
];
