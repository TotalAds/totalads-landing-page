import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function MVPService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Google Workspace Mailbox Setup for Agencies and Recruiters | LeadSnipper",
        description:
          "Google Workspace mailbox setup help for agencies and recruiters selling to clients abroad, then connect those inboxes to LeadSnipper.",
        canonical: "https://leadsnipper.com/services/mvp-development",
      }}
      badge="Workspace mailboxes"
      headline="Set up the mailboxes"
      headlineAccent="then connect them."
      subtitle="Google Workspace setup for agencies and recruiters selling to clients abroad. Connect those mailboxes, verify the list, limit every mailbox, and pause when bounces climb."
      problem={{
        heading: "A campaign cannot start",
        headingAccent: "on mailboxes that will not connect.",
        body: [
          "Agencies often need extra Google Workspace mailboxes before a client campaign can send.",
          "Setup help covers Workspace mailboxes and inbox connection. LeadSnipper then verifies the list, caps every mailbox, and pauses when bounces climb.",
          "This is mailbox setup, not MVP or product development.",
        ],
      }}
      features={[
        { icon: "📬", title: "Google Workspace setup", desc: "Get client mailboxes ready on Google Workspace before they send." },
        { icon: "🔗", title: "Inbox connection", desc: "Connect those mailboxes in LeadSnipper with the accounts you already control." },
        { icon: "🔐", title: "DNS checks", desc: "Confirm SPF, DKIM and DMARC on the sending domain." },
        { icon: "✅", title: "List verification", desc: "Verify the list with your own Reoon key before launch." },
        { icon: "📉", title: "Mailbox limits", desc: "Cap every connected mailbox so one inbox does not carry the campaign." },
        { icon: "⏸️", title: "Bounce pause", desc: "Pause the campaign when bounces or complaints climb." },
      ]}
      process={[
        { step: "01", title: "Prepare mailboxes", desc: "Set up the Google Workspace inboxes the client campaign will use." },
        { step: "02", title: "Check DNS", desc: "Confirm the sending domain is authenticated." },
        { step: "03", title: "Connect in LeadSnipper", desc: "Connect the mailboxes and verify the list." },
        { step: "04", title: "Launch with caps", desc: "Start with daily limits and a bounce pause in place." },
      ]}
      results={[
        "Workspace mailboxes ready to connect",
        "List verified before send",
        "Every mailbox capped",
        "Campaign pauses on bounce spikes",
        "No warm-up pool",
        "Email only",
      ]}
      faqs={[
        { q: "Do you build MVPs?", a: "No. This page covers Google Workspace mailbox setup for LeadSnipper campaigns." },
        { q: "Which inboxes can I connect?", a: "Google Workspace, Microsoft 365/Outlook, Zoho and custom SMTP/IMAP." },
        { q: "Do you find leads?", a: "No. You bring your own list." },
        { q: "Does mailbox setup guarantee inbox placement?", a: "No. Verification, caps and a bounce pause lower risk. No tool can honestly guarantee the inbox." },
      ]}
    />
  );
}
