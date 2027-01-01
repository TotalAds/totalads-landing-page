import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-get-white-label-web-development-clients")!;

export default function PostHowToGetWhiteLabelWebDevelopmentClients() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">The easiest overseas client for an Indian web development team may not be a business that needs a website. It may be a design agency that already sold the website and now needs someone to build it. To get white label web development clients, find overseas agencies with a gap between what they sell and what their team can deliver, offer a clearly defined development service, and start with a small paid project.</p>
      <p className="text-[#475569] leading-relaxed mb-4">So you&apos;re talking to these agencies as potential partners. That&apos;s a different conversation from asking an end customer to redesign its site, and the illustrative examples below are written with that in mind.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Find agencies with a delivery gap</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start with one country and one type of agency. For example, target branding studios in the UK that show website designs in their portfolio, or marketing agencies in the US that build campaign landing pages.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Look for public signs that development work may overflow:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The agency lists web design but its portfolio descriptions mention design only.</li><li>It&apos;s advertising for freelance front-end developers or contractors.</li><li>A launch announcement mentions a website built with a platform your team knows.</li><li>The agency runs paid campaigns and regularly creates new landing pages.</li><li>It has recently added e-commerce or website services to its offering.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">None of these proves the agency needs help. Use them to decide whom to research, and phrase your email as a question rather than assuming the agency is struggling.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Decide who to contact</h3>
      <p className="text-[#475569] leading-relaxed mb-4">At a small studio, the founder or studio director often decides on contractors. At a larger agency, look for a head of production, technical director, operations manager or project director. Avoid sending the same pitch to several people at the same agency at once.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Make a partner offer that is easy to hand over</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d make the first proposed project small enough that the agency can hand it over without much internal debate. One landing page or a defined set of fixes is easier to approve than an open-ended development partnership.</p>
      <p className="text-[#475569] leading-relaxed mb-4">An agency partner is putting its own customer relationship at risk when it hires you. Tell it exactly what you need to start and what it&apos;ll receive.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Compare these offers:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">We provide dedicated developers at affordable rates for all your technology needs.</blockquote>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Send us an approved Figma file, and we&apos;ll return a tested WordPress theme on your staging site. Your agency stays the client&apos;s point of contact.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">The second offer defines the input, output and relationship. Use a structure like this:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Part of the offer</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to specify</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Input</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Approved designs, content, brand assets and access</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Output</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A staging website, code repository or configured store</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Platforms</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The systems your team actually supports</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Quality checks</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Browsers, devices, forms and accessibility checks</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Timeline</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Estimate after reviewing the files, plus rush options</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Communication</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Named contact, overlap hours and project tool</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Branding</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Whether your team appears anywhere in the delivered work</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Only promise white-label delivery if your agency can provide it. If you want portfolio credit, say so and negotiate it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write a partnership email</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the first message focused on the other agency&apos;s workflow.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Development help after Figma handoff

Hi [First name],

I saw [Studio]'s new brand project for [Customer], and noticed your careers page is looking for freelance front-end developers.

My team at [Agency] in India turns approved Figma designs into responsive WordPress sites. We work on the partner agency's staging environment and hand back the code and a testing checklist, so you can manage the client relationship yourself.

Would a paid trial on one landing page be worth considering next time your developers are fully booked?

[Name]
[Agency] | [postal address]
Reply "no" and I won't follow up.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If there&apos;s no job listing, don&apos;t invent one. Refer to the type of work the agency publishes instead.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Follow up with proof of process</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Development help after Figma handoff

Hi [First name],

In case it's useful, these are the checks we complete before handing back a build: navigation and forms on mobile and desktop, image sizes, redirects, metadata, and editing instructions for the client's team.

I can send a sample handover checklist if you'd like to compare it with your current process.

[Name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Partnerships often start later, when the agency next has excess work. If someone says &quot;not now&quot;, ask whether you may check back at a specific time, and respect a refusal. Our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link> explains how to space later messages.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Agree on the rules before the trial</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A short written agreement prevents awkward surprises. Cover these points:</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Confidentiality:</strong> What information your team may store or share.</li><li><strong className="text-[#1e293b]">Client contact:</strong> Whether you communicate only with the partner agency.</li><li><strong className="text-[#1e293b]">Non-solicitation:</strong> Whether either side can approach the other&apos;s customers.</li><li><strong className="text-[#1e293b]">Ownership:</strong> When code and design rights transfer, and which third-party licences apply.</li><li><strong className="text-[#1e293b]">Revisions:</strong> What counts as a bug and what counts as a change to approved designs.</li><li><strong className="text-[#1e293b]">Payment:</strong> Price, currency, deposit and payment dates.</li><li><strong className="text-[#1e293b]">Access removal:</strong> When accounts and credentials will be revoked.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">The <a href="https://www.wipo.int/en/web/copyright" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">World Intellectual Property Organization</a> provides background on copyright. For a specific contract, have a lawyer review ownership and liability terms, especially when the two companies are in different countries.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Run a trial that feels reliable</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Choose a trial with a clear finish line, such as one landing page or a single reusable template. Before starting, confirm the approved design version and who answers questions.</p>
      <p className="text-[#475569] leading-relaxed mb-4">During the trial:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Ask all initial questions in one consolidated message.</li><li>Report blockers early, with a suggested solution.</li><li>Share a staging link before the deadline if you agreed to a midpoint check.</li><li>Record known limitations in the handover.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">At handover, include browser test results, setup instructions and a list of anything the partner must supply. Then ask for feedback on the process as well as the code.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Turn one partner into ongoing work</h2>
      <p className="text-[#475569] leading-relaxed mb-4">After a successful trial, ask how the agency prefers to send future work. Some partners will send individual projects; others may want reserved weekly capacity. Don&apos;t push a retainer before the partner has a steady need.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep a simple record for every partnership: technologies used, preferred project tool, contact person and availability you promised. If you work with several agencies in the same market, protect each one&apos;s confidential information from the others.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Before contacting partners, check your sending setup with our <Link href="/tools/email-deliverability-checker" className="text-[#0058be] font-medium hover:underline">email deliverability checker</Link>. For US partners, the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC CAN-SPAM guide</a> also applies to commercial email between businesses.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Know when a partnership is a poor fit</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Not every agency is worth pursuing. Watch for requests that conflict with your capacity or standards.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The agency wants a complete unpaid build as a test.</li><li>It expects unlimited revisions within a fixed fee.</li><li>It won&apos;t say who approves the design.</li><li>It asks you to use unlicensed themes, fonts or images.</li><li>It needs support hours that your team can&apos;t cover.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">You can decline politely or narrow the proposal to a smaller task. A clear refusal protects your delivery team and leaves the door open for a better-defined project later.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Likewise, be honest about your own availability. If you can take only one project this month, say so. An agency partner needs to know whether it can rely on you before promising dates to its customer.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Contact potential partners from your own inbox</h2>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper can send personalised partnership emails from your agency&apos;s existing Google Workspace, Microsoft 365, Zoho or SMTP mailboxes and collect replies in a unified inbox. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> without a credit card, or compare <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper plans</Link>.</p>
    </BlogLayout>
  );
}
