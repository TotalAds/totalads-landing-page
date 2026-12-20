export interface IndustryConfig {
  slug: string;
  name: string;
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  headline: string;
  subheadline: string;
  lastUpdated: string;
  challenges: string[];
  sampleSequence: Array<{ subject: string; body: string }>;
  deliverabilityTips: string[];
  faqs: Array<{ question: string; answer: string }>;
  ctaHeadline: string;
  ctaDescription: string;
}

const baseUrl = "https://leadsnipper.com";

function createIndustry(
  slug: string,
  name: string,
  headline: string,
  subheadline: string,
  challenges: string[],
  sampleSequence: Array<{ subject: string; body: string }>,
  deliverabilityTips: string[],
  faqs: Array<{ question: string; answer: string }>
): IndustryConfig {
  return {
    slug,
    name,
    lastUpdated: "2026-12-20",
    title:
      slug === "recruiters"
        ? "Cold Email for Recruiters Selling to Clients | LeadSnipper"
        : slug === "agencies"
          ? "Cold Email for Agencies Managing Client Campaigns | LeadSnipper"
          : `Cold Email for Agencies Selling to ${name} | LeadSnipper`,
    description:
      slug === "recruiters"
        ? "Recruiters selling to clients abroad use LeadSnipper to verify every list, limit every mailbox, and pause when bounces climb. Clients, not candidates. Start a 14-day trial."
        : slug === "agencies"
          ? "Agencies selling to clients abroad use LeadSnipper to verify every list, limit every mailbox, and pause when bounces climb. Separate workspace per client. Start a 14-day trial."
          : `Agencies and recruiters selling to ${name.toLowerCase()} clients abroad use LeadSnipper to verify every list, limit every mailbox, and pause when bounces climb. Start a 14-day trial.`,
    keywords: `cold email for ${slug}, cold email ${name.toLowerCase()}, agencies selling to ${name.toLowerCase()}, recruiter client outreach, mailbox caps, bounce auto-pause`,
    canonical: `${baseUrl}/cold-email-for/${slug}`,
    headline,
    subheadline,
    challenges,
    sampleSequence,
    deliverabilityTips,
    faqs,
    ctaHeadline:
      slug === "recruiters"
        ? "Send recruiter client campaigns with a safety net"
        : slug === "agencies"
          ? "Send agency client campaigns with a safety net"
          : `Send campaigns to ${name.toLowerCase()} clients with a safety net`,
    ctaDescription: `Verify the list, limit every mailbox, and pause when bounces climb. Start a 14-day trial.`,
  };
}

export const industries: IndustryConfig[] = [
  createIndustry(
    "saas",
    "SaaS",
    "Cold email for agencies and recruiters selling to SaaS clients abroad",
    "If you sell agency or recruiting services to SaaS companies abroad, LeadSnipper helps you verify the list, limit every mailbox, and pause a campaign when bounces or complaints climb.",
    [
      "SaaS inboxes are crowded, so unverified lists bounce fast",
      "Several client campaigns mean you need separate domains and sender rotation",
      "High-volume outreach can burn a client domain without mailbox caps",
      "SaaS buyers ignore generic blasts — client lists still need verification and pacing",
    ],
    [
      {
        subject: "Quick question about {{company}}'s outbound stack",
        body: "Hi {{first_name}},\n\nI noticed {{company}} is scaling its sales team. Most SaaS teams we work with struggle with cold email deliverability once they pass 500 sends/day.\n\nWe built LeadSnipper so agencies can cap, verify and pace every mailbox. Would a 15-min call on how other SaaS companies handle this be useful?",
      },
      {
        subject: "Re: outbound at {{company}}",
        body: "Hi {{first_name}},\n\nFollowing up — we help agencies selling to SaaS companies verify lists and cap mailboxes before campaigns launch.\n\nHappy to share the playbook if relevant.",
      },
    ],
    [
      "Give each SaaS client a separate workspace and its own sending domains",
      "Verify every lead with Reoon before uploading — SaaS lists decay fast",
      "Warm new domains slowly; LeadSnipper has no warm-up pool, so keep daily caps low",
      "Keep daily send volume under 50 per domain until reputation is established",
    ],
    [
      {
        question: "How many cold emails can an agency send per day for a SaaS client?",
        answer:
          "Start with 30-50 emails per domain per day. Scale gradually based on bounce rates. With multiple domains, agencies can reach higher volume without dumping it onto one client mailbox.",
      },
      {
        question: "Should agencies selling to SaaS clients use shared or dedicated email infrastructure?",
        answer:
          "Use the client's own domains and mailboxes so reputation stays with that client. If you need a dedicated IP, the Managed AWS SES add-on covers dedicated IP setup, or we can set up a custom SES connection on request. Either way, verify lists and keep daily caps low while volume ramps.",
      },
    ]
  ),
  createIndustry(
    "recruiters",
    "Recruiters",
    "Cold email for recruiters selling to clients, not candidates",
    "LeadSnipper is for recruiters selling recruiting services to clients abroad. Upload open roles, verify the company list, limit every mailbox, and pause when bounces climb.",
    [
      "Hiring-manager lists from old exports bounce and burn a desk's domain",
      "Client outreach looks templated if every role uses the same first line",
      "Several clients on one desk need separate mailboxes and workspaces",
      "Candidate blasts and client outreach are different jobs — mix them and reputation suffers",
    ],
    [
      {
        subject: "Open {{role}} roles at {{company}}",
        body: "Hi {{first_name}},\n\nI saw {{company}} is hiring a {{role}}. We help teams fill {{skill}} roles without a six-week search.\n\nWould a short call this week be useful?",
      },
    ],
    [
      "Verify hiring-manager emails before sending — stale company lists cause bounces",
      "Write client outreach around the open role, not a generic 'quick question'",
      "Keep candidate sourcing in a separate tool; LeadSnipper is for selling to clients",
      "Cap each recruiter mailbox and pause the campaign if bounces climb",
    ],
    [
      {
        question: "Is LeadSnipper for candidate outreach?",
        answer:
          "No. LeadSnipper is for recruiters selling to clients: hiring managers and company buyers. Candidate mass mail is a different workflow and burns domains faster.",
      },
      {
        question: "Can recruiters send client outreach without getting blocked?",
        answer:
          "Yes, with verification, pacing, and mailbox caps. Verify every client email, keep daily volume modest, and pause the campaign if bounce or complaint rates climb. LeadSnipper does not include a warm-up pool.",
      },
    ]
  ),
  createIndustry(
    "real-estate",
    "Real Estate",
    "Cold email for agencies and recruiters selling to real estate clients",
    "If your agency or recruiting desk sells to real estate firms abroad, LeadSnipper helps you verify the list, limit every mailbox, and pause when bounces climb.",
    [
      "Local and international lists often mix catch-all addresses",
      "Property-owner exports go stale quickly and spike bounce rates",
      "Several real estate clients need separate domains and workspaces",
      "Compliance still requires accurate sender info and an opt-out",
    ],
    [
      {
        subject: "Quick question about hiring and pipeline at {{company}}",
        body: "Hi {{first_name}},\n\nI work with real estate teams that need a steadier pipeline without burning sender domains. I noticed {{company}} and wanted to see if a brief conversation would help.\n\nHappy to share how similar firms keep lists verified.",
      },
    ],
    [
      "Verify client emails — many real estate lists contain catch-all domains",
      "Give each client a separate workspace and sending domain",
      "Keep volume low initially — 20-30 emails per domain per day",
      "Include a clear opt-out and physical address for compliance",
    ],
    [
      {
        question: "Is cold email legal when selling to real estate firms?",
        answer:
          "B2B cold email is legal in most jurisdictions when you include accurate sender info, a physical address, and an unsubscribe option. Always check local regulations and CAN-SPAM requirements.",
      },
    ]
  ),
  createIndustry(
    "agencies",
    "Agencies",
    "Cold email for agencies managing multiple client campaigns",
    "Agencies selling to clients abroad need cold email that scales across clients without one client's sending hurting another's. LeadSnipper verifies every list, limits every mailbox, and pauses when bounces climb. Each client gets a separate workspace. It is email only and does not offer white-label.",
    [
      "Managing deliverability across multiple client domains",
      "Client reporting requires professional analytics and PDF exports",
      "Mixing clients' mailboxes and lists in one place makes one bad campaign everyone's problem",
      "Verification costs add up across multiple client lists",
    ],
    [
      {
        subject: "Outbound idea for {{company}}",
        body: "Hi {{first_name}},\n\nWe help B2B companies book meetings through cold email. I noticed {{company}} is hiring SDRs — we might be able to accelerate pipeline while you build the team.\n\nWorth a 15-min call?",
      },
    ],
    [
      "Give each client a separate workspace and its own domains — never share sending reputation",
      "Export PDF reports monthly for client transparency",
      "Verify all client lists before launch — one bad upload affects the domain",
      "Set daily pacing limits per mailbox and pause if bounces climb",
    ],
    [
      {
        question: "Can agencies use LeadSnipper for multiple clients?",
        answer:
          "Yes. LeadSnipper has workspace management, so each client gets a separate workspace with its own domains and mailboxes, daily caps, pacing, and campaign analytics with PDF export on eligible plans. Growth includes 50 mailboxes and 10 custom domains; Scale has unlimited mailboxes and domains.",
      },
      {
        question: "Does LeadSnipper offer white-label for agencies?",
        answer:
          "No. LeadSnipper does not offer white-label. Agencies get separate client workspaces and PDF campaign exports on eligible plans, under the LeadSnipper brand.",
      },
      {
        question: "Does LeadSnipper support LinkedIn steps for agency campaigns?",
        answer:
          "No. LeadSnipper is email only. If your agency runs LinkedIn steps, use a separate LinkedIn tool or a multichannel platform such as lemlist or Reply.io alongside or instead of LeadSnipper.",
      },
    ]
  ),
  createIndustry(
    "consultants",
    "Consultants",
    "Cold email for agencies and recruiters selling to consulting firms",
    "If your agency or recruiting desk sells to consulting firms or fractional executives abroad, LeadSnipper helps you verify the list, limit every mailbox, and pause when bounces climb. Plans start at $19 (₹999) a month after a 14-day trial.",
    [
      "Consulting inboxes punish unverified, catch-all lists",
      "A burned sending domain hurts every client on the desk",
      "Small, high-value lists still need verification before send",
      "Professional outreach still needs mailbox caps and a pause rule",
    ],
    [
      {
        subject: "Thought on {{company}}'s {{challenge_area}}",
        body: "Hi {{first_name}},\n\nI help {{industry}} firms with {{service}}. I noticed {{company}} recently {{trigger_event}} and thought there might be a fit.\n\nOpen to a brief call?",
      },
    ],
    [
      "Give each consulting client its own sending domain",
      "Keep volume modest while a domain is new",
      "Verify every contact — small lists mean every bounce hurts reputation",
      "Pause the campaign if bounce or complaint rates climb",
    ],
    [
      {
        question: "What's the best cold email setup for an agency selling to consultants?",
        answer:
          "LeadSnipper's 14-day trial and Starter plan (₹999/mo or $19/mo) give agencies and recruiters mailbox caps, Reoon verification before send, and a pause when bounces climb, without enterprise pricing.",
      },
    ]
  ),
  createIndustry(
    "b2b-startups",
    "B2B Startups",
    "Cold email for agencies and recruiters selling to B2B startups",
    "If you sell agency or recruiting services to startups abroad, LeadSnipper helps you verify the list, limit every mailbox, and pause a campaign before a client domain is burned.",
    [
      "Startup lists from scrapes bounce and damage reputation fast",
      "Several startup clients cannot share one sending workspace",
      "Founders watch domain health closely, so a bounce spike is visible",
      "You still need mailbox caps — LeadSnipper has no warm-up pool",
    ],
    [
      {
        subject: "Quick idea for {{company}}",
        body: "Hi {{first_name}},\n\nWe're helping {{target_audience}} teams keep cold email from burning their only domain. {{company}} looks like a fit because {{reason}}.\n\nWould a 10-min call be useful?",
      },
    ],
    [
      "Never mix startup clients in one workspace",
      "Start with 10-20 emails/day per mailbox and ramp slowly",
      "Verify every lead before sending — startup lists are often scraped and stale",
      "Pause the campaign if bounce or complaint rates climb",
    ],
    [
      {
        question: "When should an agency start cold email for a startup client?",
        answer:
          "Once the client has a clear ICP and offer, and the list is verified. Start with 50-100 verified contacts, test messaging, then scale volume gradually. LeadSnipper's 14-day trial lets you validate the workflow before committing.",
      },
    ]
  ),
  createIndustry(
    "fintech",
    "Fintech",
    "Cold email for agencies and recruiters selling to fintech clients",
    "Fintech client outreach needs careful lists and controlled sending. Agencies and recruiters selling to fintech firms abroad use LeadSnipper to verify every list, limit every mailbox, and pause when bounces climb.",
    [
      "Compliance requirements limit messaging and targeting options",
      "Financial services emails face stricter spam filtering",
      "Role-based fintech lists bounce and raise complaint risk",
      "One client's domain reputation cannot be mixed with another's",
    ],
    [
      {
        subject: "{{company}} + {{product_category}} efficiency",
        body: "Hi {{first_name}},\n\nWe help {{target_segment}} reduce {{pain_point}} by {{value_prop}}. Given {{company}}'s focus on {{area}}, I thought this might be relevant.\n\nHappy to share a brief overview if useful.",
      },
    ],
    [
      "Give each fintech client a dedicated outreach domain",
      "Avoid financial claims or guarantees in subject lines",
      "Verify all contacts — fintech lists from data providers often contain role-based emails",
      "Monitor complaint rates closely and pause if they climb",
    ],
    [
      {
        question: "Can agencies send cold email to fintech companies safely?",
        answer:
          "Yes, with proper compliance (CAN-SPAM, GDPR where applicable), verified lists, and dedicated sending infrastructure. LeadSnipper pauses a campaign when bounce or complaint rates climb. It does not guarantee inbox placement.",
      },
    ]
  ),
  createIndustry(
    "healthcare",
    "Healthcare",
    "Cold email for agencies and recruiters selling to healthcare clients",
    "Healthcare client outreach demands careful targeting. Agencies and recruiters selling to healthtech and healthcare firms abroad use LeadSnipper to verify lists, limit mailboxes, and pause when bounces climb.",
    [
      "HIPAA and privacy considerations limit data usage",
      "Healthcare inboxes have aggressive spam filtering",
      "Decision-makers are hard to reach, so stale lists waste the domain",
      "Never mix patient data with B2B client outreach",
    ],
    [
      {
        subject: "Improving {{process}} at {{organization}}",
        body: "Hi {{first_name}},\n\nWe work with {{organization_type}} organizations to {{value_prop}}. I noticed {{organization}} is focused on {{initiative}} and thought there might be a fit.\n\nWould a brief call make sense?",
      },
    ],
    [
      "Never include patient data or PHI in cold emails",
      "Verify contacts against role-based and organizational emails",
      "Use a professional tone and keep mailbox volume modest",
      "Pause the campaign if bounce or complaint rates climb",
    ],
    [
      {
        question: "Is cold email allowed when selling to healthcare decision-makers?",
        answer:
          "B2B cold email to healthcare decision-makers is generally permitted under CAN-SPAM when properly formatted. Never include PHI. Always verify you're contacting business emails, not patients.",
      },
    ]
  ),
];

export function getIndustry(slug: string): IndustryConfig | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((i) => i.slug);
}
