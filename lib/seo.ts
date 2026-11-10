import { generateFaqPageSchema } from "./faqs";

// SEO Configuration for LeadSnipper Landing Page
export const seoConfig = {
  baseUrl:
    process.env.NODE_ENV === "production"
      ? "https://leadsnipper.com"
      : "http://localhost:3001",

  defaultTitle: "LeadSnipper — Cold Email Software for Agencies",
  titleTemplate: "%s | LeadSnipper",
  defaultDescription:
    "LeadSnipper helps outbound agencies manage client cold email. Connect sending accounts, verify leads, and monitor bounce and complaint signals. Start a 14-day trial.",

  defaultOpenGraph: {
    type: "website",
    locale: "en_US",
    url: "https://leadsnipper.com",
    siteName: "LeadSnipper",
    images: [
      {
        url: "https://leadsnipper.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LeadSnipper — cold email software for agencies managing client campaigns",
      },
    ],
  },

  defaultTwitter: {
    handle: "@leadsnipper_",
    site: "@leadsnipper_",
    cardType: "summary_large_image",
  },

  additionalMetaTags: [
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1.0",
    },
    {
      name: "theme-color",
      content: "#eb857a",
    },
    {
      name: "msapplication-TileColor",
      content: "#eb857a",
    },
    {
      name: "apple-mobile-web-app-capable",
      content: "yes",
    },
    {
      name: "apple-mobile-web-app-status-bar-style",
      content: "default",
    },
    {
      name: "format-detection",
      content: "telephone=no",
    },
  ],

  additionalLinkTags: [
    {
      rel: "icon",
      href: "/favicon.ico",
    },
    {
      rel: "apple-touch-icon",
      href: "/apple-touch-icon.png",
      sizes: "180x180",
    },
    {
      rel: "manifest",
      href: "/manifest.json",
    },
    {
      rel: "canonical",
      href: "https://leadsnipper.com",
    },
  ],
};

export interface PageConfig {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  openGraph?: {
    title: string;
    description: string;
    url: string;
    images?: Array<{
      url: string;
      width: number;
      height: number;
      alt: string;
    }>;
  };
}

export const pageConfigs: Record<string, PageConfig> = {
  home: {
    title: "LeadSnipper — Cold Email Software for Agencies",
    description:
      "Run client cold email with more control. Connect sending accounts, verify leads, set mailbox limits, and monitor bounce and complaint signals. Start a 14-day trial.",
    keywords:
      "cold email software for agencies, client cold email, outbound agency software, mailbox sending limits, email verification, campaign safeguards, bounce monitoring, cold email sequences, Google Workspace cold email, Microsoft 365 cold email",
    canonical: "https://leadsnipper.com",
    openGraph: {
      title: "LeadSnipper — Cold Email Software for Agencies",
      description:
        "Manage client cold email from one place. Connect the inboxes you already use, verify leads, and monitor bounce and complaint signals.",
      url: "https://leadsnipper.com",
      images: [
        {
          url: "https://leadsnipper.com/og-home.jpg",
          width: 1200,
          height: 630,
          alt: "LeadSnipper — cold email software for agencies managing client campaigns",
        },
      ],
    },
  },

  contact: {
    title: "Contact LeadSnipper — Sales, Support & Partnership Inquiries",
    description:
      "Get in touch with the LeadSnipper team for cold email platform support, sales questions, enterprise plans, or partnership opportunities. We respond within 24 hours.",
    keywords:
      "contact LeadSnipper, cold email support, email platform help, LeadSnipper sales, enterprise cold email",
    canonical: "https://leadsnipper.com/contact",
    openGraph: {
      title: "Contact LeadSnipper — Sales, Support & Partnerships",
      description:
        "Reach the LeadSnipper team for support, sales inquiries, or partnership opportunities.",
      url: "https://leadsnipper.com/contact",
    },
  },

  emailDeliverabilityChecker: {
    title: "Free Email Deliverability Checker (SPF, DKIM, DMARC)",
    description:
      "Check if your domain is set up to send email safely. See SPF, DKIM, and DMARC results in seconds, plus simple steps to fix problems.",
    keywords:
      "spf dkim dmarc checker, email deliverability checker free, check email authentication, spf lookup, dmarc validator",
    canonical: "https://leadsnipper.com/tools/email-deliverability-checker",
    openGraph: {
      title: "Free Email Deliverability Checker (SPF, DKIM, DMARC)",
      description:
        "Enter your domain. We check your email setup and tell you what to fix in plain English.",
      url: "https://leadsnipper.com/tools/email-deliverability-checker",
    },
  },

  savingsCalculator: {
    title: "Cold Email Cost Calculator (2026)",
    description:
      "Compare cold email costs side-by-side: Instantly, Smartlead, Lemlist, Mailshake, Apollo vs LeadSnipper, with raw AWS SES for reference. Enter your monthly volume and see exactly how much you save per year.",
    keywords:
      "cold email cost calculator, cold email pricing comparison, Instantly pricing calculator, Smartlead cost comparison, Lemlist pricing, Mailshake pricing, Apollo pricing, LeadSnipper savings calculator, AWS SES pricing calculator, outbound email cost comparison 2026, cold email tool pricing, email outreach cost",
    canonical: "https://leadsnipper.com/savings-calculator",
    openGraph: {
      title:
        "Cold Email Cost Calculator: Smartlead vs Instantly vs LeadSnipper (2026)",
      description:
        "Enter your monthly email volume, pick your current tool, and see your annual savings with LeadSnipper — side by side.",
      url: "https://leadsnipper.com/savings-calculator",
    },
  },

  coldEmailSendingLimitCalculator: {
    title: "Cold Email Sending Limit Calculator",
    description:
      "Find how many cold emails you can safely send each day. Enter your domain age and warmup status to get a simple week-by-week plan.",
    keywords:
      "cold email sending limit calculator, how many cold emails per day, safe sending limit, email warmup schedule, daily send limit calculator, domain sending capacity, cold outreach volume limits, emails per day per domain, how many emails can I send, cold email daily limit, sender reputation calculator",
    canonical: "https://leadsnipper.com/tools/cold-email-sending-limit-calculator",
    openGraph: {
      title:
        "Cold Email Sending Limit Calculator – How Many Emails Per Day?",
      description:
        "Get a safe daily number and a simple week-by-week plan based on your domain age and warmup.",
      url: "https://leadsnipper.com/tools/cold-email-sending-limit-calculator",
    },
  },

  instantlyAlternative: {
    title: "Instantly vs LeadSnipper (2026): Pricing and Features",
    description:
      "Instantly vs LeadSnipper side by side: pricing, mailbox limits, verification and auto-pause, and who each fits.",
    keywords:
      "Instantly vs LeadSnipper, LeadSnipper vs Instantly, is LeadSnipper cheaper than Instantly, switch from Instantly to LeadSnipper, Instantly pricing comparison",
    canonical: "https://leadsnipper.com/vs/instantly",
    openGraph: {
      title: "Instantly vs LeadSnipper (2026): Pricing and Features",
      description:
        "Instantly vs LeadSnipper side by side: pricing, mailbox limits, verification and auto-pause, and who each fits.",
      url: "https://leadsnipper.com/vs/instantly",
    },
  },

  smartleadAlternative: {
    title: "Smartlead vs LeadSnipper (2026): Pricing and Features",
    description:
      "Smartlead vs LeadSnipper side by side: pricing, client workspaces, mailbox limits, verification and auto-pause, and who each one fits.",
    keywords:
      "Smartlead vs LeadSnipper, LeadSnipper vs Smartlead, is LeadSnipper a Smartlead replacement, switch from Smartlead, Smartlead pricing comparison",
    canonical: "https://leadsnipper.com/vs/smartlead",
    openGraph: {
      title: "Smartlead vs LeadSnipper (2026): Pricing and Features",
      description:
        "Smartlead vs LeadSnipper side by side: pricing, client workspaces, mailbox limits, verification and auto-pause, and who each one fits.",
      url: "https://leadsnipper.com/vs/smartlead",
    },
  },

  blog: {
    title:
      "Cold Email Blog — Deliverability, Comparisons & Outbound Strategy",
    description:
      "Learn cold email best practices, compare tools like Lemlist, Smartlead, Mailshake and Apollo alternatives, and master email deliverability. Practical guides from the LeadSnipper team.",
    keywords:
      "cold email blog, lemlist alternatives, smartlead alternatives, mailshake alternatives, apollo alternative cold email, amazon ses pricing 2026, email deliverability tips, cold outreach guide, email warmup guide, domain reputation blog, cold email best practices, outbound email strategy, own vs shared sending infrastructure guide, email verification tips",
    canonical: "https://leadsnipper.com/blog",
    openGraph: {
      title: "LeadSnipper Blog — Cold Email Guides, Tool Comparisons & Deliverability",
      description:
        "Practical cold email guides, tool comparisons (Lemlist, Smartlead, Mailshake), deliverability strategies, and outbound tips from the LeadSnipper team.",
      url: "https://leadsnipper.com/blog",
    },
  },

  privacy: {
    title: "Privacy Policy — LeadSnipper & SocialSnipper",
    description:
      "Privacy policy for LeadSnipper email outreach, SocialSnipper LinkedIn tools, and Razorpay billing. GDPR and DPDP aligned.",
    keywords:
      "privacy policy, data protection, GDPR, LeadSnipper, SocialSnipper",
    canonical: "https://leadsnipper.com/privacy-policy",
  },

  readreuseCalculatorPrivacy: {
    title: "Privacy Policy — Readreuse Calculator",
    description:
      "Privacy policy for the Readreuse Calculator Android app (com.readreusecalculator), developed by Mohd Rehan Qureshi. No personal data collected or shared.",
    keywords:
      "Readreuse Calculator privacy policy, com.readreusecalculator, Mohd Rehan Qureshi",
    canonical:
      "https://leadsnipper.com/legal/readreuse-calculator-privacy",
  },

  terms: {
    title: "Terms of Service — LeadSnipper & SocialSnipper",
    description:
      "Terms for LeadSnipper cold email, SocialSnipper LinkedIn publishing, acceptable use, and subscription payments.",
    keywords:
      "terms of service, LeadSnipper terms, SocialSnipper, legal agreement",
    canonical: "https://leadsnipper.com/terms-of-service",
  },

  refund: {
    title: "Refund Policy — LeadSnipper & SocialSnipper",
    description:
      "Refund policy for LeadSnipper and SocialSnipper subscriptions, credits, and Razorpay payments.",
    keywords:
      "refund policy, billing, LeadSnipper refund, SocialSnipper, Razorpay",
    canonical: "https://leadsnipper.com/refund-policy",
  },

  dataUse: {
    title: "Data Use Policy — LeadSnipper & SocialSnipper",
    description:
      "How we process contact lists, AWS SES email data, LinkedIn API data, and payment information.",
    keywords:
      "data use policy, processor agreement, lead data, LinkedIn API",
    canonical: "https://leadsnipper.com/legal/data-use",
  },

  about: {
    title: "About LeadSnipper — Cold Email Platform for B2B Teams",
    description:
      "LeadSnipper is a deliverability-first cold email platform founded by Rehan Qureshi. Meet the team building outbound infrastructure you own — not a Maps scraper named Leads-Sniper.",
    keywords:
      "about LeadSnipper, LeadSnipper team, cold email company, deliverability-first cold email, B2B outreach platform, founder Rehan Qureshi",
    canonical: "https://leadsnipper.com/about",
    openGraph: {
      title: "About LeadSnipper — Cold Email Platform for B2B Teams",
      description:
        "Meet the team building deliverability-first cold email on infrastructure you own.",
      url: "https://leadsnipper.com/about",
    },
  },

  pricing: {
    title: "Pricing — Three Paid Plans, Dual INR/USD",
    description:
      "LeadSnipper pricing: Starter ₹999/mo ($19), Growth ₹2,499/mo ($49), Scale ₹5,999/mo ($119). No free plan; 14-day trial with 1,000 emails, no card. AppSumo lifetime deal available.",
    keywords:
      "LeadSnipper pricing, cold email pricing, email outreach cost, AWS SES pricing plan, cold email platform price, mailbox limits, dual currency pricing",
    canonical: "https://leadsnipper.com/pricing",
    openGraph: {
      title: "LeadSnipper Pricing — Three Plans, Dual INR/USD",
      description:
        "Pick a plan that scales with your outreach. Starter ₹999/mo ($19), Growth ₹2,499/mo ($49), Scale ₹5,999/mo ($119).",
      url: "https://leadsnipper.com/pricing",
    },
  },

  leadhub: {
    title:
      "LeadHub by LeadSnipper — Lead Research and Enrichment for Cold Outreach",
    description:
      "Find the right person and the real reason to write. LeadHub researches companies, verifies emails, and only charges when it finds what you asked for.",
    keywords:
      "lead enrichment, B2B lead research, find hiring manager, sales intelligence India, AI lead research",
    canonical: "https://leadhub.leadsnipper.com",
    openGraph: {
      title:
        "LeadHub by LeadSnipper — Lead Research and Enrichment for Cold Outreach",
      description:
        "Find the right person and the real reason to write. LeadHub researches companies, verifies emails, and only charges when it finds what you asked for.",
      url: "https://leadhub.leadsnipper.com",
    },
  },

  leadsnipper: {
    title: "Email-Only Cold Email Software for Agencies",
    description:
      "Send 10,000+ cold emails without killing your domain reputation. Connect your mailboxes, keep each client in its own workspace, verify leads with your Reoon key, set mailbox caps and auto-pause on bounces. 14-day trial.",
    keywords:
      "LeadSnipper product, cold email platform, client workspaces, mailbox rotation, domain health, email verification, cold email campaigns, deliverability pacing",
    canonical: "https://leadsnipper.com/products/leadsnipper",
    openGraph: {
      title: "LeadSnipper — Cold Email Software for Agencies",
      description:
        "Email-only cold email with client workspaces, Reoon verification before send, mailbox caps, pacing, auto-pause and campaign analytics.",
      url: "https://leadsnipper.com/products/leadsnipper",
    },
  },

  socialsnipper: {
    title: "SocialSnipper — LinkedIn Scheduler & AI Content Tool",
    description:
      "Stay visible on LinkedIn without the daily grind. Schedule posts, research trending topics, and let AI help you write — so your emails land and your profile compounds. Join the waitlist free.",
    keywords:
      "SocialSnipper, LinkedIn scheduler, LinkedIn content tool, AI LinkedIn posts, social media automation, LinkedIn publishing, B2B social media",
    canonical: "https://leadsnipper.com/products/socialsnipper",
    openGraph: {
      title: "SocialSnipper — LinkedIn Scheduler & AI Content Tool",
      description:
        "AI-assisted LinkedIn content creation, post scheduling, and topic research for B2B founders and sales teams.",
      url: "https://leadsnipper.com/products/socialsnipper",
    },
  },

  coldEmailSoftware: {
    title: "Cold Email Software for Agencies",
    description:
      "LeadSnipper is cold email software for agencies. Connect your mailboxes, verify leads with your own Reoon key, set per-mailbox limits, and auto-pause on bounce or complaint spikes. Start a 14-day trial.",
    keywords:
      "cold email software, cold email automation software, best cold email software 2026, cold email outreach software, bulk cold email software, cold email platform, cold email sender, cold email tool",
    canonical: "https://leadsnipper.com/cold-email-software",
    openGraph: {
      title: "Cold Email Software — Send at Scale Without Hitting Spam",
      description:
        "Automate email-only cold outreach with client workspaces, Reoon verification before send, mailbox caps, pacing and bounce/complaint auto-pause.",
      url: "https://leadsnipper.com/cold-email-software",
    },
  },

  emailWarmup: {
    title: "Domain Reputation & Pacing for Cold Email",
    description:
      "LeadSnipper protects inbox placement with DNS authentication, Reoon verification, daily caps, paced sending, and auto-pause — not shared warmup networks. Start a 14-day trial.",
    keywords:
      "email deliverability pacing, domain reputation cold email, sender reputation protection, cold email daily caps, inbox placement, email bounce auto-pause, domain health monitoring",
    canonical: "https://leadsnipper.com/email-warmup",
    openGraph: {
      title: "Domain Reputation & Pacing — Without Artificial Warmup Pools",
      description:
        "Protect sender reputation with verification, pacing, and deliverability guardrails — not shared warmup pools.",
      url: "https://leadsnipper.com/email-warmup",
    },
  },

  emailDeliverability: {
    title: "Email Deliverability Tool for Better Inbox Placement",
    description:
      "Monitor SPF, DKIM, DMARC, bounce rates, and complaint signals in one dashboard. LeadSnipper's email deliverability tool helps you fix issues before they hurt campaigns. Start a 14-day trial.",
    keywords:
      "email deliverability tool, inbox placement tool, email deliverability software, domain health monitoring, SPF DKIM DMARC checker, cold email deliverability, sender reputation tool",
    canonical: "https://leadsnipper.com/email-deliverability",
    openGraph: {
      title: "Email Deliverability Tool — Monitor & Fix Inbox Placement",
      description:
        "Real-time domain health dashboard with DNS checks, bounce tracking, and deliverability alerts.",
      url: "https://leadsnipper.com/email-deliverability",
    },
  },

  coldEmailInfrastructure: {
    title: "Cold Email Infrastructure & Managed SES",
    description:
      "Set up cold email infrastructure you control: your own domains and mailboxes, Google Workspace setup, and a Managed AWS SES service or custom SES connection on request. Verification, caps and auto-pause built in. 14-day trial.",
    keywords:
      "cold email infrastructure, managed AWS SES cold email, AWS SES cold email, cold email sending infrastructure, dedicated email infrastructure, cold email platform infrastructure",
    canonical: "https://leadsnipper.com/cold-email-infrastructure",
    openGraph: {
      title: "Cold Email Infrastructure — Domains, Mailboxes and Managed SES",
      description:
        "Your domains and mailboxes, with Managed AWS SES or a custom SES connection on request. Verification, pacing and domain health built in.",
      url: "https://leadsnipper.com/cold-email-infrastructure",
    },
  },

  aiColdEmailGenerator: {
    title: "AI Cold Email Software That Writes & Sends at Scale",
    description:
      "Generate personalized cold email drafts with AI, A/B test subject lines, and send through your connected mailboxes with Reoon verification before send and deliverability pacing. Start a 14-day trial.",
    keywords:
      "AI cold email software, AI cold email generator, AI email writer cold outreach, AI cold email tool, automated cold email AI, AI email copywriting cold outreach",
    canonical: "https://leadsnipper.com/ai-cold-email-generator",
    openGraph: {
      title: "AI Cold Email Software — Write & Send at Scale",
      description:
        "AI-powered cold email generation with deliverability-first sending through your connected mailboxes.",
      url: "https://leadsnipper.com/ai-cold-email-generator",
    },
  },

  apolloAlternative: {
    title: "Apollo vs LeadSnipper for Cold Email (2026)",
    description:
      "Apollo vs LeadSnipper for cold email: Apollo is data-first; LeadSnipper is email-only sending with client workspaces, Reoon verification before send, mailbox caps and auto-pause. 14-day trial.",
    keywords:
      "Apollo alternative, Apollo.io alternative, Apollo competitor cold email, LeadSnipper vs Apollo, cold email software alternative, Apollo pricing alternative",
    canonical: "https://leadsnipper.com/vs/apollo",
    openGraph: {
      title: "Apollo vs LeadSnipper for Cold Email",
      description:
        "Compare LeadSnipper vs Apollo for cold email: lead data, verification, mailbox caps, client workspaces and pricing.",
      url: "https://leadsnipper.com/vs/apollo",
    },
  },

  lemlistAlternative: {
    title: "Lemlist vs LeadSnipper (2026): Pricing and Features",
    description:
      "Lemlist vs LeadSnipper side by side: pricing, channels, mailbox limits, verification and auto-pause, and who each one fits.",
    keywords:
      "Lemlist vs LeadSnipper, LeadSnipper vs Lemlist, is LeadSnipper cheaper than Lemlist, switch from Lemlist, Lemlist pricing comparison",
    canonical: "https://leadsnipper.com/vs/lemlist",
    openGraph: {
      title: "Lemlist vs LeadSnipper (2026): Pricing and Features",
      description:
        "Lemlist vs LeadSnipper side by side: pricing, channels, mailbox limits, verification and auto-pause, and who each one fits.",
      url: "https://leadsnipper.com/vs/lemlist",
    },
  },

  mailshakeAlternative: {
    title: "Mailshake vs LeadSnipper for Cold Email (2026)",
    description:
      "Mailshake vs LeadSnipper side by side: per-user vs per-plan pricing, channels (LeadSnipper is email-only), client workspaces, verification and safeguards.",
    keywords:
      "Mailshake alternative, Mailshake competitor, LeadSnipper vs Mailshake, cold email software alternative, Mailshake pricing alternative, bulk cold email tool",
    canonical: "https://leadsnipper.com/vs/mailshake",
    openGraph: {
      title: "Mailshake Alternative — Scale Cold Email Safely",
      description:
        "LeadSnipper vs Mailshake: pricing, channels, client workspaces, verification and deliverability compared.",
      url: "https://leadsnipper.com/vs/mailshake",
    },
  },
};

// Monthly plan offer used in SoftwareApplication JSON-LD.
function planOffer(name: string, price: string, priceCurrency: "USD" | "INR", description: string) {
  return {
    "@type": "Offer",
    name,
    price,
    priceCurrency,
    url: "https://leadsnipper.com/pricing",
    availability: "https://schema.org/InStock",
    description,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency,
      unitCode: "MON",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
  };
}

/** Stable entity @id — reference this from every page-level node (publisher/author/brand). */
export const ORGANIZATION_ID = "https://leadsnipper.com/#organization";
export const ORGANIZATION_REF = { "@id": ORGANIZATION_ID } as const;

// Schema.org structured data
export const structuredData = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "LeadSnipper",
    url: "https://leadsnipper.com",
    logo: {
      "@type": "ImageObject",
      "@id": "https://leadsnipper.com/#logo",
      url: "https://leadsnipper.com/logo.png",
    },
    image: "https://leadsnipper.com/og-image.jpg",
    description:
      "Cold email software for B2B agencies. Connect sending accounts, verify leads, and monitor bounce and complaint signals from one workspace.",
    foundingDate: "2024",
    // Authoritative entity profiles. Add the Wikidata QID URL and Crunchbase
    // profile here when they exist — do not invent them. A Wikidata sameAs is
    // the strongest cross-language entity anchor for LLMs.
    sameAs: [
      "https://www.linkedin.com/company/leadsnipper",
      "https://x.com/leadsnipper_",
      "https://www.facebook.com/people/Leadsnipper/61590183337984/",
      "https://www.instagram.com/leadsnipper/",
      "https://www.youtube.com/@leadsnipper_official",
      "https://www.g2.com/products/leadsnipper/reviews",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "rehan@leadsnipper.com",
      availableLanguage: "English",
    },
  },

  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://leadsnipper.com/#website",
    name: "LeadSnipper",
    url: "https://leadsnipper.com",
    publisher: ORGANIZATION_REF,
    description:
      "Email-only cold email platform for agencies with client workspaces, Reoon email verification before send, mailbox caps, pacing and bounce/complaint auto-pause.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://leadsnipper.com/blog?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  },

  softwareApplication: {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": "https://leadsnipper.com/#software",
    name: "LeadSnipper",
    alternateName: "LeadSnipper Cold Email Platform",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Cold Email Software",
    operatingSystem: "Web Browser",
    description:
      "Cold email software for agencies. Connect sending accounts, verify leads with Reoon, set mailbox limits, and monitor bounce and complaint signals.",
    url: "https://leadsnipper.com",
    downloadUrl: "https://app.leadsnipper.com/signup?product=leadsnipper",
    softwareVersion: "1.0",
    datePublished: "2024-01-01",
    featureList: [
      "Google Workspace, Microsoft 365, Zoho and SMTP/IMAP mailbox connections",
      "Workspace management with a separate workspace per client",
      "Managed AWS SES add-on service; custom SES connection on request",
      "Reoon email verification before send (bring your own Reoon API key)",
      "Mailbox-level daily limits, sending delays and sender rotation",
      "Bounce and complaint monitoring with automatic campaign pause",
      "Multi-step sequences with spintax",
      "Campaign analytics and reporting",
    ],
    audience: {
      "@type": "Audience",
      audienceType: "B2B founders, sales teams, growth teams, and outbound agencies",
    },
    brand: {
      "@type": "Brand",
      name: "LeadSnipper",
      url: "https://leadsnipper.com",
    },
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    // Monthly list prices from lib/currency.ts PLANS (INR billed in India, USD elsewhere).
    // No aggregateRating: there is no verified review data in this repo.
    offers: [
      {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "19",
        highPrice: "119",
        offerCount: "3",
        url: "https://leadsnipper.com/pricing",
        offers: [
          planOffer("Starter", "19", "USD", "10 sending mailboxes, 3 custom domains and 10,000 emails per month."),
          planOffer("Growth", "49", "USD", "50 sending mailboxes, 10 custom domains and 100,000 emails per month."),
          planOffer("Scale", "119", "USD", "Unlimited sending mailboxes, unlimited custom domains and 500,000 emails per month."),
        ],
      },
      {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "999",
        highPrice: "5999",
        offerCount: "3",
        url: "https://leadsnipper.com/pricing",
        offers: [
          planOffer("Starter", "999", "INR", "10 sending mailboxes, 3 custom domains and 10,000 emails per month."),
          planOffer("Growth", "2499", "INR", "50 sending mailboxes, 10 custom domains and 100,000 emails per month."),
          planOffer("Scale", "5999", "INR", "Unlimited sending mailboxes, unlimited custom domains and 500,000 emails per month."),
        ],
      },
    ],
  },

  product: {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": "https://leadsnipper.com/#product",
    name: "LeadSnipper",
    image: "https://leadsnipper.com/og-image.jpg",
    description:
      "LeadSnipper is email-only cold email software for B2B agencies and outbound teams, built around per-mailbox daily caps, Reoon verification before send, and automatic pause on bounce or complaint spikes. Plans start at $19 (₹999) a month with a 14-day trial.",
    brand: {
      "@type": "Brand",
      name: "LeadSnipper",
    },
    manufacturer: ORGANIZATION_REF,
    category: "Cold Email Software",
    url: "https://leadsnipper.com/products/leadsnipper",
    audience: {
      "@type": "Audience",
      audienceType: "B2B founders, sales teams, growth teams, and outbound agencies",
    },
    offers: [
      {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "19",
        highPrice: "119",
        offerCount: "3",
        url: "https://leadsnipper.com/pricing",
      },
      {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "999",
        highPrice: "5999",
        offerCount: "3",
        url: "https://leadsnipper.com/pricing",
      },
    ],
  },

  faqPage: generateFaqPageSchema(),

  socialSnipperSoftwareApplication: {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SocialSnipper",
    alternateName: "SocialSnipper LinkedIn Content Tool",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Social Media Management Software",
    operatingSystem: "Web Browser",
    description:
      "LinkedIn content scheduler and AI writing assistant for B2B founders and sales teams. Schedule posts, research topics, and stay visible without the daily grind.",
    url: "https://leadsnipper.com/products/socialsnipper",
    softwareVersion: "1.0",
    featureList: [
      "LinkedIn post scheduling and content calendar",
      "AI writing assistant for LinkedIn content",
      "Content research and trending topic discovery",
      "Performance analytics and engagement tracking",
      "Multi-account support for agencies",
      "Best-time posting recommendations",
    ],
    brand: {
      "@type": "Brand",
      name: "SocialSnipper",
      url: "https://leadsnipper.com/products/socialsnipper",
    },
    author: {
      "@type": "Organization",
      name: "LeadSnipper",
      url: "https://leadsnipper.com",
    },
    offers: {
      "@type": "Offer",
      name: "Waitlist",
      price: "0",
      priceCurrency: "INR",
      url: "https://leadsnipper.com/products/socialsnipper",
      availability: "https://schema.org/PreOrder",
      description: "Join the waitlist for early access to SocialSnipper.",
    },
  },
};

export function generateMetaTags(pageKey: keyof typeof pageConfigs) {
  const config = pageConfigs[pageKey];
  const base = seoConfig;

  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    canonical: config.canonical,
    openGraph: {
      ...base.defaultOpenGraph,
      ...config.openGraph,
    },
    twitter: {
      ...base.defaultTwitter,
      title: config.title,
      description: config.description,
    },
  };
}
