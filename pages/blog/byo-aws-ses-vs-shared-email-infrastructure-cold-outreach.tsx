import React from "react";

import BlogCalculatorCTA from "@/components/BlogCalculatorCTA";
import BlogLayout from "@/components/BlogLayout";
import { A, DirectAnswer, H2, P } from "@/components/blog/AlternativesKit";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost(
  "byo-aws-ses-vs-shared-email-infrastructure-cold-outreach"
)!;

// Rewritten 1 Nov 2026. Rules: no claims about which IPs other cold email tools use.
// LeadSnipper facts (founder-confirmed): sends through connected mailboxes; connecting your own
// AWS SES account is NOT self-serve (custom connection on request); Managed AWS SES add-on is
// ₹4,999/month; separate workspace per client; no white-label; email only; no warm-up.
// AWS figures: aws.amazon.com/ses/pricing and SES docs, checked 1 Nov 2026.

const thCls = "px-4 py-2 border border-[#e2e8f0] font-semibold text-[#1e293b] text-left";
const tdCls = "px-4 py-2 border border-[#e2e8f0] align-top";

const KEY_FACTS: Array<[string, string]> = [
  ["Shared IPs (Amazon SES default)", "AWS-managed pool; no extra fee; reputation shared with other SES senders on the pool"],
  ["Dedicated IP, standard (SES)", "$24.95 per IP per month; you manage IP warm-up"],
  ["Dedicated IPs, managed (SES)", "$15 per account per month + $0.08 per 1,000 emails"],
  ["Connected mailboxes", "Google Workspace / Microsoft 365 / Zoho / SMTP; the mailbox provider runs the IPs"],
  ["Amazon SES review thresholds", "AWS may review an account at 5% bounce or 0.1% complaint rate"],
  ["Gmail spam-rate guidance", "Keep below 0.1%; never reach 0.3%"],
  ["LeadSnipper default", "Sends through your connected mailboxes"],
  ["Your own SES account in LeadSnipper", "Not self-serve; custom connection on request"],
  ["Managed AWS SES (LeadSnipper)", "Add-on to any paid plan, ₹4,999 a month"],
];

export default function OwnVsSharedInfrastructurePost() {
  return (
    <BlogLayout post={post}>
      <DirectAnswer>
        &quot;Shared&quot; sending infrastructure means your mail leaves from IP addresses that
        other senders also use, so part of your reputation depends on them. &quot;Owned&quot;
        infrastructure means your own domains, mailboxes and, at high volume, dedicated IPs. For
        most cold outreach, your own domains and mailboxes matter more than dedicated IPs, and
        list quality and daily caps matter most.
      </DirectAnswer>

      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm text-[#475569] border-collapse">
          <caption className="text-left text-xs text-[#64748b] mb-2">
            Key facts (AWS figures checked 1 November 2026)
          </caption>
          <tbody>
            {KEY_FACTS.map(([k, v]) => (
              <tr key={k}>
                <th scope="row" className={thCls}>{k}</th>
                <td className={tdCls}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 id="what-is-shared">What does &quot;shared sending infrastructure&quot; mean?</H2>
      <P>
        Every email leaves from an IP address. Mailbox providers such as Gmail and Outlook judge
        mail by the reputation of the sending domain and of that IP. On a shared IP, several
        senders use the same addresses, so the IP&apos;s reputation reflects all of them. Amazon
        SES, for example, sends from AWS-managed shared IP pools unless you pay for dedicated IPs.
      </P>
      <P>
        Shared IPs are not automatically bad. A well-run shared pool can have a good reputation,
        and a dedicated IP with too little volume can perform worse. What you lose on a shared IP
        is control: you can&apos;t see or change what the other senders do.
      </P>

      <H2 id="what-do-you-own">What parts of your sending setup can you actually own?</H2>
      <ul className="list-disc pl-6 text-[#475569] space-y-2 mb-6">
        <li>
          <strong>Domains.</strong> Your sending domains and their SPF, DKIM and DMARC records.
          Domain reputation follows you whatever tool you use. See our{" "}
          <A href="/blog/spf-dkim-dmarc-cold-email-guide">SPF, DKIM and DMARC guide</A>.
        </li>
        <li>
          <strong>Mailboxes.</strong> Google Workspace, Microsoft 365, Zoho or SMTP accounts on
          those domains. The mailbox provider runs the IPs; you control volume and content.
        </li>
        <li>
          <strong>An email service account.</strong> For example your own Amazon SES account,
          with its own quotas, suppression list and bounce/complaint metrics.
        </li>
        <li>
          <strong>Dedicated IPs.</strong> On SES, $24.95 per IP per month (standard) or managed
          dedicated IPs at $15 a month plus $0.08 per 1,000 emails. You need steady volume to
          build and keep their reputation.
        </li>
      </ul>

      <H2 id="comparison">How do shared IPs and dedicated IPs compare?</H2>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm text-[#475569] border-collapse">
          <thead>
            <tr>
              <th className={thCls}>Factor</th>
              <th className={thCls}>Shared IPs</th>
              <th className={thCls}>Dedicated IPs</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["IP reputation", "Pooled across the senders on those IPs", "Yours alone, good or bad"],
              ["Extra cost (SES)", "None", "$24.95/IP/month standard, or $15/month + $0.08 per 1,000 managed"],
              ["Volume needed", "Works at low volume", "Needs steady volume and an IP warm-up period"],
              ["Control", "Provider manages the pool", "You (or a managed service) manage it"],
              ["Domain reputation", "Still yours", "Still yours"],
            ].map(([f, a, b]) => (
              <tr key={f}>
                <td className={`${tdCls} font-medium`}>{f}</td>
                <td className={tdCls}>{a}</td>
                <td className={tdCls}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 id="cold-email-ses">Can you use Amazon SES for cold email?</H2>
      <P>
        Check AWS&apos;s rules first. The AWS Acceptable Use Policy restricts unsolicited mass
        email, and the SES production-access request asks you to confirm you only send to people
        who have asked for your email. AWS can review an account at a 5% bounce rate or a 0.1%
        complaint rate, and pause sending at higher levels. Our{" "}
        <A href="/blog/amazon-ses-pricing-2026">Amazon SES pricing and policy guide</A> covers the
        details.
      </P>

      <H2 id="which-to-choose">Which setup should a cold email team choose?</H2>
      <ul className="list-disc pl-6 text-[#475569] space-y-2 mb-6">
        <li>
          <strong>Most teams and agencies:</strong> separate sending domains and mailboxes per
          client, verified lists, 30–50 emails per mailbox per day, and automatic pause on bounce
          or complaint spikes. See{" "}
          <A href="/blog/how-many-emails-per-day-cold-outreach">how many emails per day to send</A>.
        </li>
        <li>
          <strong>Teams with high, steady volume:</strong> consider dedicated IPs, and budget for
          their cost and IP warm-up.
        </li>
        <li>
          <strong>Teams without AWS skills:</strong> use a managed service rather than running SES
          yourself.
        </li>
      </ul>

      <BlogCalculatorCTA />

      <H2 id="leadsnipper">How does LeadSnipper handle sending infrastructure?</H2>
      <P>
        LeadSnipper sends through the mailboxes you connect (Google Workspace, Microsoft 365,
        Zoho or SMTP/IMAP). Agencies keep each client in a separate workspace with its own domains
        and mailboxes. On top of that, LeadSnipper applies mailbox-level daily limits, sending
        delays and rotation, Reoon verification before send (with your own Reoon key), and
        bounce/complaint monitoring that pauses a campaign automatically. It does not include
        warm-up, and it is email only.
      </P>
      <P>
        Connecting your own Amazon SES account is not self-serve. If you need it, we can set up a
        custom connection on request. If you&apos;d rather not run AWS at all, the Managed AWS SES
        add-on (₹4,999 a month on any paid plan) covers dedicated sending IP setup, SPF/DKIM/DMARC
        hardening, inbox placement monitoring and a monthly deliverability audit. See{" "}
        <A href="/pricing">pricing</A> and{" "}
        <A href="/cold-email-infrastructure">cold email infrastructure</A>.
      </P>
    </BlogLayout>
  );
}
