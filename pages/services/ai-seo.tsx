import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function AISEOService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Microsoft Account Block Support for Agencies and Recruiters | LeadSnipper",
        description:
          "Microsoft account block support for agencies and recruiters selling to clients abroad, so a blocked inbox does not stall a client campaign.",
        canonical: "https://leadsnipper.com/services/ai-seo",
      }}
      badge="Microsoft accounts"
      headline="If Microsoft blocks the account,"
      headlineAccent="unstick the campaign."
      subtitle="Microsoft account block support for agencies and recruiters selling to clients abroad. Then reconnect the inbox, verify the list, limit every mailbox, and pause when bounces climb."
      problem={{
        heading: "A blocked Microsoft account",
        headingAccent: "stops the whole client send.",
        body: [
          "Agencies and recruiters sending from Microsoft 365 sometimes hit an account block before a campaign can continue.",
          "Setup help covers that block and inbox reconnection. LeadSnipper then verifies the list, caps every mailbox, and pauses when bounces climb.",
          "This is mailbox support, not AI search optimisation.",
        ],
      }}
      features={[
        { icon: "🛑", title: "Account block support", desc: "Help when a Microsoft account block is stopping a client campaign from sending." },
        { icon: "🔗", title: "Inbox reconnection", desc: "Reconnect Microsoft 365/Outlook mailboxes after the account can send again." },
        { icon: "📬", title: "Other providers", desc: "Google Workspace, Zoho and custom SMTP/IMAP are also supported." },
        { icon: "✅", title: "List verification", desc: "Verify the list with your own Reoon key before the next launch." },
        { icon: "📉", title: "Mailbox limits", desc: "Cap every mailbox so a recovered inbox is not asked to send too much too fast." },
        { icon: "⏸️", title: "Bounce pause", desc: "Pause the campaign when bounces or complaints climb." },
      ]}
      process={[
        { step: "01", title: "Confirm the block", desc: "Identify which Microsoft account is blocked and which client campaign it affects." },
        { step: "02", title: "Work the block", desc: "Get the account able to send again, then reconnect it in LeadSnipper." },
        { step: "03", title: "Verify and cap", desc: "Verify the list and keep daily limits low on the recovered mailbox." },
        { step: "04", title: "Resume", desc: "Restart only after bounce and complaint limits are in place." },
      ]}
      results={[
        "Blocked inbox unstuck",
        "Mailbox reconnected",
        "List verified before send",
        "Every mailbox capped",
        "Campaign pauses on bounce spikes",
        "Email only",
      ]}
      faqs={[
        { q: "Do you offer AI SEO?", a: "No. This page covers Microsoft account block support for LeadSnipper campaigns." },
        { q: "Which Microsoft inboxes can I connect?", a: "Microsoft 365/Outlook, plus Google Workspace, Zoho and custom SMTP/IMAP." },
        { q: "Do you find leads?", a: "No. You bring your own list." },
        { q: "Does unblocking an account guarantee inbox placement?", a: "No. A working mailbox still needs a verified list, daily caps, and a bounce pause." },
      ]}
    />
  );
}
