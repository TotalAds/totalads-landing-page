import React from "react";
import ServicePageLayout from "@/components/ServicePageLayout";

export default function AnalyticsService() {
  return (
    <ServicePageLayout
      seo={{
        title: "Domain Health Review for Agencies and Recruiters | LeadSnipper",
        description:
          "Review SPF, DKIM, DMARC, bounce rates and complaint signals for agencies and recruiters selling to clients abroad.",
        canonical: "https://leadsnipper.com/services/analytics",
      }}
      badge="Domain health"
      headline="Watch the client domain"
      headlineAccent="before it is burned."
      subtitle="Domain health review for agencies and recruiters selling to clients abroad. Check DNS, bounce rates and complaint signals, then pause when bounces climb."
      problem={{
        heading: "A client domain can fail",
        headingAccent: "before anyone notices the bounce rate.",
        body: [
          "Agencies often find out a domain is in trouble after a campaign has already sent too far.",
          "LeadSnipper monitors SPF, DKIM, DMARC, bounce rates and complaint signals, and pauses a campaign when limits are reached.",
          "This is domain health for cold email, not a general AI dashboard product.",
        ],
      }}
      features={[
        { icon: "🔐", title: "DNS checks", desc: "See SPF, DKIM and DMARC status for the sending domain." },
        { icon: "📉", title: "Bounce tracking", desc: "Watch bounce rates so a bad list does not keep sending." },
        { icon: "⚠️", title: "Complaint signals", desc: "Pause when complaint limits are reached." },
        { icon: "📬", title: "Mailbox caps", desc: "Limit every mailbox so volume stays in check while you watch the domain." },
        { icon: "✅", title: "List verification", desc: "Verify the next list with your own Reoon key before it sends." },
        { icon: "📄", title: "Campaign reports", desc: "Analytics and PDF reports on eligible plans for client updates." },
      ]}
      process={[
        { step: "01", title: "Check DNS", desc: "Confirm the sending domain is authenticated." },
        { step: "02", title: "Review bounce and complaint rates", desc: "See whether the current campaign should keep sending." },
        { step: "03", title: "Tighten caps", desc: "Lower daily limits if the domain needs a slower pace." },
        { step: "04", title: "Pause if needed", desc: "If bounces climb, the campaign stays paused until you acknowledge it." },
      ]}
      results={[
        "DNS visible before send",
        "Bounce and complaint monitoring",
        "Campaign pauses on spikes",
        "Every mailbox capped",
        "No inbox-placement guarantee",
        "Email only",
      ]}
      faqs={[
        { q: "Do you build custom dashboards?", a: "No. This page covers domain health for LeadSnipper campaigns." },
        { q: "Does LeadSnipper guarantee inbox placement?", a: "No. Domain health checks and a bounce pause lower risk. No tool can honestly guarantee the inbox." },
        { q: "Can I check DNS for free?", a: "Yes. The email deliverability checker on this site checks SPF, DKIM and DMARC." },
        { q: "Do you find leads?", a: "No. You bring your own list." },
      ]}
    />
  );
}
