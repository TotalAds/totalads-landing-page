import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-sell-seo-services")!;

export default function PostHowToSellSeoServices() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">&quot;We tried SEO before. It didn&apos;t work.&quot; Run an SEO agency long enough and that reply will land in your inbox. To sell SEO services to a skeptical prospect, ask what happened last time, show them one problem you can verify, and propose a small engagement whose deliverables you fully control. I&apos;d leave ranking guarantees out of the conversation entirely.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s the sales process I&apos;d use, from the first reply to a signed proposal, with illustrative conversations along the way.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Find out why the previous SEO work disappointed them</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A bad previous experience can mean many things. The client may have received monthly reports full of charts but no changes to the website. The agency may have published articles unrelated to the client&apos;s services. Or the client may never have implemented the recommendations.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When a prospect says SEO didn&apos;t work before, listen before you pitch. I&apos;d ask what was delivered and what they expected to see, then decide whether you can honestly help.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t criticise the previous provider before you know the facts. Ask:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Sorry to hear that. What did the previous agency actually deliver, and what were you hoping would change?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Then listen for the gap you can address.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What the prospect says</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What it may indicate</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Useful follow-up question</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;We only got reports.&quot;</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Recommendations weren&apos;t implemented</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;Did anyone have access and time to make the changes?&quot;</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;Traffic went up, but leads didn&apos;t.&quot;</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Work focused on irrelevant searches</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;Which enquiries are most valuable to your business?&quot;</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;We were locked into a contract.&quot;</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unclear exit terms</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;What would make a new agreement feel fair?&quot;</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;Nothing happened for months.&quot;</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Expectations or milestones were unclear</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;What updates would you want during the first phase?&quot;</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check a few public facts before the call</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Review the prospect&apos;s main service pages and choose the business priority you want to discuss. You don&apos;t need to prepare a complete free audit.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Look at whether important pages can be found through navigation, whether service pages clearly describe what the company offers, and whether titles and headings match the page. If the prospect later grants access, Google Search Console can show how pages appear in search.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Google&apos;s guide on <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">hiring an SEO</a> is also worth reading before a sales call. It lists questions a business should ask prospective SEOs and warns against those who guarantee rankings or claim a special relationship with Google. Prepare honest answers to those questions yourself.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Run discovery around the business, not your checklist</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start by confirming what the company wants more of. A dental clinic might want more appointments for a particular treatment. A software company might want demo requests from a certain type of buyer.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use these questions:</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Which products or services do you most want to grow?</li><li>How do new customers find you today?</li><li>What SEO or content work have you done before?</li><li>Who can change the website, and how long does approval usually take?</li><li>Which countries or cities do you want customers from?</li><li>How will you decide whether this work is worth continuing?</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Write down the prospect&apos;s own words. If they say &quot;qualified quote requests&quot;, use that phrase in the proposal instead of replacing it with &quot;organic growth&quot;.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Explain one finding in plain language</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Pick a finding connected to the answer. For example:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Your commercial cleaning service and your residential cleaning service share one page. Someone searching for office cleaning has to read through residential details to find out whether you serve businesses. I&apos;d start by checking whether office cleaning deserves its own page.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">This gives the prospect something concrete to react to. It also shows how you think.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Propose a controlled first phase</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A skeptical buyer may not want to sign a long retainer. Offer a first phase with a defined end, then explain what a later phase could include.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Phase 1 proposal: [Company]

Goal: Understand why [priority service] pages are not bringing in relevant enquiries.

What we'll do:
- Review indexing and technical issues on agreed page templates
- Review existing Search Console data, if access is provided
- Map priority services to existing pages
- Deliver a prioritised action list with owners and effort estimates

What you'll receive:
- A written action plan
- A walkthrough call with the person who completed the review

Not included:
- Implementation, unless separately agreed
- Paid advertising management

Timeline: [dates, subject to receiving access]
Fee: [currency and amount]
Decision at the end: You can implement the plan yourself, ask us to implement it, or stop.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Make the stopping option genuine. It reduces pressure and shows that you expect the work itself to justify continuing.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Separate deliverables from outcomes</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Your proposal should state what you&apos;ll produce and what you&apos;ll measure. Deliverables are within your control: pages reviewed, fixes implemented, briefs written, meetings held. Outcomes such as rankings and enquiries also depend on competition, seasonality, the client&apos;s website and changes to search engines.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Commit to</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Report on, but don&apos;t guarantee</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Number and type of pages audited</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Search impressions and clicks</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Specific technical fixes</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Rankings for selected queries</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Content briefs or drafts</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Enquiries attributed to organic search</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Reporting schedule</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Revenue from those enquiries</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Google&apos;s <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">SEO starter guide</a> notes that changes can take time to show an effect and that not every change will have a noticeable impact. Set that expectation early.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Handle common objections without arguing</h2>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">&quot;Can you guarantee we&apos;ll rank?&quot;</strong></p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">No. Nobody outside Google controls its rankings. I can commit to the specific work in this proposal and show you what changed and what we recommend next.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">&quot;Send me your packages.&quot;</strong></p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Happy to. To avoid sending something irrelevant, is your priority fixing technical issues, improving existing service pages, or creating new content? I can outline the option that fits.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">&quot;We don&apos;t have a developer.&quot;</strong></p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Then an audit alone may sit unused. We can either include implementation for a limited set of fixes or give your webmaster a short task list. Which would be easier for your team?</blockquote>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Follow up after sending the proposal</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Send a short note that helps the prospect make a decision. Don&apos;t just ask whether they had a chance to read it.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

One question that may help you compare proposals: who would be responsible for implementing the fixes? In our plan, each recommendation lists the person or team needed, so you can see how much work falls on [Company].

If you'd like, I can walk through the first-phase priorities in a short call.

[Name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the prospect declines, ask what made them decide against it, and accept the answer without pushing. Record common reasons to improve your offer. For writing the initial outreach that starts these conversations, see <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">how to get US clients from India</Link> and our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the prospect goes quiet after that follow-up, send one final message that makes it easy to close the conversation. For example: &quot;Should I leave this proposal here for now and check back only if your priorities change?&quot; Then stop the sequence. A respectful ending is especially important with buyers who already feel overwhelmed by SEO pitches.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep SEO sales conversations organised</h2>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper helps Indian agencies send outreach from their own inboxes, schedule follow-ups and manage replies in a unified inbox. If it fits your sales process, <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> with no card required, or see <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing</Link>.</p>
    </BlogLayout>
  );
}
