import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-upsell-agency-clients")!;

export default function PostHowToUpsellAgencyClients() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To understand how to upsell agency clients without being pushy, start by getting the current service right. Then look for a problem the client has already mentioned, and offer one additional piece of work that addresses it. If you can&apos;t explain why the client needs it now, don&apos;t pitch it yet.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Existing clients already know how you work. That makes the conversation easier, but it also means a careless pitch can damage trust you&apos;ve spent months building.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Upselling vs cross-selling: what&apos;s the difference?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Upselling expands what the client already buys from you. Cross-selling adds a different service. Both can be reasonable, as long as the recommendation follows from the client&apos;s needs.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Current service</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Upsell</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Cross-sell</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">SEO for one country</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Add another language or region</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Paid search management</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Cold email for one offer</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Run campaigns for a second product line</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Redesign the landing pages</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Monthly website maintenance</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Add more frequent support</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Write new service-page content</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d usually offer an upsell before a cross-sell. It&apos;s closer to work the client has already seen you do, so there&apos;s less uncertainty for both sides.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to upsell agency clients: signs they need more</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Listen during normal calls and read the questions clients send between meetings. You don&apos;t need a special sales script to notice these signals.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The client asks your team to do the same out-of-scope task repeatedly.</li><li>They&apos;re launching a product, entering a new country, or hiring sales staff.</li><li>Your reports show a bottleneck outside the current scope.</li><li>They ask whether you also handle another type of work.</li><li>The current package regularly reaches its agreed limit.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a hypothetical example. A Mumbai agency runs cold email for a UK logistics software company. The client starts receiving replies from prospects who want to see pricing examples, but its website doesn&apos;t have a page explaining them. The agency could suggest creating that page. The suggestion comes from conversations the client already knows about.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t manufacture urgency from a weak report. If one campaign had a quiet week, investigate the campaign first.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check your own delivery before proposing anything</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Before making an offer, ask your team a few blunt questions. Are deliverables on time? Are invoices and reports clear? Is there an unresolved complaint? Do you have capacity to take on the extra work?</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the answer to any of these is uncomfortable, fix that first. Selling more to a client who&apos;s unhappy with the basics is likely to make things worse.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also check the contract. Some agreements restrict additional services, set approval procedures, or require a formal change order. If the new work involves personal data, review whether your existing data processing terms cover it. The <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s guidance on controller and processor contracts</a> lists details such as the nature and purpose of processing, which may need updating if the work changes.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Access is another practical issue. Give team members only the permissions needed for the new task. NIST&apos;s <a href="https://csrc.nist.gov/pubs/sp/1300/final" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">small business cybersecurity guidance</a> is a useful reference for reviewing access controls as your work with a client expands.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Bring it up as a question during a review</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A monthly review is a natural setting because you&apos;re already discussing results and priorities. Leave the proposal until you&apos;ve covered the existing work.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You might say:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">A few prospects asked for pricing examples this month. We don&apos;t currently have a page we can send them to. Is that something your sales team is also hearing on calls?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Then wait. If the client says no, or says they&apos;re already fixing it internally, move on. If they say yes, ask a little more about the problem before describing your solution.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This approach also helps when the client has a tight budget. You may learn that they&apos;d rather replace a low-value task than add spending. That&apos;s still a useful outcome.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write an upsell email with one clear offer</h2>
      <p className="text-[#475569] leading-relaxed mb-4">After the client shows interest, send a short written proposal. Don&apos;t include a catalog of every service your agency offers.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Proposal for a pricing examples page

Hi Daniel,

Following our review, here's a proposal for the page we discussed.

Why now: prospects on recent calls have asked for examples of how
your pricing works, and we don't have a dedicated page to share.

What we'd deliver:
- One pricing examples page, drafted with input from your sales team
- Two rounds of revisions
- Upload to your website after your approval

Timeline: two weeks after we receive your input
Fee: [fixed fee]
Payment: [payment terms]

This would be separate from our current monthly campaign work.
If you'd like to go ahead, reply to approve and we'll schedule it.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">A fixed-price project is often a good first add-on because the client can judge it without committing to a larger monthly retainer. If the work is ongoing, explain how the monthly fee would change.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When the client asks for extra work themselves</h2>
      <p className="text-[#475569] leading-relaxed mb-4">These requests often arrive casually: &quot;Could you also add two more markets to this campaign?&quot; It&apos;s tempting to say yes immediately, especially if you like the client.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use a response that keeps things friendly and clear.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Daniel,

Yes, we can add those markets. Our current scope covers the UK only,
so adding Germany and France would need extra research and copy.

I can either swap one of this month's planned tests for the new
markets, or add both markets for [fee]. Which would you prefer?

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">For a truly tiny request, you may choose to do it as a favor. Make clear that it&apos;s a one-time favor if you don&apos;t want it to become a recurring expectation.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Price the work and plan the handoff</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Estimate the additional hours separately, including meetings and reporting. You may save some setup time because you know the client, but don&apos;t assume the whole project will be cheaper to deliver. If you&apos;re billing internationally, keep currency and payment terms consistent with the main agreement; see <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">pricing agency services in USD</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Once approved, update the scope document and tell everyone delivering the account. A salesperson agreeing to extra work without informing the delivery team is how deadlines slip. For agencies handling several accounts, a consistent <Link href="/blog/manage-cold-email-multiple-agency-clients" className="text-[#0058be] font-medium hover:underline">multi-client management process</Link> keeps those changes visible.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Report on the new work separately for the first month or two. Your existing <Link href="/blog/cold-email-reporting-for-agency-clients" className="text-[#0058be] font-medium hover:underline">client report</Link> can include a short additional section so the client can see what the extra fee covers.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Know when to leave it alone</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If the client declines, thank them and continue with the agreed work. Don&apos;t repeat the same offer at every meeting.</p>
      <p className="text-[#475569] leading-relaxed mb-4">And don&apos;t upsell just to save a client who&apos;s about to leave. Ask why they&apos;re leaving. Adding another service rarely fixes dissatisfaction with the current one.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Manage additional outbound work</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re expanding outbound work across client accounts, LeadSnipper offers client workspaces, campaign analytics, and automated follow-ups from your own sending inboxes. Check the <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">plans and pricing</Link> to see which setup fits your agency.</p>
    </BlogLayout>
  );
}
