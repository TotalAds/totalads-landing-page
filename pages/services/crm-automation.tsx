import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function CRMAutomationService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Client Workspace Setup for Agencies and Recruiters | LeadSnipper",
        description:
          "Keep each client's mailboxes, lists and campaigns in a separate LeadSnipper workspace. Setup help for agencies and recruiters selling to clients abroad.",
        canonical: "https://leadsnipper.com/services/crm-automation",
      }}
      badge="Client workspaces"
      headline="One client."
      headlineAccent="One workspace."
      subtitle="Agencies and recruiters keep each client's mailboxes, lists and campaigns separate. Email only, with no white-label."
      problem={{
        heading: "Mixed client sending",
        headingAccent: "is how domains get burned.",
        body: [
          "When several clients share one pile of mailboxes and lists, one bad campaign can take another client's sending with it.",
          "LeadSnipper workspace management keeps each client in a separate workspace. White-label is not offered.",
          "This is workspace setup, not CRM scoring, auto-routing, or a sales pipeline product.",
        ],
      }}
      features={[
        { icon: "🗂️", title: "Separate workspaces", desc: "Keep each client's mailboxes, lists and campaigns in their own workspace." },
        { icon: "📬", title: "Client mailboxes", desc: "Connect the Google Workspace, Microsoft 365, Zoho or SMTP accounts that client uses." },
        { icon: "✅", title: "List verification", desc: "Verify that client's list with your own Reoon key before launch." },
        { icon: "📉", title: "Mailbox limits", desc: "Cap every mailbox in that workspace so one inbox does not carry the campaign." },
        { icon: "⏸️", title: "Bounce pause", desc: "Pause that campaign when bounces or complaints climb, without mixing other clients in." },
        { icon: "📄", title: "Campaign reports", desc: "Analytics and PDF reports on eligible plans, so a client update is not a pile of screenshots." },
      ]}
      process={[
        { step: "01", title: "Create the workspace", desc: "Give the client a separate workspace before mailboxes or lists go in." },
        { step: "02", title: "Connect sending", desc: "Connect that client's mailboxes and domains." },
        { step: "03", title: "Verify and cap", desc: "Verify the list and set daily limits before the first send." },
        { step: "04", title: "Report", desc: "Share campaign analytics or a PDF report on eligible plans." },
      ]}
      results={[
        "Separate workspace per client",
        "No white-label",
        "List verified before send",
        "Every mailbox capped",
        "Campaign pauses on bounce spikes",
        "Email only",
      ]}
      faqs={[
        { q: "Do you offer white-label?", a: "No. Workspaces stay under the LeadSnipper brand." },
        { q: "Is this a CRM?", a: "No. LeadSnipper is cold email software. Workspace management keeps each client separate." },
        { q: "Can recruiters use this for candidates?", a: "LeadSnipper is for recruiters selling to clients, not candidate mass mail." },
        { q: "Do you find leads?", a: "No. You bring your own list." },
      ]}
    />
  );
}
