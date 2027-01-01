import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("compete-with-large-offshore-companies")!;

export default function PostCompeteWithLargeOffshoreCompanies() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To compete with large offshore companies, a small Indian team should sell a narrow service, give clients direct access to the people doing the work, and show exactly how a project will run. Don&apos;t try to look like a scaled-down version of a huge outsourcing firm. Buyers who need hundreds of developers will choose the bigger firm anyway.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Large firms have real advantages. They can staff big programmes, handle formal procurement and cover many technologies at once. Your job is to find the buyers for whom those advantages matter less than speed of decisions and attention.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Where a small Indian agency has an edge</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What the buyer cares about</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Large offshore company</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Small Indian team</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Who talks to the client</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Often an account or project manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Often the founder or the person doing the work</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Range of services</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Broad, across many departments</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Narrower, with deeper focus in a few areas</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Changing requirements</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">May require formal change processes</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Can often discuss and adjust quickly</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Team size</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Can add many people</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Limited by current staff</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Vendor checks</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">More likely to have formal certifications</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Must show its own practices and documents</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Treat this as a general comparison. Some large firms give excellent personal service, and some small teams are disorganised. Only promise what your own team actually does.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to compete with large offshore companies on positioning</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start by narrowing what you sell. &quot;We do web, mobile, design, SEO and AI&quot; sounds like every outsourcing website, and a bigger company can say the same thing with a longer list.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Compare these two descriptions for a hypothetical team of four in Indore:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">We are a leading IT solutions company delivering innovative digital services worldwide.</blockquote>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">We&apos;re a four-person team that builds and maintains customer portals for B2B software companies using Laravel. You&apos;ll speak directly with the developer leading your project.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">The second one lets a buyer decide quickly. If they need a Laravel portal, they&apos;ll want to talk. If they need a 50-person support centre, they&apos;ll move on, which saves you both time.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re still choosing that focus, use our guide to <Link href="/blog/how-to-find-a-niche-for-digital-agency" className="text-[#0058be] font-medium hover:underline">finding a niche for your agency</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Make direct access part of the offer</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Many clients worry that their requirements will pass through several layers before reaching a developer. If your founder or senior developer joins the calls, say so.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then explain what that looks like in practice:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The client meets the people assigned to the project before signing.</li><li>One named person answers questions and owns delivery.</li><li>Work is shown in the client&apos;s own tools, such as their GitHub repository or design workspace.</li><li>Updates arrive on a fixed schedule.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t offer unlimited access to yourself. That&apos;s hard to sustain once you have several clients. Fixed overlap hours and a clear response time are easier to keep.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Answer the risk question before the buyer asks</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The main concern with a small team is continuity. What happens if one person gets sick or leaves?</p>
      <p className="text-[#475569] leading-relaxed mb-4">Prepare honest answers:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Backup:</strong> &quot;Priya leads development, and Rahul reviews her code and can take over if she&apos;s away.&quot;</li><li><strong className="text-[#1e293b]">Documentation:</strong> &quot;Setup instructions and decisions are stored in your project repository.&quot;</li><li><strong className="text-[#1e293b]">Access:</strong> &quot;Your code and accounts remain under your ownership, and we use individual logins.&quot;</li><li><strong className="text-[#1e293b]">Capacity:</strong> &quot;We can start with two developers in [month]. If you need more than four people, we&apos;ll tell you early.&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">For security, describe the controls you use instead of claiming vague compliance. The UK <a href="https://www.ncsc.gov.uk/collection/supply-chain-security" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">NCSC supply chain security guidance</a> helps explain what buyers may ask suppliers about. If a client requires a certification you don&apos;t have, tell them. Our article on <Link href="/blog/offshore-outsourcing-objections" className="text-[#0058be] font-medium hover:underline">offshore outsourcing objections</Link> has more reply scripts for these conversations.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write a proposal that&apos;s easy to compare</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A big company may send a long proposal deck. You don&apos;t need to match its length. Send a short document that makes the decision easy.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Project: [client goal]

What we'll deliver
- [deliverable 1]
- [deliverable 2]

Not included
- [exclusion]

Who you'll work with
- [name, role]
- [name, role and backup]

Timeline
- [milestone]: [date]
- [milestone]: [date]

Price
- [fixed price or monthly fee, currency]
- [payment schedule]

How we'll communicate
- [channel, overlap hours, update schedule]

First step
- [paid discovery or first milestone]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">A small paid first phase can help when the buyer is hesitant. They get to see how you work without committing to a large contract. Make sure that phase produces something useful on its own, like a technical audit or a working prototype.</p>
      <p className="text-[#475569] leading-relaxed mb-4">On price, don&apos;t automatically undercut the larger firm. Explain what&apos;s included and what costs extra. If you need help setting your numbers, read <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">how to price agency services in USD</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Could you work alongside a larger company?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Sometimes the buyer has already hired a large outsourcing firm. You can still offer to handle a specific piece of work that the bigger team isn&apos;t focused on, or help the client&apos;s internal staff review a small feature.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep those boundaries clear. Ask who owns decisions and how your work will be handed over. Partnering with a larger firm can also bring you projects, although you may have less direct contact with the end client. Decide whether that trade-off suits you before agreeing.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose buyers who prefer smaller teams</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Look for founders, product managers and marketing leads at small and midsize companies. They&apos;re more likely to care about talking to the builder. Agencies in other countries can also be a fit if they need a development partner for their own clients.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Enterprise buyers aren&apos;t impossible, but their vendor checks can take longer than your project would. Decide case by case whether it&apos;s worth the effort.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When you write to a prospect, keep the pitch specific:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Hi Daniel, I saw [company] is adding a partner portal to your product. We&apos;re a four-person Laravel team in Indore, and we build customer and partner portals for B2B software companies. Here&apos;s an example of one we built: [link]. If your team needs extra hands, I&apos;m happy to walk you through how we&apos;d approach the first version.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Mentioning your real size is fine. Hiding it usually creates trouble later. For outreach aimed at larger projects, see our <Link href="/blog/it-outsourcing-cold-email" className="text-[#0058be] font-medium hover:underline">IT outsourcing cold email guide</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If your team runs this kind of outreach regularly, LeadSnipper can send personalised emails from your own business inboxes and track replies. You can <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">see pricing</Link> to decide whether you need it yet.</p>
    </BlogLayout>
  );
}
