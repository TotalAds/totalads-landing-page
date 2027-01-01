import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-kpis")!;

export default function PostColdEmailKpis() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Look at your campaign dashboard, then look at your sales calendar. If the dashboard is busy and the calendar is empty, sending more emails won&apos;t fix much. The cold email KPIs that matter are the ones that tell you what to do next: bounce and complaint rates for sending health, positive replies for message relevance, meetings held for sales progress, and cost per qualified meeting for business value. That&apos;s the shortlist I&apos;d use for a weekly review.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Give every KPI a decision</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Before adding a metric to your dashboard, finish this sentence: &quot;If this number changes, we will...&quot; If nobody can name an action, move that metric out of the main view.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">KPI</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">How to calculate it</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Decision it supports</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Bounce rate</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Bounced emails / emails sent × 100</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Pause and inspect the list or sending setup</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Complaint rate</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Spam complaints / emails delivered × 100, depending on the source</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Review targeting, relevance and opt-out handling</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Positive reply rate</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unique positive replies / delivered prospects × 100</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Keep or revise the audience and offer</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meeting booking rate</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospects booking a meeting / delivered prospects × 100</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Check whether interest turns into a next step</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meeting show rate</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meetings held / meetings scheduled and due × 100</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Improve reminders and scheduling</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Qualified meeting rate</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Qualified meetings / meetings held × 100</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Adjust targeting with the sales team</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Cost per qualified meeting</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Total campaign cost / qualified meetings</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Decide whether the campaign is economical</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Use one definition for each metric across campaigns. If your email provider calculates complaints differently from your sending tool, label the source rather than combining the figures.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Separate health metrics from outcome metrics</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Think of your dashboard as two panels.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Health metrics</strong> warn you about damage. These include bounces, complaints, opt-outs and disconnected mailboxes. Check them frequently because waiting until the end of the month can allow a bad list to affect more recipients.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Outcome metrics</strong> show whether the campaign creates useful conversations. These include positive replies, held meetings, qualified opportunities and revenue. They take longer to appear, so review them after prospects have had time to respond.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s email sender guidelines</a> tell senders to keep spam rates reported in Postmaster Tools below 0.10% and avoid reaching 0.30% or higher. Those are specific Google requirements for the data it reports, not a target to aim for. See our <Link href="/blog/google-postmaster-tools-cold-email-setup-guide" className="text-[#0058be] font-medium hover:underline">Google Postmaster Tools setup guide</Link> for where to find that information.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Follow the funnel with a worked example</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a hypothetical campaign. All figures are illustrative.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Prospects contacted:             400
Prospects delivered:             392
Positive replies:                 20
Meetings booked:                  10
Meetings held:                     8
Qualified meetings:                6
Total campaign cost:         Rs 30,000`}</code></pre>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Positive reply rate: 20 / 392 × 100 = <strong className="text-[#1e293b]">5.1%</strong>, approximately.</li><li>Meeting booking rate: 10 / 392 × 100 = <strong className="text-[#1e293b]">2.6%</strong>, approximately.</li><li>Meeting show rate: 8 / 10 × 100 = <strong className="text-[#1e293b]">80%</strong>.</li><li>Qualified meeting rate: 6 / 8 × 100 = <strong className="text-[#1e293b]">75%</strong>.</li><li>Cost per qualified meeting: Rs 30,000 / 6 = <strong className="text-[#1e293b]">Rs 5,000</strong>.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Include the costs you actually bear: team time, sending tools, mailbox subscriptions, domains and data purchases. If your agency reports profitability, separate your internal delivery cost from the fee charged to the client. If no qualified meetings occurred, report the spend and zero meetings instead of dividing by zero.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Diagnose the drop between stages</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A funnel becomes useful when you look at where progress stops.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Many deliveries, few positive replies:</strong> review the audience and the offer. Also check whether emails may be landing in spam.</li><li><strong className="text-[#1e293b]">Positive replies, few bookings:</strong> read the conversations. Is the team answering slowly, asking too many questions or making scheduling difficult?</li><li><strong className="text-[#1e293b]">Many bookings, many no-shows:</strong> check confirmation messages, time zones and the delay between booking and meeting.</li><li><strong className="text-[#1e293b]">Many meetings, few qualified:</strong> compare the prospect criteria with the sales team&apos;s definition of a good fit.</li><li><strong className="text-[#1e293b]">Qualified meetings, high cost:</strong> look at research time and manual work, not only sending volume.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Change one part of the process at a time where possible. Otherwise, next week&apos;s results won&apos;t tell you which change helped.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A quick shareable rule for the team</h3>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">If sending health gets worse, pause. If positive replies are weak, revisit the audience or offer. If meetings are weak despite interest, inspect the conversation and handoff. If qualified meetings are too expensive, review targeting and delivery costs.</blockquote>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Treat opens and clicks as supporting signals</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Open and click data can help investigate a problem, but neither proves that a buyer wants to talk. <a href="https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Apple explains</a> that Mail Privacy Protection prevents senders from learning whether a user opened an email.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Volume is also only context. Track emails sent to plan capacity and billing, but don&apos;t reward a team solely for sending more. A higher sending count can hide declining relevance.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Build a weekly scorecard</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use a compact sheet with the current period, a comparison period, the raw counts and an action column.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d put fewer numbers in the weekly review if the team isn&apos;t acting on most of them. Every metric you keep should have a person who checks it and a decision attached to it.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Campaign:
Review period:
Owner:

KPI | This period | Previous period | Target or alert | Action
Bounces / emails sent |
Complaints |
Positive replies / delivered prospects |
Meetings booked |
Meetings held / meetings due |
Qualified meetings / meetings held |
Cost / qualified meetings |

Main decision this week:
Person responsible:
Review date:`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Set initial targets from your own completed campaigns with similar audiences. Different markets and offers produce different results, so an unexplained benchmark copied from another company can push you toward the wrong decision.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For health alerts, choose conservative internal thresholds and document them. Our <Link href="/blog/cold-email-bounce-rate" className="text-[#0058be] font-medium hover:underline">cold email bounce rate guide</Link> explains how to investigate an increase.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Review on three different schedules</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Each sending day:</strong> check bounces, complaints, pauses and mailbox connection errors.</li><li><strong className="text-[#1e293b]">Each week:</strong> review positive replies, bookings, held meetings and response handling.</li><li><strong className="text-[#1e293b]">Each month:</strong> review qualified opportunities, costs and revenue from campaigns that have matured.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the time window consistent. If a meeting is booked this week for next month, count the booking now and evaluate attendance after the meeting date. For cancellations and rescheduling, decide whether the original meeting counts as due and apply that rule consistently.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Questions for your weekly review</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Did any health metric require a pause?</li><li>Which audience produced qualified conversations?</li><li>Where did prospects drop out between reply and meeting?</li><li>What will we change, and who owns the change?</li><li>Which metric will show whether that change worked?</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">If your team also needs to connect these metrics to a meeting target, see our guide to <Link href="/blog/outbound-stack-20-meetings-per-month" className="text-[#0058be] font-medium hover:underline">building an outbound stack</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper includes campaign analytics and can automatically pause sending when bounce or complaint thresholds are reached. Compare plans on <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper pricing</Link>, or <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try LeadSnipper for 14 days</a> with no card required.</p>
    </BlogLayout>
  );
}
