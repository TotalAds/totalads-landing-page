import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function WebAppsService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Inbox Connection Help for Agencies and Recruiters | LeadSnipper",
        description:
          "Inbox connection troubleshooting for agencies and recruiters selling to clients abroad: Google Workspace, Microsoft 365, Zoho and SMTP.",
        canonical: "https://leadsnipper.com/services/web-apps",
      }}
      badge="Inbox connections"
      headline="If the inbox will not connect,"
      headlineAccent="fix that first."
      subtitle="Inbox connection troubleshooting for agencies and recruiters selling to clients abroad. Then verify the list, limit every mailbox, and pause when bounces climb."
      problem={{
        heading: "A campaign cannot launch",
        headingAccent: "on a mailbox that will not connect.",
        body: [
          "Google Workspace, Microsoft 365, Zoho or SMTP accounts sometimes fail to connect, or a Microsoft account is blocked.",
          "Setup help covers inbox connection troubleshooting. LeadSnipper then verifies the list, caps every mailbox, and pauses when bounces climb.",
          "This is inbox setup, not website or web-app development.",
        ],
      }}
      features={[
        { icon: "🔗", title: "Connection troubleshooting", desc: "Work through Google Workspace, Microsoft 365, Zoho or SMTP connection issues." },
        { icon: "🛑", title: "Microsoft account blocks", desc: "Help when a Microsoft account block is stopping a client campaign from sending." },
        { icon: "📬", title: "Supported inboxes", desc: "Connect the mailboxes you already control. LeadSnipper does not provide a shared sending pool." },
        { icon: "✅", title: "List verification", desc: "Verify the list with your own Reoon key before launch." },
        { icon: "📉", title: "Mailbox limits", desc: "Cap every connected mailbox after it is sending." },
        { icon: "⏸️", title: "Bounce pause", desc: "Pause the campaign when bounces or complaints climb." },
      ]}
      process={[
        { step: "01", title: "Name the mailbox", desc: "Tell us which provider and domain the client campaign needs." },
        { step: "02", title: "Troubleshoot the connection", desc: "Work through login, SMTP/IMAP, or Microsoft account block issues." },
        { step: "03", title: "Verify and cap", desc: "Once connected, verify the list and set daily limits." },
        { step: "04", title: "Launch", desc: "Start the campaign with a bounce pause in place." },
      ]}
      results={[
        "Mailboxes connected",
        "List verified before send",
        "Every mailbox capped",
        "Campaign pauses on bounce spikes",
        "You send from mailboxes you control",
        "Email only",
      ]}
      faqs={[
        { q: "Do you build websites or web apps?", a: "No. This page covers inbox connection help for LeadSnipper campaigns." },
        { q: "Which inboxes are supported?", a: "Google Workspace, Microsoft 365/Outlook, Zoho and custom SMTP/IMAP." },
        { q: "Do you offer Microsoft account block support?", a: "Yes. That is part of setup help when a blocked Microsoft account is stopping sending." },
        { q: "Do you find leads?", a: "No. You bring your own list." },
      ]}
    />
  );
}
