import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-write-an-agency-proposal")!;

export default function PostHowToWriteAnAgencyProposal() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">If you&apos;re learning how to write an agency proposal, focus on five things: the client&apos;s problem, the work you&apos;ll deliver, what isn&apos;t included, the price, and how the client approves it. Write it around the conversation you had during discovery. A long introduction about your agency can wait, or disappear entirely.</p>
      <p className="text-[#475569] leading-relaxed mb-4">The person who spoke to you may need to forward your proposal to a founder or finance manager. Write so that person can understand the decision without having attended your call.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to write an agency proposal: start with the client&apos;s problem</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Open with a short summary of their situation. Use their words where possible.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For a hypothetical example, suppose a Chennai web agency is proposing a redesign for a training company in Dubai. The opening could read:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Your team wants prospective students to compare courses and request a callback without calling the office. This project will redesign the main course listing, individual course pages, and enquiry form, with a focus on mobile visitors.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">That&apos;s more useful than a paragraph claiming you&apos;re a passionate full-service agency. If you misunderstood the problem, the client will spot it here, before reading the rest.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">An agency proposal template you can copy</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`1. Project summary
What the client wants to change and why.

2. Goals
What the project should achieve, and how progress will be reviewed.

3. Scope of work
Specific deliverables, quantities and included revisions.

4. Out of scope
Related work that is excluded.

5. Timeline and process
Phases, milestones and when timing starts.

6. Client responsibilities
Content, access, feedback and the person who approves.

7. Investment and payment terms
Fees, currency, taxes, expenses and payment schedule.

8. Relevant experience
Only truthful examples, or a clearly labeled sample.

9. Next steps
How to approve, who to contact and any real expiry date.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">For a small project, combine some sections. You don&apos;t need a separate page for each heading. If a client sends a formal request for proposal, follow their requested structure instead, because they may be comparing documents section by section.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write a scope of work that leaves little to guess</h2>
      <p className="text-[#475569] leading-relaxed mb-4">&quot;Redesign the website&quot; means different things to different people. Break it into deliverables someone could check off.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Deliverable</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Included</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Not included</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Course listing page</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One responsive design and development</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">New course database</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Course detail pages</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One template applied to up to 12 courses</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Writing course descriptions</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Enquiry form</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Form connected to the client&apos;s existing CRM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Changing or migrating the CRM</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Revisions</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Two rounds of consolidated feedback per phase</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Additional redesigns after approval</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">The numbers above are just an example. The useful habit is naming limits.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also describe the approval process. Ask the client to nominate one person who collects internal feedback. Otherwise, you might receive conflicting comments from four people and lose a week deciding which ones count.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Explain the timeline in terms of dependencies</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Give a duration and say what starts the clock. &quot;Four weeks from receipt of the initial payment, content and access&quot; is clearer than promising a fixed launch date before the client has signed.</p>
      <p className="text-[#475569] leading-relaxed mb-4">List what you need from the client at each stage. If their feedback is late, explain how that affects delivery. For teams in India working with overseas clients, include the overlapping hours available for reviews and name the main contact. This also addresses common <Link href="/blog/offshore-outsourcing-objections" className="text-[#0058be] font-medium hover:underline">concerns about working with an offshore agency</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Make pricing easy to compare</h2>
      <p className="text-[#475569] leading-relaxed mb-4">State the total fee, currency, and payment schedule. Mention applicable taxes and who pays bank or transfer charges. If third-party costs such as hosting, stock images or software subscriptions are excluded, say so.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you offer two options, show why someone would choose each one.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Option A:</strong> Redesign the course listing and course template for [$ amount].</li><li><strong className="text-[#1e293b]">Option B:</strong> Everything in Option A, plus the enquiry form integration and a handover session, for [$ amount].</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t create a deliberately weak option just to push the client toward a more expensive one. People notice.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For international projects, check the payment details before sending. Our guide to <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">pricing agency services in USD from India</Link> goes through currency and invoicing considerations.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use evidence you can stand behind</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Include one or two relevant examples and explain what your team did. If you&apos;re a new agency, show a sample created for the proposal and label it as a sample. Don&apos;t invent results or borrow another company&apos;s work. You can find more ideas in <Link href="/blog/get-clients-for-new-agency-without-case-studies" className="text-[#0058be] font-medium hover:underline">getting agency clients without case studies</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Be careful with promises about outcomes. You can commit to delivering pages, campaigns or reports. Sales, rankings and lead volumes also depend on factors outside your control. If you do include a performance commitment, define exactly how it will be measured.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cover data and ownership before the client asks</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Say who will own the final files, when ownership transfers, and which accounts the client needs to maintain. Clarify whether you&apos;ll use subcontractors.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;ll handle personal data for a UK client, include or refer to appropriate data processing terms. The <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s contract guidance</a> describes the details required in a written agreement between a controller and a processor. For standard legal terms, have a lawyer review your template once, then reuse it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">End with a specific approval step</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Tell the reader exactly what to do next.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">To proceed with Option A or Option B, reply to this email or sign below by [date]. We&apos;ll then send the initial invoice and schedule the kickoff call.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Only add an expiry date if there&apos;s a real reason, such as reserved team capacity or a supplier quote. Fake urgency doesn&apos;t help a professional relationship.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">The email that delivers your proposal</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Proposal for [Company] course website redesign

Hi Aisha,

Attached is the proposal for redesigning your course pages and
enquiry form. It includes two options, depending on whether you
want us to handle the CRM form integration now or later.

As agreed, we'll review it on Thursday at 11:00 AM Dubai time.
Please send any questions before then.

Best,
[Your name]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Proposal checklist before you send</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The opening describes the problem discussed on the call.</li><li>Deliverables, quantities and exclusions are specific.</li><li>Prices and totals have been checked.</li><li>Payment terms, currency and extra costs are clear.</li><li>Client responsibilities and approval steps are named.</li><li>Examples and claims are accurate, and you have permission to share them.</li><li>The next step is clear, and the review meeting is booked.</li><li>The correct company name and contact appear throughout.</li><li>Any shared document link opens for the recipient.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Read the final version once from the client&apos;s point of view. If a sentence only describes how great your agency is and doesn&apos;t help them decide, cut it. After sending, keep the proposal tied to your notes so you can refer back to agreed assumptions during kickoff.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Plan the tools behind your proposal</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If your agency sells cold email services, LeadSnipper can support delivery through your own inboxes, with client workspaces and campaign reporting. Include your tool costs when preparing a quote, and review <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper pricing</Link> for current plans.</p>
    </BlogLayout>
  );
}
