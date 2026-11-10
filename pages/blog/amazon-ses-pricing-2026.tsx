import Link from "next/link";
import React from "react";

import BlogCalculatorCTA from "@/components/BlogCalculatorCTA";
import BlogLayout from "@/components/BlogLayout";
import { A, DirectAnswer, H2, P } from "@/components/blog/AlternativesKit";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("amazon-ses-pricing-2026")!;

// All AWS figures below were checked on https://aws.amazon.com/ses/pricing/ and the
// 21 July 2026 "Amazon SES introduces pricing plans" announcement on 1 November 2026.
const AWS_CHECKED = "1 November 2026";

const thCls = "px-4 py-2 border border-[#e2e8f0] font-semibold text-[#1e293b]";
const tdCls = "px-4 py-2 border border-[#e2e8f0]";

const KEY_FACTS: Array<[string, string]> = [
  ["Outbound email, à la carte", "$0.10 per 1,000 emails"],
  ["Essentials plan (default for new accounts since 21 Jul 2026)", "$0.16 per 1,000 (first 10M/mo), $0.14 (10M–100M), $0.11 (100M+); no monthly fee"],
  ["Pro plan", "$0.22 per 1,000 (first 10M/mo) + $105 per account per region per month"],
  ["Enterprise plan", "$0.23 per 1,000 (first 10M/mo) + $500 per account per region per month"],
  ["Attachment data", "$0.12 per GB sent"],
  ["Dedicated IP, standard", "$24.95 per IP per month (you manage warm-up)"],
  ["Dedicated IPs, managed", "$15 per account per month + $0.08 per 1,000 emails (first 10M/mo)"],
  ["Virtual Deliverability Manager (SES)", "$0.07 per 1,000 emails (first 10M/mo) + query fees"],
  ["Email Validation", "$0.01 per API validation; Auto Validation $0.01 per 1,000"],
  ["Free tier", "Up to $200 in AWS Free Tier credits for new AWS customers"],
];

// Cost = volume / 1,000 × rate. Excludes attachments, dedicated IPs and add-ons.
const VOLUME_ROWS: Array<[string, string, string]> = [
  ["10,000", "$1.00", "$1.60"],
  ["50,000", "$5.00", "$8.00"],
  ["100,000", "$10.00", "$16.00"],
  ["250,000", "$25.00", "$40.00"],
  ["500,000", "$50.00", "$80.00"],
  ["1,000,000", "$100.00", "$160.00"],
];

export default function AmazonSesPricing2026() {
  return (
    <BlogLayout post={post}>
      <DirectAnswer>
        Amazon SES charges $0.10 per 1,000 outbound emails on à la carte pricing, plus $0.12
        per GB of attachments. Since 21 July 2026, new SES accounts start on the Essentials plan
        at $0.16 per 1,000 (first 10 million a month) unless you switch to à la carte. So
        100,000 emails cost about $10 or $16.
      </DirectAnswer>
      <p className="text-sm text-[#727785] mb-8">
        Prices checked on the{" "}
        <A href="https://aws.amazon.com/ses/pricing/">official Amazon SES pricing page</A> on{" "}
        {AWS_CHECKED}. AWS changes SES pricing from time to time, so confirm on that page before
        you budget.
      </p>

      <H2 id="ses-cost-2026">How much does Amazon SES cost in 2026?</H2>
      <P>
        SES now has two ways to pay. <strong>À la carte</strong> is the old model: $0.10 per
        1,000 emails, with each extra feature billed separately.{" "}
        <strong>Pricing plans</strong> (Essentials, Pro and Enterprise) launched on 21 July 2026
        and bundle features into a higher per-email rate. AWS says new SES accounts, and
        account-and-region combinations with no SES activity since 1 June 2025, start on
        Essentials, and you can switch to à la carte at any time.
      </P>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm text-left border-collapse">
          <caption className="text-left text-xs text-[#727785] mb-2">
            Amazon SES key prices (US$, checked {AWS_CHECKED})
          </caption>
          <thead>
            <tr className="bg-[#f1f5f9]">
              <th className={thCls}>Item</th>
              <th className={thCls}>Price</th>
            </tr>
          </thead>
          <tbody className="text-[#475569]">
            {KEY_FACTS.map(([item, price], i) => (
              <tr key={item} className={i % 2 === 1 ? "bg-[#f8fafc]" : ""}>
                <td className={`${tdCls} font-medium text-[#1e293b]`}>{item}</td>
                <td className={tdCls}>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <P>
        Plan tiers are marginal: each rate applies only to the emails inside that tier. Most cold
        email senders stay well under 10 million emails a month, so only the first-tier rate
        matters.
      </P>

      <H2 id="ses-cost-by-volume">What does SES cost at 10,000 to 1 million emails a month?</H2>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-[#f1f5f9]">
              <th className={thCls}>Emails per month</th>
              <th className={thCls}>À la carte ($0.10 / 1K)</th>
              <th className={thCls}>Essentials ($0.16 / 1K)</th>
            </tr>
          </thead>
          <tbody className="text-[#475569]">
            {VOLUME_ROWS.map(([vol, alc, ess], i) => (
              <tr key={vol} className={i % 2 === 1 ? "bg-[#f8fafc]" : ""}>
                <td className={tdCls}>{vol}</td>
                <td className={`${tdCls} font-medium text-[#1e293b]`}>{alc}</td>
                <td className={`${tdCls} font-medium text-[#1e293b]`}>{ess}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <P>
        These figures cover sending only. Text-only cold emails add almost nothing in attachment
        data. AWS&apos;s own Essentials example (250,000 emails of 32 KB each) comes to $40.96 a
        month: $40.00 for sending and $0.96 for data.
      </P>

      <H2 id="which-plan">Which SES pricing plan should a cold email sender pick?</H2>
      <P>
        If you only need sending, à la carte is the cheapest per email. Essentials adds
        deliverability insights. Pro adds managed dedicated IPs, email validation and global
        inbox placement visibility, for $105 per account per region per month plus a higher
        per-email rate. Enterprise adds multi-region resilience and reputation isolation by
        workload. Check which plan your account is on in the SES console: if you never chose
        one and your account is new, it is probably Essentials.
      </P>

      <H2 id="free-tier">Is there an Amazon SES free tier?</H2>
      <P>
        Not a separate SES allowance any more. AWS&apos;s pricing page says new AWS customers get
        up to $200 in AWS Free Tier credits that can be used on SES. The free plan lasts 6 months
        after account creation, and credits must be used within 12 months. The old offer of
        62,000 free emails a month when sending from EC2 is no longer listed on the SES pricing
        page.
      </P>
      <P>
        The SES sandbox costs nothing extra but only lets you send to verified addresses, up to
        200 messages per 24 hours and 1 message per second. You need production access before
        any outreach.
      </P>

      <BlogCalculatorCTA />

      <H2 id="dedicated-ip">Do you need a dedicated IP for cold email on SES?</H2>
      <P>
        Not at low volume. By default SES sends from IP addresses that AWS manages. A{" "}
        <strong>standard dedicated IP</strong> costs $24.95 per IP per month and you handle
        warm-up and pool management yourself. <strong>Managed dedicated IPs</strong> cost $15 per
        account per month plus $0.08 per 1,000 emails (first 10 million), and SES warms them up
        and scales them for you. A dedicated IP with too little volume is hard to keep warm, so
        it tends to pay off only once you send steady, high volume.
      </P>

      <H2 id="ses-cold-email-rules">Can you use Amazon SES for cold email?</H2>
      {/* TODO(aeo): confirm with Rehan how the Managed SES service handles AWS's opt-in requirement before adding any claim here. */}
      <P>
        Check AWS&apos;s rules before you rely on SES for prospecting. When you request
        production access, AWS asks you to acknowledge that you will only send email to people
        who explicitly requested it and that you handle bounces and complaints. The{" "}
        <A href="https://aws.amazon.com/aup/">AWS Acceptable Use Policy</A> also restricts
        unsolicited mass email. SES places an account under review at a 5% bounce rate or 0.1%
        complaint rate and may pause sending at 10% or 0.5% (
        <A href="https://docs.aws.amazon.com/ses/latest/dg/faqs-enforcement.html">
          SES sending review FAQ
        </A>
        ).
      </P>
      <P>
        If your outreach does not fit those rules, send from Google Workspace or Microsoft 365
        mailboxes instead. LeadSnipper connects Google Workspace, Microsoft 365, Zoho and
        SMTP/IMAP mailboxes. For bounce and complaint plumbing on SES, see{" "}
        <Link
          href="/blog/aws-ses-bounce-complaint-configuration-sets-cold-email-2026"
          className="text-[#0058be] font-medium hover:underline"
        >
          SES bounce and complaint handling with configuration sets
        </Link>
        .
      </P>

      <H2 id="total-cost">What does SES plus a cold email tool cost per month?</H2>
      <P>
        Your total is the SES bill (see the table above) plus your sending software,
        verification credits, sending domains and any dedicated IPs. LeadSnipper sends through
        your connected Google Workspace, Microsoft 365, Zoho or SMTP mailboxes; connecting your
        own SES account is not self-serve, but we can set up a custom connection on request.
        Prefer not to run SES yourself? LeadSnipper&apos;s Managed AWS SES add-on is ₹4,999 a
        month on any paid plan; see <A href="/pricing">pricing</A>. To compare tools at your
        volume, use the <A href="/savings-calculator">savings calculator</A>.
      </P>

      <H2 id="production-access">How do you get SES production access?</H2>
      <ol className="list-decimal pl-6 text-[#475569] space-y-2 mb-6">
        <li>Verify your sending domain in the SES console (AWS says this speeds up approval).</li>
        <li>Open Account dashboard, then Get set up, then Request production access.</li>
        <li>Choose Marketing or Transactional, add your website URL and contacts.</li>
        <li>Accept the acknowledgement about recipients and bounce/complaint handling.</li>
        <li>AWS Support gives an initial response within 96 hours.</li>
      </ol>
      <P>
        Full walkthrough:{" "}
        <Link
          href="/blog/how-to-set-up-aws-ses-for-cold-email-step-by-step"
          className="text-[#0058be] font-medium hover:underline"
        >
          How to set up AWS SES for cold email
        </Link>
        .
      </P>

      <BlogCalculatorCTA />
    </BlogLayout>
  );
}
