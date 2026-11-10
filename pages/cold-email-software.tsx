import React from "react";

import FeatureLandingPage from "@/components/FeatureLandingPage";

export default function ColdEmailSoftwarePage() {
  return (
    <FeatureLandingPage
      pageKey="coldEmailSoftware"
      eyebrow="Cold Email Software"
      headline="Cold email software that sends 10,000+ emails without hitting spam"
      subheadline="LeadSnipper is email-only cold email software for agencies and small outbound teams. Connect your mailboxes, keep each client in a separate workspace, verify every lead, pace sending safely and auto-pause on bounce or complaint spikes."
      problemTitle="Most domain damage comes from three avoidable mistakes"
      problemDescription="Unverified lists, mailboxes pushed past safe daily volumes, and campaigns that keep sending through a bounce spike. LeadSnipper is built to stop all three, with clear flat pricing."
      outcomes={[
        "Send from your own Google Workspace, Microsoft 365, Zoho or SMTP mailboxes",
        "Keep each client in a separate workspace (no white-label)",
        "Verify every lead with Reoon checks before campaigns launch (bring your own Reoon key)",
        "Pace volume with daily caps and auto-pause when bounce rates spike",
        "Monitor SPF, DKIM, DMARC, bounces, and complaints in one dashboard",
        "Start a 14-day trial with 1,000 emails — scale to 10,000+ without burning domains",
      ]}
      features={[
        {
          title: "Workspace Management",
          description:
            "Keep each client in a separate workspace with its own mailboxes and domains. Need Amazon SES? Add Managed AWS SES, or ask us for a custom SES connection on request.",
          badge: "Agencies",
        },
        {
          title: "Email Verification Before Send",
          description:
            "Reoon verification catches invalid, catch-all, and disposable emails before they are sent. Connect your own Reoon API key; Reoon bills you for credits.",
          badge: "Deliverability",
        },
        {
          title: "Deliverability Pacing",
          description:
            "Daily caps and multi-day volume pacing protect new domains. Campaigns auto-pause when bounce or complaint signals spike.",
          badge: "Safety",
        },
        {
          title: "Campaign Builder & Sequences",
          description:
            "Multi-step email sequences with personalization variables, spintax and sender rotation across mailboxes. Email only: no LinkedIn steps.",
          badge: "Automation",
        },
        {
          title: "Domain Health Dashboard",
          description:
            "Real-time monitoring of DNS records, blacklist status, bounce rates, and complaint signals.",
          badge: "Monitoring",
        },
        {
          title: "Analytics & PDF Reports",
          description:
            "Track open rates, reply rates, and domain-level performance. Export professional PDF reports for clients.",
          badge: "Analytics",
        },
      ]}
      faqs={[
        {
          question: "What is the best cold email software in 2026?",
          answer:
            "It depends on your priority. For email-only agencies on a budget that want separate client workspaces, mailbox caps, verification before send and auto-pause, LeadSnipper is a strong choice from $19 (₹999) a month. Instantly is a simple start with warm-up included, and lemlist or Reply.io suit LinkedIn-heavy teams. See our comparison of 9 tools.",
        },
        {
          question: "Can I send bulk cold email without getting blacklisted?",
          answer:
            "Yes, with proper list verification, gradual volume ramp, and pacing. LeadSnipper enforces verification before send, daily caps, bounce auto-pause, and domain health monitoring to reduce blacklist risk.",
        },
        {
          question: "Does LeadSnipper include an automated email warmup tool?",
          answer:
            "Not today. We do not sell an artificial warmup-pool product. LeadSnipper includes Reoon verification, daily caps, paced sending, domain health monitoring, and deliverability auto-pause — the controls that protect reputation when you ramp real outreach.",
        },
      ]}
      relatedLinks={[
        {
          href: "/email-deliverability",
          label: "Email deliverability tool",
          description: "Monitor DNS, bounce, and complaint signals in one dashboard.",
        },
        {
          href: "/blog/best-cold-email-software-2026-comparison",
          label: "Best cold email software comparison",
          description: "9 cold email tools compared on price, channels and client workspaces.",
        },
        {
          href: "/vs/instantly",
          label: "Instantly alternative",
          description: "Compare LeadSnipper vs Instantly for cold email.",
        },
        {
          href: "/cold-email-infrastructure",
          label: "Cold email infrastructure",
          description: "Domains, mailboxes and Managed AWS SES.",
        },
        {
          href: "/blog/how-to-avoid-spam-folder-cold-email",
          label: "How to avoid the spam folder",
          description: "7 proven steps to keep cold emails in the inbox.",
        },
      ]}
    />
  );
}
