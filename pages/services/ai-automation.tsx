import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function AIAutomationService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Sending Safeguards Setup for Agencies and Recruiters | LeadSnipper",
        description:
          "Set mailbox caps, sending delays, list verification and bounce pauses for agencies and recruiters selling to clients abroad.",
        canonical: "https://leadsnipper.com/services/ai-automation",
      }}
      badge="Sending safeguards"
      headline="Automate the pause."
      headlineAccent="Keep the mailbox in check."
      subtitle="LeadSnipper caps every mailbox, verifies the list, and pauses a campaign when bounces climb. Setup help for agencies and recruiters selling to clients abroad."
      problem={{
        heading: "A campaign that keeps sending",
        headingAccent: "after bounces climb is the risk.",
        body: [
          "Manual sending makes it easy to miss a bad list or a mailbox that is already over its daily cap.",
          "LeadSnipper enforces mailbox-level daily limits, sending delays, sender rotation, and an automatic pause when bounce or complaint thresholds are reached.",
          "This is campaign safeguards, not custom AI agents, lead scoring, or CRM automation.",
        ],
      }}
      features={[
        { icon: "📉", title: "Daily caps", desc: "Set a daily limit on every mailbox so one inbox does not carry a client's whole campaign." },
        { icon: "⏱️", title: "Sending delays", desc: "Pace sends so a connected mailbox does not fire the whole list at once." },
        { icon: "✅", title: "Verification before send", desc: "Reoon checks run with your own Reoon key. Invalid and risky addresses stay out of a live campaign." },
        { icon: "⏸️", title: "Automatic pause", desc: "A campaign pauses when bounce or complaint limits are reached, and stays paused until you acknowledge it." },
        { icon: "🔁", title: "Sender rotation", desc: "Spread a campaign across connected mailboxes instead of burning one inbox." },
        { icon: "🗂️", title: "Client workspaces", desc: "Keep each client's campaigns separate. Email only, with no white-label." },
      ]}
      process={[
        { step: "01", title: "Connect mailboxes", desc: "Connect the Google Workspace, Microsoft 365, Zoho or SMTP accounts you already use." },
        { step: "02", title: "Verify the list", desc: "Run Reoon verification with your own Reoon key before launch." },
        { step: "03", title: "Set caps and pause limits", desc: "Choose daily limits, delays, and bounce or complaint thresholds." },
        { step: "04", title: "Launch", desc: "Start the campaign. If bounces climb, the campaign pauses until you acknowledge it." },
      ]}
      results={[
        "Every mailbox capped",
        "List verified before send",
        "Campaign pauses on bounce spikes",
        "No warm-up pool",
        "Email only",
        "You bring your own leads",
      ]}
      faqs={[
        { q: "Do you build custom AI agents?", a: "No. LeadSnipper includes an AI email writer for drafts. Sending safeguards are caps, verification and auto-pause." },
        { q: "Does LeadSnipper include warm-up?", a: "No. It uses mailbox caps, pacing, verification and a bounce pause instead of a warm-up pool." },
        { q: "Do you find leads?", a: "No. You bring your own list." },
        { q: "Does this guarantee inbox placement?", a: "No. Safeguards lower risk. No tool can honestly guarantee the inbox." },
      ]}
    />
  );
}
