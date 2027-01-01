import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-follow-up-after-sending-a-proposal")!;

export default function PostHowToFollowUpAfterSendingAProposal() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">The simplest way to handle how to follow up after sending a proposal is to book a review before you send it, then use that date as your first check-in. If you missed that step, write after two or three business days with a specific question about the proposal. Don&apos;t just ask whether they&apos;ve had a chance to look.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Agency owners often talk about this silence as a rejection. It might be. But the proposal could also be sitting with a partner, or the buyer may be unsure about one line in the scope. Your follow-up should make it easy for them to tell you which.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Set up the follow-up before you hit send</h2>
      <p className="text-[#475569] leading-relaxed mb-4">At the end of your discovery or scoping call, ask:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">I&apos;ll send the proposal on Wednesday. Would Thursday or Friday work better for a 15-minute call to go through it?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">If they don&apos;t want another call, ask when they&apos;d be able to share feedback by email. Put that date in your task list immediately.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When sending the document, include a short cover note that names the decision you need. For example: &quot;The attached proposal covers the four service pages we discussed. The main choice is between the two launch dates in section three.&quot; That&apos;s easier to respond to than a PDF with no explanation.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to follow up after sending a proposal: sample proposal follow-up schedule</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a schedule I&apos;d use for a typical agency deal. These are suggested working intervals, not rules, so adjust them to what the buyer tells you.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">When</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Message</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Purpose</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Day 0</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Proposal cover email</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Confirm contents and review date</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Day 2 or 3</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">First check-in</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ask about one specific part</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Day 5 to 7</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Helpful clarification</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Remove a likely concern</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Day 10 to 12</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Decision check</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Learn whether the project is still active</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Day 15 to 18</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Final note</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Close politely and leave the door open</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Count from the day you sent the proposal, and move messages that land on weekends or holidays. If the buyer says, &quot;Our finance meeting is on the 20th,&quot; throw out this table and follow up on the 21st.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Check timing on the buyer&apos;s side too. Our guide to the <Link href="/blog/best-time-to-send-cold-emails-from-india-us-uk" className="text-[#0058be] font-medium hover:underline">best time to send emails from India to the US and UK</Link> covers the time zone differences.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Proposal follow-up email templates for each stage</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Let&apos;s say a Jaipur SEO agency sent a proposal to a law firm in Manchester. The proposal covers a technical audit, updates to three practice-area pages, and monthly reporting. All the messages below stay in the same email thread.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">1. The first check-in</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Oliver,

Did the section on updating your practice-area pages match what
you and your partners had in mind?

If you need to change the order of the work, I can adjust the plan
before your review.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">One question is enough. If you ask about price, timeline, and scope in the same email, the buyer has to compose a small essay to reply.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">2. The clarification</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Use this when you noticed a concern during the earlier conversation.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Oliver,

You mentioned that your team would need to approve content before
anything goes live. I wanted to confirm how we'd handle that.

We'd share drafts in one document, your team would leave comments,
and we'd publish only after one named person approves. You'd keep
admin access to the website throughout.

Would this approval process work for your partners?

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only add information that relates to something they said. Sending an unrelated blog post just to appear in their inbox again doesn&apos;t help much.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">3. The decision check</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Oliver,

I wanted to check where the website project stands. Is it still
something you want to start this month, or has the timing changed?

If it's been pushed back, tell me roughly when to reconnect and
I'll leave it until then.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Giving people an easy way to postpone can feel risky. I&apos;d still do it. A clear &quot;not now&quot; lets you plan your team&apos;s workload.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">4. The final follow-up email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Oliver,

I haven't heard back, so I'll assume this isn't a priority right now
and won't send more follow-ups about the proposal.

If you'd like to revisit the audit or the page updates later, just
reply here and we'll pick it up from where we left off.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Then actually stop. If they return later, confirm the scope is still valid before reusing old pricing. For prospects who never replied to your initial outreach, these <Link href="/blog/cold-email-breakup-email-templates" className="text-[#0058be] font-medium hover:underline">cold email breakup templates</Link> are a better fit.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to respond when they say it&apos;s too expensive</h2>
      <p className="text-[#475569] leading-relaxed mb-4">At least a price objection is a real conversation. Ask what&apos;s behind it before changing anything.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Oliver,

Thanks for being upfront about the budget. Is the overall amount
outside what you've set aside, or are you unsure whether the
proposed work will be useful enough?

If it's the budget, we could start with the technical audit only
and decide on the page updates after that. I'll keep the monthly
fee the same for the full scope because it reflects the work involved.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Reducing scope is usually cleaner than cutting your fee for the same work. You can also check whether currency, bank charges, or payment schedules caused confusion; see <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">how to price agency services in USD</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What if your contact needs to convince someone else?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Offer a short summary they can forward internally. Don&apos;t ask to be added to every meeting by default.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Here's a short summary you can forward to the other partners:

The first phase covers a technical SEO audit and a prioritized list
of fixes. Your team approves all changes before publication. The
fee and timeline are listed on page two of the attached proposal.

Happy to answer any questions they have by email.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If they copy a new person into the thread, bring that person up to speed in two sentences. Don&apos;t assume they&apos;ve read everything above.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A few habits that hurt otherwise good proposals</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid guilt trips like &quot;This is my fourth attempt to reach you.&quot; Fake deadlines are worse. If your quote expires because your team&apos;s availability will change, say that and give the real date.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t treat email opens as proof that someone read your proposal. Tracking can be unreliable, and &quot;I saw you opened this three times&quot; is a creepy thing to write anyway.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Before each follow-up, read the whole thread. Check whether a colleague already replied, whether the buyer sent a message to another inbox, and whether anything changed in the project. If you&apos;re emailing US contacts for commercial purposes, honor opt-out requests; the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guidance</a> explains the requirements.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Finally, keep a note whenever a proposal is lost: price, timing, scope, chose another provider, or unknown. After a handful of deals, you&apos;ll see whether your proposals need rewriting or whether the same unspoken concern keeps coming up.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep outreach and replies organized</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Manual follow-ups are easy to forget once several deals are open. LeadSnipper handles <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">cold email outreach</Link> and follow-ups from your existing inboxes, with replies collected in a unified inbox. For proposals, I&apos;d still write each message yourself and use the inbox to keep track of the conversation. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Start a 14-day free trial</a> if you want to see how it fits.</p>
    </BlogLayout>
  );
}
