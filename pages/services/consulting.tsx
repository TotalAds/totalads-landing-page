import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function ConsultingService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Campaign Setup Walkthrough for Agencies and Recruiters | LeadSnipper",
        description:
          "A walkthrough for agencies and recruiters selling to clients abroad: mailboxes, list verification, mailbox limits, and bounce pauses.",
        canonical: "https://leadsnipper.com/services/consulting",
      }}
      badge="Setup walkthrough"
      headline="Walk through the campaign"
      headlineAccent="before the first send."
      subtitle="For agencies and recruiters selling to clients abroad. Review mailboxes, the list, daily caps, and bounce limits before a client domain is at risk."
      accentColor="#131b2e"
      problem={{
        heading: "The first send is where",
        headingAccent: "client domains get burned.",
        body: [
          "A new client campaign often starts with a mixed list, unconnected mailboxes, and no daily cap.",
          "A walkthrough covers verification, mailbox limits, and the bounce pause, so the first campaign has a safety net.",
          "LeadSnipper does not source leads, book meetings, or run LinkedIn steps. You bring the list and send email.",
        ],
      }}
      features={[
        { icon: "📬", title: "Mailbox review", desc: "Check Google Workspace, Microsoft 365, Zoho or SMTP mailboxes before they send." },
        { icon: "✅", title: "List review", desc: "Confirm Reoon verification runs with your own Reoon key before launch." },
        { icon: "📉", title: "Cap review", desc: "Set daily limits and delays so one inbox does not carry the whole campaign." },
        { icon: "⏸️", title: "Pause review", desc: "Set bounce and complaint limits, and confirm a paused campaign stays paused until you acknowledge it." },
        { icon: "🗂️", title: "Workspace review", desc: "Keep each client's mailboxes, lists and campaigns in a separate workspace." },
        { icon: "🛠️", title: "Setup blockers", desc: "Call out Google Workspace, inbox connections, Microsoft account blocks, or Managed AWS SES if they are in the way." },
      ]}
      process={[
        { step: "01", title: "Share the setup", desc: "Bring the client, the list, the mailboxes and the domains you plan to send from." },
        { step: "02", title: "Check safeguards", desc: "Review verification, caps, and bounce limits against the campaign you want to run." },
        { step: "03", title: "Fix blockers", desc: "Connect inboxes, check DNS, and sort setup issues before launch." },
        { step: "04", title: "Launch", desc: "Start the campaign with a pause in place if bounces climb." },
      ]}
      results={[
        "List verified before send",
        "Every mailbox capped",
        "Campaign pauses on bounce spikes",
        "Separate workspace per client",
        "Email only",
        "You bring your own leads",
      ]}
      faqs={[
        { q: "Is this fractional CTO consulting?", a: "No. This is a LeadSnipper setup walkthrough for agencies and recruiters." },
        { q: "Do you find leads or book meetings?", a: "No. You bring the list and run the outreach. We help the client domain stay safe." },
        { q: "Does the walkthrough guarantee inbox placement?", a: "No. Verification, caps and a bounce pause lower risk. No tool can honestly guarantee the inbox." },
        { q: "How do I book it?", a: "Use the walkthrough calendar link, or send a message from the contact page." },
      ]}
    />
  );
}
