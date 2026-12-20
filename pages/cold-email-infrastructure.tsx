import React from "react";

import FeatureLandingPage from "@/components/FeatureLandingPage";

// Facts confirmed by the founder (1 Nov 2026): connecting your own AWS SES account is NOT
// self-serve; LeadSnipper sets up a custom SES connection on request. Managed AWS SES is a
// ₹4,999/month add-on. Growth includes 10 custom domains. No claims about competitors' IPs.
export default function ColdEmailInfrastructurePage() {
  return (
    <FeatureLandingPage
      pageKey="coldEmailInfrastructure"
      eyebrow="Cold Email Infrastructure"
      headline="Cold email infrastructure you control: domains, mailboxes and managed SES"
      subheadline="Agencies and recruiters send from their own domains and mailboxes. Verify the list, limit every mailbox, and pause when bounces climb. Need Amazon SES? Add Managed AWS SES, or ask us to set up a custom SES connection on request."
      problemTitle="Your sender reputation is only as safe as your setup"
      problemDescription="Cold email reputation lives on your domains, mailboxes and sending IPs. Unverified lists, mailboxes pushed past safe daily volumes and campaigns that keep sending through a bounce spike are what usually damage it. LeadSnipper is built to stop those three things."
      outcomes={[
        "Send from your own domains and connected mailboxes",
        "Keep each client in a separate workspace with its own domains",
        "Verify leads with your own Reoon key before every send",
        "Cap and pace volume per mailbox, and auto-pause on bounce or complaint spikes",
        "Add Managed AWS SES (₹4,999/month), or a custom SES connection on request",
      ]}
      features={[
        {
          title: "Connected mailboxes",
          description:
            "Connect Google Workspace, Microsoft 365/Outlook, Zoho and custom SMTP/IMAP mailboxes. Mailbox-level daily limits, sending delays and sender rotation apply to each one.",
          badge: "Core",
        },
        {
          title: "Managed AWS SES add-on",
          description:
            "Don't want to run AWS yourself? Our Managed SES add-on covers dedicated sending IP setup, SPF/DKIM/DMARC hardening, inbox placement monitoring and a monthly deliverability audit. Add it to any paid plan.",
          badge: "Service",
        },
        {
          title: "Custom SES connection on request",
          description:
            "Connecting your own AWS SES account is not self-serve. If your team needs it, we can set up a custom connection on request. Talk to us first.",
          badge: "On request",
        },
        {
          title: "Domains by plan",
          description:
            "Starter includes 3 custom domains, Growth 10 and Scale unlimited. Each domain gets health checks and send pacing.",
          badge: "Scale",
        },
      ]}
      faqs={[
        {
          question: "What is cold email infrastructure?",
          answer:
            "Cold email infrastructure is the sending layer: your domains, DNS records (SPF, DKIM, DMARC), mailboxes or an email service such as Amazon SES, sending IPs, and the controls that protect their reputation.",
        },
        {
          question: "Can I connect my own AWS SES account to LeadSnipper?",
          answer:
            "Not self-serve. LeadSnipper sends through your connected mailboxes by default. If you need Amazon SES, you can add the Managed AWS SES service (₹4,999 a month on any paid plan), or we can set up a custom connection to your own SES account on request.",
        },
        {
          question: "Do I need AWS experience to use LeadSnipper?",
          answer:
            "No. Most teams connect Google Workspace, Microsoft 365, Zoho or SMTP mailboxes and never touch AWS. If you want SES, the Managed AWS SES add-on is run by our team.",
        },
        {
          question: "How many domains can I use?",
          answer:
            "Starter includes 3 custom domains, Growth includes 10 and Scale has unlimited custom domains. Agencies can keep each client's domains in a separate workspace.",
        },
      ]}
      relatedLinks={[
        {
          href: "/cold-email-software",
          label: "Cold email software",
          description: "Mailbox caps, verification, sequences and auto-pause.",
        },
        {
          href: "/blog/byo-aws-ses-vs-shared-email-infrastructure-cold-outreach",
          label: "Own vs shared sending infrastructure",
          description: "What controlling your own sending layer means for cold outreach.",
        },
        {
          href: "/blog/amazon-ses-pricing-2026",
          label: "Amazon SES pricing 2026",
          description: "What SES costs per 1,000 emails, and its rules for cold email.",
        },
        {
          href: "/blog/how-to-set-up-aws-ses-for-cold-email-step-by-step",
          label: "AWS SES setup guide",
          description: "Step-by-step SES configuration walkthrough.",
        },
      ]}
    />
  );
}
