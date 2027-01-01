import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-first-line-personalization")!;

export default function PostColdEmailFirstLinePersonalization() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">&quot;I love your amazing website.&quot; Would you keep reading after that? Neither would I. A good cold email first line points to one specific fact about the recipient&apos;s business and explains why you&apos;re writing to them.</p>
      <p className="text-[#475569] leading-relaxed mb-4">The openers and emails below use fictional details or placeholders, so borrow their shape if you like, but only keep a line whose facts are true for your recipient.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A simple formula for the opening</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use this structure:</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">[Verified observation] + [why it relates to your message]</strong></p>
      <p className="text-[#475569] leading-relaxed mb-4">The first part proves you looked at the business. The second part, usually the next sentence, connects that detail to your offer. If you could paste the same opener into an email selling a completely different service, it&apos;s probably too loosely connected.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For example:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Your [Company] careers page lists an opening for a website content editor.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Then connect it:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">We help ecommerce teams rewrite product and category pages while they hire, so I thought I&apos;d introduce myself.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">If the next sentence suddenly pitches accounting software, the opening feels pasted on.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Where to find a useful detail</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Say you&apos;re a Jaipur SEO shop writing to a law firm in Leeds. If you&apos;ve checked that one of its service pages is missing useful information, I&apos;d mention that specific gap instead of adding three sentences of praise about the website.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Open the prospect&apos;s website and visit the page closest to what you sell, such as a service page, product page or contact page.</li><li>Check company news, press releases or the company blog for recent changes.</li><li>Look at public job postings to see what the team is building or struggling to staff.</li><li>Read a professional post or interview if the person publishes under their own name.</li><li>Record the detail and its source URL in your prospect sheet so you can check it later.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Stick to business information. Commenting on someone&apos;s family, location outside work or personal photos can feel intrusive coming from a stranger. The UK&apos;s <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO guidance on direct marketing by electronic mail</a> is also a reminder that personal data, including business email addresses that identify an individual, must be handled under data protection rules.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Copy-ready first line examples by situation</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Website or product observation</h3>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;I noticed that [Company]&apos;s collection pages use the same description across several categories.&quot;</li><li>Example: &quot;On your [service] page, the pricing questions are answered only after the contact form.&quot;</li><li>Example: &quot;Your new [product] page includes a detailed sizing guide, which made the product easy to compare.&quot;</li></ul>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Recent company change</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Use a change that&apos;s recent and relevant to your offer:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;I saw that [Company] opened a second location in [city] this month.&quot;</li><li>Example: &quot;[Company]&apos;s announcement about shipping to [country] caught my attention.&quot;</li><li>Example: &quot;I read that you&apos;re moving your customer portal to a new platform this quarter.&quot;</li></ul>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Hiring signal</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Treat a job advert as a clue, not proof:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;Your job post for a senior SEO specialist mentions rebuilding the site&apos;s internal links.&quot;</li><li>Example: &quot;I saw [Company] is hiring designers for its [product line].&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Hiring doesn&apos;t mean a company wants an outside agency. Phrase your offer as an option, and don&apos;t assume the team is behind schedule.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Content the prospect published</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Pick up on one idea they actually shared:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;In your article on [topic], you described how [Company] separates support requests from sales enquiries.&quot;</li><li>Example: &quot;Your point in [interview] about keeping onboarding simple made me look at [Company]&apos;s signup flow.&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Mention the actual idea, not just the title, so the reader can tell you read it.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you found very little</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Be straightforward about why you&apos;re writing:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;I&apos;m writing because [Company] provides [service] to customers in [city], and our studio works on websites for that type of business.&quot;</li><li>Example: &quot;We design booking websites for independent clinics, and [Company]&apos;s [city] practice looks like a close fit.&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">A transparent reason is better than forced personalization.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Before and after examples</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Weak opener (example)</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Why it falls flat</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Rewritten example</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I love your website!</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Could be sent to anyone</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your case studies explain each project&apos;s starting problem clearly.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Congrats on your success!</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unclear and possibly outdated</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I saw [Company] launched its [city] office in [month].</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I noticed you&apos;re the founder of [Company].</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">States an obvious fact</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your founder&apos;s note says [Company] is expanding into [market].</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Following up on our discussion</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Implies contact that never happened</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">We haven&apos;t spoken before; I&apos;m writing about your [page].</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I saw your LinkedIn profile and was impressed.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Gives no specific reason to reply</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your post about [topic] raised a good point about [detail].</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Google&apos;s <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">email sender guidelines</a> say message content should be accurate and shouldn&apos;t be misleading. That applies to openers that invent a previous relationship as much as to subject lines.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A complete example email</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Your Dubai relocation guide

Hi [First name],

I read [Company]'s guide for families relocating to Dubai. The section
on choosing a school answers a lot, but the page doesn't link to your
school-search service.

I'm [Your name] from [Agency], an SEO studio in India. We review
internal links between a company's guides and the services those
readers may need.

I found two other places where a similar link could help. Shall I send
the notes here by email?

[Your name]
[Agency name], [Website]
[Postal address]

Reply "no thanks" if you'd prefer not to hear from me again.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Notice that the opener is neither flattering nor insulting. It describes a single detail and connects directly to the offer.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Edit your first line before sending</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Do the swap test.</strong> Replace the company with a competitor. If the line still makes complete sense, make it more specific.</li><li><strong className="text-[#1e293b]">Confirm time-sensitive facts.</strong> Recheck news if the list sat in your spreadsheet for a while.</li><li><strong className="text-[#1e293b]">Clear out empty flattery.</strong> Keep useful praise only when it names a concrete detail.</li><li><strong className="text-[#1e293b]">Keep criticism gentle.</strong> Describe what you saw instead of declaring that the business is losing customers.</li><li><strong className="text-[#1e293b]">Remove the second opener.</strong> One specific line is enough; the rest of the email should explain your offer.</li><li><strong className="text-[#1e293b]">Check the greeting.</strong> If a first name is missing or messy, fix the data or use a neutral greeting.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">For more on approaching overseas prospects, read our guide on <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">getting US clients from India with cold email</Link>. Software businesses can adapt the same approach using our guide to <Link href="/blog/cold-email-for-saas-companies" className="text-[#0058be] font-medium hover:underline">cold email for SaaS companies</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Carry the context into follow-ups</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Your follow-up doesn&apos;t need a brand-new compliment. Refer back to the original topic and add one useful detail, as shown in our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Example follow-up:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Hi [First name], one more thought on your Dubai relocation guide: a short list of related services at the end of the article would give readers an obvious next step. Happy to share the other notes if useful.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper lets you import prospects from CSV or Excel and use their details for personalization when sending from your own inboxes. You can also try the <Link href="/ai-cold-email-generator" className="text-[#0058be] font-medium hover:underline">AI cold email generator</Link> for a first draft. To send a campaign, <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start your 14-day free trial</a>; no card is needed.</p>
    </BlogLayout>
  );
}
