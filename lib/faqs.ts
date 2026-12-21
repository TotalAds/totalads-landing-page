export interface FAQItem {
  question: string;
  answer: string;
}

export const homepageFaqs: FAQItem[] = [
  {
    question: "Can I use LeadSnipper alongside LinkedIn outreach?",
    answer: "Yes. Keep prospect research and LinkedIn conversations on LinkedIn. Import your qualified business contacts and use LeadSnipper for the email sequence. It does not send LinkedIn messages.",
  },
  {
    question: "Can I monitor campaigns running in other cold email tools?",
    answer: "Monitoring covers connected sending accounts and campaigns running in LeadSnipper. It does not track campaigns inside Instantly or Smartlead.",
  },
  {
    question: "Who is LeadSnipper for?",
    answer:
      "Indian web development, SEO and marketing agencies use these workflows to pitch overseas buyers or manage email outreach for clients.",
  },
  {
    question: "Can I use the inboxes I already have?",
    answer:
      "Yes. LeadSnipper supports Google Workspace, Microsoft 365/Outlook, Zoho and custom SMTP/IMAP accounts.",
  },
  {
    question: "Does LeadSnipper guarantee inbox placement?",
    answer:
      "No. Verification, per-mailbox limits and monitoring lower your risk, but no tool can honestly guarantee the inbox.",
  },
  {
    question: "How does it protect sender reputation?",
    answer:
      "It flags risky addresses before sending, lets you cap and pace each mailbox, and pauses a campaign when your bounce or complaint limits are reached. The pause stays until you acknowledge it.",
  },
  {
    question: "Does LeadSnipper find leads for me?",
    answer:
      "Bring your own prospect list in CSV or Excel format. LeadSnipper helps you verify addresses, personalize your emails and manage follow-ups.",
  },
  {
    question: "Can I share campaign reports with clients?",
    answer:
      "Yes. You can export PDF campaign reports on eligible plans.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes, 14 days, no credit card required.",
  },
];

export const productFaqs: FAQItem[] = [
  {
    question: "Can I use the inboxes I already have?",
    answer:
      "Yes. LeadSnipper supports Google Workspace, Microsoft 365/Outlook, Zoho, and custom SMTP/IMAP sending accounts.",
  },
  {
    question: "Does LeadSnipper guarantee inbox placement?",
    answer:
      "No. Inbox placement depends on many factors, including sender configuration, list quality, email content, sending practices, and receiving-provider decisions. LeadSnipper provides verification, sending controls, monitoring, and safeguards to help you manage your outbound process.",
  },
  {
    question: "How does LeadSnipper help protect sender reputation?",
    answer:
      "It offers email verification, sender health checks, mailbox-level sending controls, pacing, bounce and complaint monitoring, and automatic campaign pauses when risk thresholds are reached. A paused campaign stays paused until you acknowledge it.",
  },
  {
    question: "Does LeadSnipper include automatic email warm-up?",
    answer:
      "LeadSnipper does not use artificial warm-up pools. It focuses on sender health checks, verification, controlled sending, monitoring, and campaign safeguards.",
  },
  {
    question: "Does LeadSnipper find leads for me?",
    answer:
      "No. LeadSnipper focuses on managing and executing outbound campaigns. You bring your own leads.",
  },
  {
    question: "Can I share campaign reports with clients?",
    answer:
      "Campaign analytics are available, and PDF campaign exports are included on eligible plans. Check your selected plan's feature list before subscribing.",
  },
  {
    question: "Does LeadSnipper support client workspaces or white-label?",
    answer:
      "LeadSnipper has workspace management, so agencies and recruiters can keep each client in a separate workspace. It does not offer white-label. LeadSnipper is email only, with no LinkedIn steps.",
  },
  {
    question: "Can you help us set up our outbound system?",
    answer:
      "Yes. LeadSnipper also offers outbound setup and campaign management services. Contact us to discuss the scope of support you need.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. LeadSnipper offers a 14-day trial with 1,000 emails, 2 sending mailboxes, and 1 custom domain. The trial does not include the developer API, Google Sheets sync, PDF export, or webhooks. Check the current trial terms before starting.",
  },
];

// Pricing-page FAQ. Every figure comes from lib/currency.ts PLANS, pages/pricing.tsx,
// components/sections/AppSumoDealSection.tsx and homepageFaqs (trial terms).
export const pricingFaqs: FAQItem[] = [
  {
    question: "How much does LeadSnipper cost?",
    answer:
      "Starter is $19 (₹999) a month for 10 sending mailboxes, 3 custom domains and 10,000 emails a month. Growth is $49 (₹2,499) a month for 50 mailboxes, 10 custom domains and 100,000 emails. Scale is $119 (₹5,999) a month for unlimited sending mailboxes, unlimited custom domains and 500,000 emails. Visitors in India are billed in INR; everyone else sees USD.",
  },
  {
    question: "Does LeadSnipper have a free plan or a free trial?",
    answer:
      "There is no free plan. There is a 14-day trial with 1,000 emails, 2 sending mailboxes and 1 custom domain, and no card is required. The trial does not include the developer API, Google Sheets sync, PDF export or webhooks.",
  },
  {
    question: "Is email verification included in the price?",
    answer:
      "LeadSnipper runs Reoon email verification before send, but you bring your own Reoon account and API key. Reoon bills its verification credits separately; they are not bundled into LeadSnipper plans.",
  },
  {
    question: "Does LeadSnipper include email warm-up?",
    answer:
      "No. LeadSnipper does not include a warm-up feature or warm-up pools. It protects sender reputation with mailbox-level daily limits, pacing, verification before send, and an automatic campaign pause when bounce or complaint thresholds are reached.",
  },
  {
    question: "Is there a LeadSnipper lifetime deal?",
    answer:
      "Yes. LeadSnipper is on AppSumo as a one-time purchase: Starter $39 (10,000 emails a month), Growth $79 (50,000 emails a month) and Scale $159 (150,000 emails a month), with AppSumo's 60-day refund window.",
  },
  {
    question: "What does Managed AWS SES cost?",
    answer:
      "Managed SES is an add-on to any paid plan at ₹4,999 a month (shown as about $100 to USD visitors). It covers dedicated sending IP setup, SPF/DKIM/DMARC hardening, inbox placement monitoring, a monthly deliverability audit, and reply-to routing. Connecting your own AWS SES account is not self-serve; if you need it, we can set up a custom connection on request.",
  },
];

export function generateFaqPageSchema(faqs: FAQItem[] = homepageFaqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
