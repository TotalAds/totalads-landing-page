import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function LeadGenService() {
  return (
    <ServicePageLayout
      seo={{
        title:
          "Campaign Setup for Agencies and Recruiters | LeadSnipper",
        description:
          "Setup help for agencies and recruiters selling to clients abroad. Connect mailboxes, verify the list, limit every mailbox, and pause when bounces climb.",
        canonical: "https://leadsnipper.com/services/lead-generation",
      }}
      badge="Campaign setup"
      headline="Set up the campaign."
      headlineAccent="Protect the client domain."
      subtitle="For agencies and recruiters selling to clients abroad. You bring the list. We help you connect mailboxes, verify contacts, set caps, and launch with a bounce pause."
      problem={{
        heading: "A first send should not",
        headingAccent: "burn a client domain.",
        body: [
          "Agencies and recruiters often inherit a messy list, mixed mailboxes, and no daily cap. The first campaign then becomes a bounce problem.",
          "LeadSnipper does not source leads. You bring the list, then the setup work is verification, mailbox limits, and a pause when bounces climb.",
          "If Google Workspace, inbox connections, Microsoft account blocks or Managed AWS SES are in the way, we can help with that too.",
        ],
      }}
      features={[
        {
          icon: "📬",
          title: "Mailbox connection",
          desc: "Connect Google Workspace, Microsoft 365, Zoho or SMTP mailboxes you already control.",
        },
        {
          icon: "✅",
          title: "List verification",
          desc: "Reoon checks run before launch with your own Reoon key. Invalid and risky addresses stay out of a live campaign.",
        },
        {
          icon: "📉",
          title: "Mailbox limits",
          desc: "Daily caps, delays and sender rotation so one inbox does not carry a client's whole campaign.",
        },
        {
          icon: "⏸️",
          title: "Bounce pause",
          desc: "A campaign pauses when bounce or complaint limits are reached, and stays paused until you acknowledge it.",
        },
        {
          icon: "🗂️",
          title: "Client workspaces",
          desc: "Keep each client's mailboxes, lists and campaigns separate. Email only, with no white-label.",
        },
        {
          icon: "🛠️",
          title: "Setup support",
          desc: "Google Workspace setup, inbox troubleshooting, Microsoft account block support, and Managed AWS SES when you need it.",
        },
      ]}
      process={[
        {
          step: "01",
          title: "Walkthrough",
          desc: "Review the client, the list, the mailboxes and the domains you plan to send from.",
        },
        {
          step: "02",
          title: "Connect and verify",
          desc: "Connect mailboxes, check DNS, and run Reoon verification with your own Reoon key.",
        },
        {
          step: "03",
          title: "Set safeguards",
          desc: "Set daily caps, delays and bounce or complaint limits before the first send.",
        },
        {
          step: "04",
          title: "Launch and watch",
          desc: "Start the campaign. If bounces climb, the campaign pauses until you acknowledge it.",
        },
      ]}
      results={[
        "List verified before send",
        "Every mailbox capped",
        "Campaign pauses on bounce spikes",
        "Separate workspace per client",
        "Email only: no LinkedIn steps",
        "You bring your own leads",
      ]}
      faqs={[
        {
          q: "Do you find leads for us?",
          a: "No. LeadSnipper does not include a lead database. You bring the list as a CSV, then verify and send.",
        },
        {
          q: "Do you book meetings?",
          a: "No. This is campaign setup, not a done-for-you meeting service. You run the outreach; we help the domain stay safe.",
        },
        {
          q: "Do you run LinkedIn sequences?",
          a: "No. LeadSnipper is email only.",
        },
        {
          q: "Will setup guarantee inbox placement?",
          a: "No. Verification, caps and a bounce pause lower risk. No tool can honestly guarantee the inbox.",
        },
      ]}
    />
  );
}
