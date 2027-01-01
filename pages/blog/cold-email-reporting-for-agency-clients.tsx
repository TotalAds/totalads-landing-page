import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-reporting-for-agency-clients")!;

export default function PostColdEmailReportingForAgencyClients() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Does your client have to dig through a spreadsheet to learn whether your campaign booked any meetings? Then the report has too much data and too little information. A useful cold email report for agency clients shows who you contacted, how many responded positively, which meetings were booked and held, and what you&apos;ll change next. I&apos;d keep the same definitions every week, too.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Agree on reporting rules during onboarding</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Most reporting disagreements start before the first report is sent. The agency counts a booked meeting, while the client counts only meetings that were attended and matched its target customer. Both can be correct under their own definitions.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write down these agreements at kickoff:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The reporting period and the day the client receives the report.</li><li>The time zone used for dates, especially when your team is in India and the client is in the US, UK or UAE.</li><li>Definitions for delivered prospects, positive replies, qualified leads and meetings.</li><li>Who confirms whether a meeting happened and whether it was qualified.</li><li>Which people receive the report and through which channel.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">For meeting qualification, use criteria specific to the client, such as company type, job role, location and stated need. Give the client a simple way to reject a meeting and provide a reason.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Structure the report around decisions</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d send the client the main result in the first few lines. Put the supporting tables underneath for anyone who wants to inspect the details.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Put a short summary first. A busy client should understand the week without studying every table.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Summary:</strong> what happened and the main outcome.</li><li><strong className="text-[#1e293b]">Results:</strong> activity, replies and meetings for this period and to date.</li><li><strong className="text-[#1e293b]">Learnings:</strong> what prospects said, grouped into themes.</li><li><strong className="text-[#1e293b]">Sending health:</strong> bounces, complaints and any paused campaigns.</li><li><strong className="text-[#1e293b]">Next actions:</strong> what your agency will do and what you need from the client.</li></ol>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Metric</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Suggested definition</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Why the client needs it</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospects contacted</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unique people sent a first email</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shows how much of the target market was reached</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Emails sent</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">All initial emails and follow-ups</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shows total sending activity</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Human replies</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unique prospects who wrote back, excluding autoresponders</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shows engagement</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Positive replies</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unique prospects expressing interest or making a useful referral</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shows potential demand</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meetings booked</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meetings scheduled during the period</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shows pipeline activity</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meetings held</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Booked meetings that took place</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Confirms actual sales conversations</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Qualified meetings</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Held meetings matching agreed criteria</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Connects outreach to the client&apos;s sales process</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Bounces and opt-outs</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Failed deliveries and requests to stop</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shows list quality and campaign risks</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Opens are optional. <a href="https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Apple&apos;s Mail Privacy Protection documentation</a> explains that the feature hides whether a recipient opened an email from the sender. If you include opens, label them as an approximate signal and don&apos;t make them the headline.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use a consistent weekly report template</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The figures below are hypothetical and included only to demonstrate the format.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Client: Northline Software
Reporting period: 4-10 January 2027 (all dates IST)
Prepared by: [Account manager]

SUMMARY
We launched the first campaign to UK operations managers.
Two meetings were booked, and one has already taken place.

RESULTS
Prospects contacted: 200
Emails sent: 320
Delivered prospects: 196
Human replies: 10
Positive replies: 4
Meetings booked: 2
Meetings held: 1
Bounces: 4
Opt-outs: 2

WHAT PROSPECTS SAID
Two prospects asked whether the service supports smaller warehouses.
Several negative replies said the company already uses an internal team.

SENDING HEALTH
Four addresses hard-bounced and were suppressed.
No campaigns were paused this week.

NEXT WEEK
Test a second opening focused on smaller warehouse teams.
Continue scheduled follow-ups to the current group.

NEEDED FROM CLIENT
Confirm whether companies with fewer than 20 employees are a fit.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Check arithmetic before sending. In this example, 200 contacted minus 4 bounces gives 196 delivered prospects. Also make sure weekly and cumulative figures reconcile.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Show both weekly activity and campaign cohorts</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Weekly activity answers what your team did. Campaign cohorts answer how a particular group of prospects performed.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If all replies received this week are divided by all emails sent this week, the result can still be misleading because follow-ups increase the email count. Calculate reply rate using unique prospects, and state the denominator beside the percentage.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For a monthly review, add a cohort table:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">First contact week</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Delivered prospects</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Human replies to date</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Meetings to date</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Status</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">4 January</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">196</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">10</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">2</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">In progress</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">11 January</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">180</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">6</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">1</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">In progress</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">These are also illustrative figures. Mark recent cohorts as in progress so the client doesn&apos;t compare them directly with completed campaigns. Our guide to <Link href="/blog/outbound-stack-20-meetings-per-month" className="text-[#0058be] font-medium hover:underline">building an outbound process for meetings</Link> can help you connect campaign planning to meeting goals.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write commentary that explains rather than excuses</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Bad commentary repeats the table: &quot;We sent 320 emails and received 10 replies.&quot; Useful commentary connects an observation to an action.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Operations managers asked about support for smaller teams. We will test an opening written for that group next week, while keeping the same sender and follow-up schedule.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Separate facts from interpretations. &quot;Four prospects mentioned budget&quot; is a fact you can verify in the inbox. &quot;The whole market is too expensive&quot; is a conclusion that needs more evidence.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Report problems early. If a campaign pauses because bounces increase, tell the client what happened, what you stopped and when you&apos;ll reassess. See <Link href="/blog/cold-email-bounce-rate" className="text-[#0058be] font-medium hover:underline">how to investigate cold email bounce rate</Link> for the diagnostic steps.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose weekly and monthly detail levels</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Weekly:</strong> short progress update, meetings, blockers and immediate changes.</li><li><strong className="text-[#1e293b]">Monthly:</strong> completed campaign comparisons, audience and message learnings, sending health and the plan for the next month.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">A PDF works well as a fixed snapshot for a meeting. A shared spreadsheet is more useful when the client wants to inspect individual leads or update meeting outcomes. If you provide both, make clear which one is the source of truth.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Protect client data</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Send each report only to approved recipients for that client. Remove another client&apos;s names from examples, and avoid attaching a full export when a summary is enough. If the client needs a lead list, share it through an access-controlled file.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Before sending, run this checklist:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Client name, date range and time zone are correct.</li><li>Counts match the underlying campaign data.</li><li>Automatic replies are excluded from human replies.</li><li>Booked, held and qualified meetings are separate.</li><li>Issues and paused campaigns are disclosed.</li><li>Next steps have owners.</li><li>Attachments and access permissions are checked.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper provides campaign analytics, with PDF reports and Google Sheets sync on eligible plans, helping agencies prepare updates from their own sending accounts. Compare the available options on our <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing page</Link>.</p>
    </BlogLayout>
  );
}
