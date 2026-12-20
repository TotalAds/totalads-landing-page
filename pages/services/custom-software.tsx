import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function CustomSoftwareService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Domain and DNS Setup for Agencies and Recruiters | LeadSnipper",
        description:
          "SPF, DKIM, DMARC and sending-domain setup for agencies and recruiters selling to clients abroad, before a client campaign goes live.",
        canonical: "https://leadsnipper.com/services/custom-software",
      }}
      badge="Domain setup"
      headline="Authenticate the domain"
      headlineAccent="before the first send."
      subtitle="Agencies and recruiters sending for clients abroad need SPF, DKIM and DMARC in place. Then verify the list, limit every mailbox, and pause when bounces climb."
      problem={{
        heading: "A campaign on an unauthenticated domain",
        headingAccent: "starts behind.",
        body: [
          "Client mailboxes can be connected and still send from a domain that is missing SPF, DKIM or DMARC.",
          "Setup help covers DNS checks before launch. LeadSnipper then verifies the list, caps every mailbox, and pauses when bounces climb.",
          "This is sending-domain setup, not custom internal software.",
        ],
      }}
      features={[
        { icon: "🔐", title: "SPF, DKIM, DMARC", desc: "Check that the sending domain is authenticated before a client campaign goes live." },
        { icon: "🌐", title: "Custom domains", desc: "Starter includes 3 custom domains, Growth 10, and Scale unlimited." },
        { icon: "📬", title: "Mailbox connection", desc: "Connect Google Workspace, Microsoft 365, Zoho or SMTP mailboxes on that domain." },
        { icon: "✅", title: "List verification", desc: "Verify the list with your own Reoon key before launch." },
        { icon: "📉", title: "Mailbox limits", desc: "Cap every mailbox so a new domain is not asked to carry too much volume." },
        { icon: "⏸️", title: "Bounce pause", desc: "Pause the campaign when bounces or complaints climb." },
      ]}
      process={[
        { step: "01", title: "Pick the domain", desc: "Use a sending domain the client controls, separate from the main company site where possible." },
        { step: "02", title: "Check DNS", desc: "Confirm SPF, DKIM and DMARC before mailboxes start sending." },
        { step: "03", title: "Connect and verify", desc: "Connect mailboxes and verify the list with your Reoon key." },
        { step: "04", title: "Launch with caps", desc: "Start with daily limits and a bounce pause in place." },
      ]}
      results={[
        "Domain authenticated before send",
        "List verified before send",
        "Every mailbox capped",
        "Campaign pauses on bounce spikes",
        "No warm-up pool",
        "Email only",
      ]}
      faqs={[
        { q: "Do you build custom software?", a: "No. This page covers sending-domain and DNS setup for LeadSnipper campaigns." },
        { q: "Does LeadSnipper include warm-up?", a: "No. Keep daily caps low on new domains. LeadSnipper has no warm-up pool." },
        { q: "Can I connect my own AWS SES account?", a: "Connecting your own AWS SES account is not self-serve. Managed AWS SES is an add-on, and a custom connection can be set up on request." },
        { q: "Does DNS setup guarantee inbox placement?", a: "No. Authentication is required, and list quality, volume and complaints still matter." },
      ]}
    />
  );
}
