import React from "react";

import ComparisonPage from "@/components/ComparisonPage";

export default function ApolloAlternativePage() {
  return (
    <ComparisonPage
      pageKey="apolloAlternative"
      competitor="Apollo"
      eyebrow="Apollo vs LeadSnipper"
      competitorPrice="From $49/seat/mo"
      headline="Apollo vs LeadSnipper for cold email"
      subheadline="Apollo is a data-first sales platform with contact data and sequences. LeadSnipper is email-only cold email software: you bring your own leads, and it adds a separate workspace per client, mailbox caps, pre-send verification and bounce/complaint auto-pause."
      competitorSummary="Apollo is strongest when you need a contact database and sequences in one tool. Teams that already have lead data, or agencies sending for several clients, often want a sending tool focused on mailbox limits and list safety."
      competitorBestFor={[
        "Teams that need a contact database and basic email sequences in one tool",
        "SDRs who prioritize prospecting data over sending controls",
        "Companies starting outbound that want an all-in-one prospecting platform",
      ]}
      competitorLimits={[
        "Pricing is per seat, with credits for data; costs grow with seats and credits.",
        "Sending controls are part of a broader data product rather than the core focus.",
        "Data from any database should still be verified before you send.",
        "Check Apollo's current plans for mailbox and sending limits.",
      ]}
      comparisonRows={[
        {
          feature: "Primary focus",
          competitor: "Contact data + sequences",
          leadsnipper: "Email-only cold email sending with safeguards",
        },
        {
          feature: "Lead database",
          competitor: "Included",
          leadsnipper: "None: bring your own leads (from Apollo, CSV or LeadHub)",
        },
        {
          feature: "Email verification",
          competitor: "Check Apollo's current plans",
          leadsnipper: "Reoon verification before send (bring your own Reoon key)",
        },
        {
          feature: "Deliverability safeguards",
          competitor: "Check Apollo's current plans",
          leadsnipper: "Mailbox-level caps, pacing, bounce/complaint auto-pause; no warm-up pool",
        },
        {
          feature: "Client workspaces",
          competitor: "Check Apollo's current plans",
          leadsnipper: "Workspace management: a separate workspace per client; no white-label",
        },
        {
          feature: "Cost model",
          competitor: "Per seat + credits",
          leadsnipper: "Flat plan: $19 / $49 / $119 (₹999 / ₹2,499 / ₹5,999)",
        },
      ]}
      faqs={[
        {
          question: "Can LeadSnipper replace Apollo entirely?",
          answer:
            "No. LeadSnipper replaces the email sending part, not Apollo's contact database. Many teams keep Apollo (or another data source) for leads and use LeadSnipper to verify and send.",
        },
        {
          question: "Why send Apollo leads through LeadSnipper?",
          answer:
            "Database leads can bounce. LeadSnipper verifies each lead with your own Reoon key before sending, caps volume per mailbox, and pauses a campaign automatically when bounce or complaint rates spike. Agencies can also keep each client in a separate workspace.",
        },
        {
          question: "Does LeadSnipper have a contact database like Apollo?",
          answer:
            "No. LeadSnipper sends; you bring your own leads. LeadHub researches companies, finds the right person, and writes the reason to reach out. Use them together, or bring contacts from Apollo or CSV.",
        },
      ]}
    />
  );
}
