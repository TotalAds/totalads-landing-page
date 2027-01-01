import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("get-clients-for-new-agency-without-case-studies")!;

export default function PostGetClientsForNewAgencyWithoutCaseStudies() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">The first question many overseas buyers ask a new agency is also the one it dreads: &quot;Who have you done this for before?&quot; If you&apos;re wondering how to get clients for a new agency with no case studies, show evidence of your thinking instead: a clearly labelled sample project, a specific analysis of the prospect&apos;s problem, and a small first engagement that limits their risk.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You don&apos;t need to hide being new. I&apos;d focus on giving someone a good reason to trust you with one small first task.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Replace missing case studies with honest proof</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Label sample work as sample work. I&apos;d never present a practice project as if a paying client had commissioned it; one follow-up question can undo the trust you&apos;ve built.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Different kinds of proof answer different concerns. Choose the one closest to what the prospect needs.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Proof you can create now</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What it shows</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">How to present it</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Concept project</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Quality of your design or technical work</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Label it clearly as a self-initiated concept</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Teardown of a public website</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your ability to diagnose problems</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Explain what you&apos;d change and why</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Sample deliverable</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">What the client receives</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Create an example audit, report or handover document</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Previous individual experience</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Relevant skills of team members</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">State where you did the work and your actual role, with permission</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Documented process</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">How the project will be managed</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Share milestones, communication and revision steps</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">A concept project is more convincing when it addresses a realistic constraint. A design agency could redesign the booking flow for a fictional physiotherapy clinic and explain why it changed each screen. An SEO agency could publish a sample audit of its own website. A development team could build a small working prototype and document its code.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t present a concept as commissioned work, and don&apos;t add made-up performance results to it. If you use another company&apos;s brand for an unsolicited redesign, label it as unofficial.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Build a one-page credibility kit</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Before contacting prospects, prepare a single page or document containing:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Who you help and what you do</li><li>Names and relevant backgrounds of the people doing the work</li><li>One or two samples, with accurate labels</li><li>Your project steps from kickoff to handover</li><li>A starter offer with scope and price or pricing basis</li><li>Your business name, location and contact details</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Keep your website, email signature and proposals consistent. If a prospect searches for your agency, they should find the same information everywhere.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Send from an email address on your agency&apos;s domain and check its authentication. Our <Link href="/blog/spf-dkim-dmarc-cold-email-guide" className="text-[#0058be] font-medium hover:underline">SPF, DKIM and DMARC guide</Link> explains the setup. Authentication helps receiving servers verify your mail, although it doesn&apos;t guarantee inbox placement.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Start with people who already know your work</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Your first outreach doesn&apos;t have to be completely cold. Tell former colleagues, past collaborators and local business contacts what your agency now offers. Ask for introductions to a specific type of customer.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [Name],

I've started [Agency], a small team that [specific service] for [customer type]. We're currently looking to speak with [type of business] in [country].

If someone comes to mind, would you be comfortable introducing us? No pressure at all.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">A specific request is easier to act on than &quot;let me know if you hear of anyone who needs marketing.&quot;</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write cold emails that don&apos;t pretend to be established</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid phrases like &quot;leading agency&quot; or &quot;trusted by businesses worldwide&quot; when you can&apos;t support them. Lead with a useful observation.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Idea for [Company] services page

Hi [First name],

I looked at [Company]'s services page and noticed that visitors have to open three separate pages to compare your maintenance plans. Putting the plans into one comparison table could make that choice easier.

I'm [Name], founder of [Agency] in India. We're a new studio focused on websites for [industry]. I made a clearly labelled concept showing how a comparison section could look, and I'd be happy to send it.

Would you like to see it?

[Name]
[Agency] | [postal address]
Reply "stop" if you don't want further emails.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only mention a concept if you&apos;ve actually made it. Creating a custom sample for every prospect takes time, so reserve that effort for your best-fit accounts.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Answer the case-study question directly</h2>
      <p className="text-[#475569] leading-relaxed mb-4">When someone asks for previous clients, don&apos;t dodge.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

[Agency] is new, so I don't have agency case studies to share yet. Before starting it, I worked on [relevant type of work] as [role].

I can show you [sample], which demonstrates [relevant skill]. For a first project, I'd suggest [small paid pilot]. You'll receive [deliverable], and can decide afterwards whether to continue.

[Name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Delete the sentence about previous work if it doesn&apos;t apply. Honesty is more useful than a vague answer.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Design a paid pilot with a clear ending</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A pilot should be valuable even if the client never hires you again. Examples include redesigning one page, auditing a set of service pages, or fixing a defined group of website bugs.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Put these details in writing:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The exact deliverable</li><li>What the client must provide</li><li>Timeline and number of revisions</li><li>Price and payment terms</li><li>Ownership and access</li><li>Whether either party may publish the work</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t make permission to publish a case study a hidden condition. Ask separately after delivery, and let the client review what you write.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Turn the first completed project into a case study</h2>
      <p className="text-[#475569] leading-relaxed mb-4">During the project, record the starting problem, the decisions you made and what you delivered. After launch, ask the client for feedback.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

Thanks again for working with us on [project]. Would you be open to sharing a few sentences about how the process went? We'd also like to describe the project on our website. I'll send you the draft for approval before publishing anything.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the client agrees, distinguish deliverables from business outcomes. &quot;We redesigned the booking page&quot; is a fact you can state. &quot;Bookings increased because of the redesign&quot; needs evidence and client approval.</p>
      <p className="text-[#475569] leading-relaxed mb-4">The <a href="https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s guidance on endorsements and testimonials</a> explains that testimonials should reflect honest opinions and that material connections should be disclosed. If you discounted the project in exchange for feedback, be transparent about that arrangement.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Mistakes that make a new agency look less trustworthy</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Using stock logos:</strong> A row of client logos you haven&apos;t earned creates a serious trust problem if anyone checks.</li><li><strong className="text-[#1e293b]">Hiding the team:</strong> A prospect may feel more comfortable knowing exactly who will do the work.</li><li><strong className="text-[#1e293b]">Offering every service:</strong> A long list can make a new studio seem unfocused.</li><li><strong className="text-[#1e293b]">Giving away unlimited work:</strong> Set boundaries even for a first friendly client.</li><li><strong className="text-[#1e293b]">Overexplaining your newness:</strong> Mention it honestly when relevant, then return to the prospect&apos;s problem.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Pick one sample and improve it until you can explain every decision behind it. That&apos;s more useful in a sales conversation than a dozen unfinished pieces.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose your first prospects carefully</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Prioritise buyers whose needs match the sample you&apos;ve created. A small, well-researched list also gives you time to personalise each message. Read <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">how to get US clients from India</Link> for a full outreach process.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper lets a new agency run campaigns from its existing business inbox, with personalisation and automated follow-ups. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> without a card; see <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing</Link> for plan details.</p>
    </BlogLayout>
  );
}
