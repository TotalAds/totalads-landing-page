import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("it-outsourcing-cold-email")!;

export default function PostItOutsourcingColdEmail() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">&quot;We have 50+ skilled developers available for hire.&quot; I can picture the engineering lead deleting that IT outsourcing cold email before reaching the second line. Write instead about one piece of work the company appears to need, explain how your team would take responsibility for it, and ask a question the reader can answer without booking a call.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s how I&apos;d find that piece of work, followed by illustrative templates you can adapt.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Look for a project signal</h2>
      <p className="text-[#475569] leading-relaxed mb-4">An IT services company can sell many things: custom software, maintenance, cloud migration, testing or support. Your email should sell only one of them. Choose a signal that connects to a service you deliver.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Signal</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Where to look</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Possible offer</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Repeated hiring for a specialist skill</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Company careers page</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A defined workstream for that skill</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">End-of-support software</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Public documentation, vendor announcements</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Upgrade assessment</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">New integration or product launch</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Company blog or release notes</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">QA testing or integration support</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Customer complaints about a digital service</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Public reviews and status pages</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Stability or maintenance review</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Expansion into a new market</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Company announcements</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Localisation or additional system work</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Check dates before using a signal. A hiring post from last year or a migration that has already finished will make your message look automated.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Vendor deadlines can be useful when they&apos;re real. For example, Microsoft publishes lifecycle dates on its <a href="https://learn.microsoft.com/en-us/lifecycle/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">product lifecycle pages</a>. If you contact companies about an upgrade, link or refer to the exact product and confirm that the company uses it before implying it does.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose the reader based on the work</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The same project sounds different to different people.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">CTO or VP of engineering:</strong> Talk about technical scope, code ownership and how your engineers work with theirs.</li><li><strong className="text-[#1e293b]">Head of product:</strong> Talk about delivery priorities and what users will get.</li><li><strong className="text-[#1e293b]">IT director:</strong> Talk about maintenance, access, reliability and support.</li><li><strong className="text-[#1e293b]">Procurement:</strong> Usually relevant later, when the buyer needs vendor documents or a formal quote.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you can&apos;t identify the right person, don&apos;t guess a senior executive&apos;s concerns in overly familiar language. Research a little longer or move to another company.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use templates built around one project</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d avoid attaching a long company deck to the first email. If the engineering lead wants to know how your team would handle the work, you can share the details in your reply.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template 1: Support for a hard-to-fill backlog</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [Company] integration backlog

Hi [First name],

I noticed [Company] is hiring backend engineers with [technology] experience to work on customer integrations. If those integrations need to move forward before the team is fully staffed, we may be able to help.

[Agency] is a software team in [City], India. We build and maintain API integrations, and we work in the client's repository with its review process.

Is any integration work currently a candidate for an external team, or is your plan to keep all of it in-house?

[Name]
[Agency] | [postal address]
If this isn't relevant, reply and I won't contact you again.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The closing question gives the reader an easy way to say no while leaving room for a useful answer.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template 2: A legacy upgrade assessment</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Planning for [technology] upgrade

Hi [First name],

Your engineering blog mentions that [Company] uses [technology and version]. [Vendor] lists [date] as the end of support for that version.

We help teams assess upgrade work before they commit to a migration. The first step is a limited review of dependencies, breaking changes and test coverage, resulting in an ordered upgrade plan.

Would an external assessment be useful, or is this already planned internally?

[Name]
[Signature]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only send this if the company&apos;s use of that version is genuinely public and current.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template 3: QA for a growing product</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Testing [Company] before releases

Hi [First name],

I saw that [Company] recently launched [feature] and is now hiring for [role]. When a product adds more user flows, release testing can take up more of the engineering team's time.

[Agency] sets up automated tests for existing web applications. We'd start with one critical flow, such as [signup or checkout], and hand over tests your team can run.

Who handles release testing on your side?

[Name]
[Signature]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the recipient is likely the right person, ask directly whether the topic is relevant instead of asking who handles it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Address delivery risks in follow-ups</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A technical buyer may wonder how an outside team will work. Use follow-ups to answer one concern at a time.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

One detail I should have included: for integration projects, we start by agreeing on repository access, coding standards and who approves pull requests. Your team keeps ownership of the code, subject to the contract.

Would it help if I sent a short outline of that first integration milestone?

[Name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t attach large capability decks unless requested. If you need a sequence, adapt the timing in our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up guide</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose the engagement model after discovery</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t assume the buyer wants to hand over an entire project. During the first conversation, ask which responsibility they want to retain.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Engagement</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Best fit</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Question to ask</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fixed-scope project</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Clearly defined requirements</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;Who signs off on the finished work?&quot;</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Dedicated team support</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ongoing backlog managed by the client</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;Who will assign and review daily tasks?&quot;</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Maintenance and support</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Existing applications</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&quot;What documentation and access are available?&quot;</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">If requirements are still unclear, suggest a paid discovery phase. This lets both sides understand the technical constraints before committing to a larger estimate.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Prepare a one-page project outline</h2>
      <p className="text-[#475569] leading-relaxed mb-4">When a prospect replies positively, send a short outline rather than a generic corporate brochure.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Understanding:</strong> Restate the problem in the prospect&apos;s words.</li><li><strong className="text-[#1e293b]">First milestone:</strong> Define a small deliverable, such as a technical assessment.</li><li><strong className="text-[#1e293b]">Team:</strong> Name the roles involved and who will communicate with the client.</li><li><strong className="text-[#1e293b]">Working method:</strong> Repository, task tracker, review process and overlap hours.</li><li><strong className="text-[#1e293b]">Security:</strong> Access controls, confidentiality agreement and removal of access at the end.</li><li><strong className="text-[#1e293b]">Commercials:</strong> Estimate or pricing model, assumptions and exclusions.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">For security questions, use accurate descriptions of your practices. The <a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">OWASP Top 10</a> is a recognised reference for web application security risks, but mentioning it doesn&apos;t replace a security assessment or certification.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep technical claims accurate</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Before sending, review every message for claims your delivery team would dispute.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Does the email name a technology your team actually uses?</li><li>Is the trigger event recent and verified?</li><li>Have you avoided inventing results or naming confidential clients?</li><li>Are team size and location stated correctly?</li><li>Is the next step appropriate for a first conversation?</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you sell to software companies, see also <Link href="/blog/cold-email-for-saas-companies" className="text-[#0058be] font-medium hover:underline">cold email for SaaS companies</Link>. For a broader country-specific process, read <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">how to get US clients from India</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Send project-specific outreach</h2>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper supports CSV and Excel imports, personalisation, buyer-timezone scheduling and automated follow-ups from your company&apos;s own mailboxes. It doesn&apos;t find leads, so bring a list your team has researched. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> without a card or view <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper pricing</Link>.</p>
    </BlogLayout>
  );
}
