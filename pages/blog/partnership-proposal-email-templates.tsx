import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("partnership-proposal-email-templates")!;

export default function PostPartnershipProposalEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A partnership proposal email should name one specific thing you could do together, explain what the other company gets out of it and suggest a small first step. Don&apos;t open with a vague request to &quot;explore collaboration&quot;. The reader wants to know how much work this will create for them and whether it&apos;s worth it.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d write these the way I&apos;d talk to another founder over chai. You already know what you can offer. The harder part is showing you&apos;ve thought about their side.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to write a partnership proposal email</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Before writing, figure out which kind of partnership you want. Each one asks the other person for something different.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Type</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What you propose</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Good first step</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Referral partnership</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Each side sends suitable clients to the other</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Agree on what a suitable client looks like</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Co-marketing</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A joint webinar, guide or newsletter</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One shared topic and a draft outline</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Service partnership</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Combine services for the same customer</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One project with a clear handover</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Integration</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Connect two products</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A technical chat between the people who&apos;d build it</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Pick one. If you put all four into the first email, the recipient has to design the partnership themselves.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Next, find a reason this particular company fits. Imagine an SEO agency in Jaipur that works with UK accountants. A London bookkeeping software reseller serves the same accountants and doesn&apos;t sell SEO. That&apos;s a cleaner fit than emailing every marketing agency in London.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then reduce the commitment. A single webinar is easier to approve than a formal agreement. Save contracts, revenue splits and exclusivity for a later conversation, but don&apos;t hide the fact that money may be involved if your whole model depends on commissions.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Who should receive it?</h3>
      <p className="text-[#475569] leading-relaxed mb-4">In a small company, write to the founder. In a larger one, look for a partnerships manager, business development lead or marketing head, depending on the proposal. Sending a webinar idea to a sales rep usually means it never reaches the right desk.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Partnership proposal email templates</h2>
      <p className="text-[#475569] leading-relaxed mb-4">These examples are hypothetical. Change the details to match a real conversation you&apos;ve researched.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Referral partnership email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Referring accounting clients in the UK

Hi Oliver,

I run [Agency] in Jaipur. We do local SEO for small accounting firms in the UK.

Your team already helps those firms move to new bookkeeping software. I occasionally speak with firms that need exactly that help, and I'm guessing some of your customers ask you about getting found on Google.

Would you be open to an informal referral arrangement? We could start by agreeing which clients suit each of us, with no fees, and see if anything comes up over the next couple of months.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If you do want to pay or receive a referral fee, say so. Some professions have rules about referral payments, so let both sides check before any money changes hands.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Co-marketing partnership email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Joint webinar on UAE store checkouts?

Hi Fatima,

I saw that your newsletter for Shopify sellers runs practical sessions with guest merchants and developers. Your last issue covered abandoned carts in the UAE.

My team builds checkout pages for online stores. One part we could cover is what happens when a shopper switches between English and Arabic and the cart doesn't follow.

Would you be interested in a 30-minute joint session for your readers? I'd bring the examples and slides, and we'd agree on the content together before announcing anything.

[Your name]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Software integration proposal</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Connecting [Your product] with [Their product]

Hi Daniel,

We're building a reporting tool for marketing agencies. Several of our users also use [Their product], and they currently export reports by hand to combine the two.

I'd like to discuss building an integration using your API. I can send our engineering team to handle the initial work, subject to your API terms.

Is there someone on your partnerships or developer team I should speak with?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t invent customer demand here. If no user has asked for the integration, say you&apos;re exploring it.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A small pilot with a complementary service provider</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Trial project for your new restaurant clients

Hi Meera,

I noticed [Company] designs branding for independent restaurants in Dubai. We build menu and reservation websites for restaurants, and we don't offer branding.

Could we try working together on one project? The client would own the final files, each of us would quote for our own part, and we'd introduce each other directly so there's no confusion about who does what.

If you have a client asking about a website soon, I'm happy to share how we'd handle it.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">This template spells out ownership and billing because those are the things that cause arguments later. You can settle the details on a call.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Proposing a partnership to someone you already know</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Could we do something together for Q2?

Hi Arjun,

When we last spoke, you said your clients were asking for email marketing help. We've started taking on that work, and I remembered our conversation.

Would it make sense for me to send over a short note describing what we do, which you can pass to clients if it comes up again? No pressure, and I'd be glad to do the same for you.

[Your name]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What makes partnership emails easy to ignore</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The biggest problem is a proposal that&apos;s all about you. &quot;We want to expand into the US market and are looking for partners&quot; gives the other company no reason to help.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Another one is implying a closer relationship than you have. Don&apos;t cite a public event as if their founder endorsed you.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also, a partnership email that&apos;s really a sales email is still a commercial message. For US recipients, the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guidance</a> covers commercial email and has no exception for business-to-business messages. Use an honest subject line, include your postal address and honor opt-outs. Our guide to <Link href="/blog/is-cold-email-legal-us-can-spam" className="text-[#0058be] font-medium hover:underline">US cold email rules</Link> goes into the details.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If a co-marketing deal involves paid links between your websites, tell each other up front and mark those links appropriately. Google treats undisclosed paid links as link spam.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Following up without sounding needy</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Wait about a working week. Then reply in the same thread with something that makes the idea easier to picture.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Joint webinar on UAE store checkouts?

Hi Fatima,

I wrote up three questions the session could answer, in case it helps:

1. Why do language switches reset some shopping carts?
2. What should a merchant test on mobile before a sale?
3. Which checkout fields can store owners remove?

If webinars aren't on your plan right now, this could also work as a written article for the newsletter.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">One or two follow-ups is plenty for me. A potential partner will remember how you behaved before you even started working together.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Before you send a partnership proposal</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Name one partnership format.</li><li>Explain the benefit to their business in a sentence they&apos;d agree with.</li><li>Say what you&apos;ll contribute.</li><li>Suggest a first step that doesn&apos;t need a contract.</li><li>Check that you haven&apos;t promised customer data or introductions you don&apos;t have permission to share.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re a niche agency, the right partners are often the businesses your clients already pay. Our post on <Link href="/blog/how-to-find-a-niche-for-digital-agency" className="text-[#0058be] font-medium hover:underline">finding a niche for a digital agency</Link> can help you identify them. For ordinary sales outreach, use separate <Link href="/blog/cold-email-templates-for-agencies" className="text-[#0058be] font-medium hover:underline">agency cold email templates</Link>, because mixing a sales pitch into a partnership note confuses people.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When you reach out to many potential partners, keep each group in its own campaign. <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> supports personalization and automated follow-ups from your existing mailboxes. See the <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing plans</Link> if you want to try it.</p>
    </BlogLayout>
  );
}
