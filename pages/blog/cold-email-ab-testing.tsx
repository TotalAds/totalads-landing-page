import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-ab-testing")!;

export default function PostColdEmailAbTesting() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Three extra replies. That&apos;s often enough to make one cold email look like the winner, even when the difference is mostly luck. To run a cold email A/B test you can trust, change one element, randomly split similar prospects between two versions, and choose your success metric before launch. Then give both versions equal time. I&apos;d only call a winner after checking whether the difference is meaningful.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose one question worth testing</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A useful test starts with a specific hypothesis. Changing the subject line, opening paragraph and call to action together may produce a better email, but you&apos;ll not know which change helped.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Start with a meaningful difference rather than a tiny rewrite. Examples:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Offer:</strong> testing an audit versus a done-for-you proposal.</li><li><strong className="text-[#1e293b]">Opening:</strong> a role-specific problem versus a general observation about the company.</li><li><strong className="text-[#1e293b]">Call to action:</strong> asking whether the topic is relevant versus asking for a meeting.</li><li><strong className="text-[#1e293b]">Length:</strong> a short message versus a longer one with supporting detail.</li><li><strong className="text-[#1e293b]">Timing:</strong> morning delivery versus afternoon delivery in the buyer&apos;s time zone.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Write the hypothesis in plain language:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">For marketing managers at UK ecommerce companies, asking whether checkout emails are a priority will produce more positive replies than asking directly for a 30-minute call, because answering a short question takes less effort.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">If you have not found a message that gets any relevant conversations, focus on targeting and your offer first. Split testing a message sent to the wrong people won&apos;t fix the list.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write the two versions</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the sender, audience, timing and sequence the same. Here&apos;s a hypothetical pair in which only the closing question changes.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Version A</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: checkout emails at Northline

Hi {{first_name}},

I noticed Northline offers several subscription products. Does your team have a set process for following up when a customer leaves checkout?

Would you be open to a 30-minute call next week?

Riya`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Version B</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: checkout emails at Northline

Hi {{first_name}},

I noticed Northline offers several subscription products. Does your team have a set process for following up when a customer leaves checkout?

Is improving checkout follow-up a priority for your team this quarter?

Riya`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only use a personalization line like the one above if you&apos;ve checked that it&apos;s true for the recipient. Limit your test list to companies where the observation applies.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Split the audience fairly</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Random assignment matters. If version A goes to your best-researched prospects and version B goes to the remainder, the result mixes list quality with message quality.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Clean the list and remove duplicates, existing customers and opted-out contacts.</li><li>Add a random number to each row in your spreadsheet, sort by it, and assign alternating rows to A and B.</li><li>If you contact several people at one company, consider assigning the whole company to one version.</li><li>Distribute A and B across the same sending mailboxes, or balance mailboxes between versions.</li><li>Launch both versions at the same time.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">For a mixed US and UK list, assign versions separately within each country so neither version receives most of one market. The same approach works for different job levels or company sizes.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Decide the metric and stopping rule before launch</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Choose one primary metric. Positive reply rate is usually more useful for sales outreach than opens, because a subject line can attract curiosity without attracting interest. Define a positive reply in advance, for example a prospect who asks for details, agrees to talk or refers you to the right colleague.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Metric</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Role in the test</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Positive replies per delivered prospect</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Primary measure of useful interest</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">All human replies per delivered prospect</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shows overall response to the message</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meetings held</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Later indicator; record it after calls happen</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Bounces, opt-outs and complaints</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Safety checks that can stop a test</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Apple explains in its <a href="https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Mail Privacy Protection overview</a> that the feature prevents senders from seeing whether a recipient opened an email. That&apos;s another reason not to rely on open rates alone.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write down how many prospects each version will receive and how long you&apos;ll wait. Base the sample on the smallest improvement that would change your decision. Smaller improvements require larger samples to detect.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Read the results carefully</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose a hypothetical test gives version A 6 positive replies from 100 delivered prospects and version B 9 from 100. Version B looks better, but a difference of three people is weak evidence.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Compare proportions with a statistical test after collecting the planned sample. The <a href="https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/binotest.htm" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">NIST dataplot reference on binomial tests</a> explains the underlying idea of testing proportions; for two independent groups, use a two-proportion test or Fisher&apos;s exact test, which is suitable for small counts.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid checking results every few hours and stopping as soon as one version moves ahead. Repeated checking increases the chance of declaring a winner because of random variation. The exception is a safety problem: if bounces or complaints rise, pause immediately and investigate. Our guide to <Link href="/blog/cold-email-bounce-rate" className="text-[#0058be] font-medium hover:underline">cold email bounce rate</Link> explains how to diagnose that.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Five mistakes that spoil a good test</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Running versions in different weeks.</strong> Holidays, news and list changes can affect the outcome.</li><li><strong className="text-[#1e293b]">Sending different follow-ups.</strong> Match the rest of your <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">follow-up sequence</Link>, or clearly make the follow-up itself the thing you&apos;re testing.</li><li><strong className="text-[#1e293b]">Counting automatic replies.</strong> Exclude out-of-office messages from human reply counts in both versions.</li><li><strong className="text-[#1e293b]">Changing classification rules.</strong> Use the same definitions for positive and negative replies throughout.</li><li><strong className="text-[#1e293b]">Applying a result everywhere.</strong> A winner among UK ecommerce marketers may not work for US software founders.</li></ul>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">If your list is too small</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If you don&apos;t have enough prospects to run a meaningful test, I&apos;d skip formal A/B testing for that campaign. Read the replies you do get and use them to improve the next version.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Small agencies often target narrow markets. You may not have enough prospects for a conclusive experiment. In that case, run both versions only if you&apos;re comfortable treating the outcome as exploratory.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Another option is to read every reply and note objections, questions and referrals. Combine those qualitative observations across similar campaigns. When a test is inconclusive, keep the simpler or safer version and record that no clear winner emerged. That&apos;s a valid result.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep a simple experiment log</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Record each test in one row with these fields:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Test ID | Audience | Hypothesis | Change made
Primary metric | Planned sample | Start date | Review date
Results for A | Results for B | Decision | Next action`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Also save the exact copy of both versions. Without it, next month&apos;s team may know that B won but not which B was tested.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pre-launch checklist</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>One variable differs between versions.</li><li>Prospects are randomly assigned.</li><li>Both versions use comparable senders and schedules.</li><li>The primary metric, sample and end date are written down.</li><li>Preview emails render correctly for every variant.</li><li>Pause conditions for bounces and complaints are agreed.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper offers spintax and personalization, buyer-timezone scheduling and campaign analytics for email sent from your own inboxes. Explore our <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">cold email software</Link> or <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> to run your next campaign.</p>
    </BlogLayout>
  );
}
