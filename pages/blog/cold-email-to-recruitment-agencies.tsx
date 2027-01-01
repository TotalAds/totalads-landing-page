import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-recruitment-agencies")!;

export default function PostColdEmailToRecruitmentAgencies() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To write a cold email to recruitment agencies, refer to the specific roles or industry one of their desks covers, and offer help with either winning employer clients or reducing the consultants&apos; admin work. Send it to the agency owner or the head of that desk. Recruiters spend their days sending outreach themselves, so a generic pitch will stand out for the wrong reasons.</p>
      <p className="text-[#475569] leading-relaxed mb-4">There&apos;s also a small irony here. Some recruitment agencies are your competitors if you sell outbound services, and others could become your clients. Decide which relationship you want before you email.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Recruiters have two sides to their business</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A recruitment agency needs employers with vacancies, and it needs candidates to fill them. Your offer will usually help one side more than the other.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Your service</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Side it helps</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Contact</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Employer-focused content or outbound campaigns</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Winning clients</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Founder or business development director</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Candidate attraction and social content</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Finding candidates</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Recruitment desk lead or marketing manager</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">CV formatting and admin automation</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Consultant productivity</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Operations manager or founder</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Agency website and job board integration</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Both</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Founder or marketing manager</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t try to cover both sides in one email. Pick the side you can help and stay there.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use public job ads as research, not as gossip</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose a Noida content agency wants to work with UK recruitment firms. It finds a specialist recruiter placing finance professionals in London. The recruiter&apos;s site lists several vacancies for partial-qualified accountants, and each ad starts with the same paragraph about the agency.</p>
      <p className="text-[#475569] leading-relaxed mb-4">That&apos;s something concrete to discuss. The agency could write job ads that lead with the role, location and working pattern. But check more than one ad before concluding it&apos;s how they write everything.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Another signal: a new desk or a new office. If the firm announces it&apos;s launching a healthcare recruitment practice, it may need candidate pages and employer content for that market. Link the announcement in your notes so you can verify it later.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Be careful with candidate information</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t include details about individual job seekers in your cold email. If you&apos;re offering a sourcing service, use an anonymous description of the kind of profiles you can find. Sending someone&apos;s CV to a recruiter without permission is a bad idea.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For UK outreach, the ICO explains in its <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">business-to-business marketing guidance</a> how marketing rules apply to corporate contacts and individuals. If the recruiter is a sole trader, treat that contact more carefully.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to recruitment agencies: three templates</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template for winning employer clients</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {{specialty}} clients in {{city}}

Hi {{first_name}},

I see {{agency_prospect}} places {{specialty}} candidates, mostly with {{employer_type}} in {{city}}. Your website has a detailed section for candidates, while the employers page is mostly a contact form.

We write employer-facing pages and outreach content for specialist recruitment firms. One idea would be a page explaining how you assess {{specialty}} candidates and what a hiring manager can expect in the first week.

Could I send you a short draft?

{{sender_name}}
{{agency}}
{{postal_address}}
Reply "unsubscribe" if you'd rather not hear from me.`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template for job ad copy</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Your {{job_title}} ads

Hi {{first_name}},

I read a few of {{agency_prospect}}'s current ads, including {{job_title}}. The role details are there, but they come after a long introduction about the agency.

I'd move the team, working pattern and main responsibilities to the top, and keep the agency introduction for the end. We help recruitment desks rewrite job ads in batches.

Want me to rewrite one live ad as a sample?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template for back-office support</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: CV formatting at {{agency_prospect}}

Hi {{first_name}},

Does your {{specialty}} desk reformat every candidate CV before sending it to a client?

We provide formatting and candidate-note support to recruitment teams. Consultants send us the original file, and we return it in your agency's template for review. We only take on work under the agency's data processing terms.

If that's taking time away from calls, I'm happy to explain how a small trial would work.

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only include the data processing sentence if your agency actually works that way.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">If you&apos;re selling outbound, expect scepticism</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Recruitment firms may already have consultants doing business development. Some will worry that an outside agency will spam their market and damage their reputation. That&apos;s a fair concern in a niche where everyone knows everyone.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Be specific about limits. Say who would approve the target list, whose inbox the emails would come from, and how opt-outs would be handled. Don&apos;t promise hundreds of meetings.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the firm asks whether email or LinkedIn would suit them better, answer honestly. Some recruitment niches live on LinkedIn, and you should say so if that&apos;s the case. This comparison of <Link href="/blog/cold-email-vs-linkedin-outreach-agencies" className="text-[#0058be] font-medium hover:underline">cold email and LinkedIn outreach</Link> can help you explain the trade-off.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Recruitment rules can affect the content you create</h2>
      <p className="text-[#475569] leading-relaxed mb-4">In the UK, recruitment businesses must follow rules on how they advertise jobs and deal with work-seekers. The government publishes guidance on <a href="https://www.gov.uk/government/publications/conduct-regulations-2003-guidance-for-employment-agencies-and-employment-businesses" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">employment agencies and employment businesses</a>. If you&apos;ll write job ads for a recruiter, agree that the recruiter checks each ad before publication.</p>
      <p className="text-[#475569] leading-relaxed mb-4">In the US, job advertising also needs to avoid discriminatory wording. The EEOC explains <a href="https://www.eeoc.gov/prohibited-employment-policiespractices" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">prohibited employment practices</a>, including discrimination in recruitment. You don&apos;t need to cite either source in your first email. It&apos;s still worth knowing if the prospect asks how you review copy.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep the ask easy for someone between calls</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Recruiters often work in short gaps between candidate and client calls. A request for a 45-minute discovery meeting is a lot. Asking whether you can send a rewritten job ad is easier to answer. There are more options in these <Link href="/blog/cold-email-cta" className="text-[#0058be] font-medium hover:underline">cold email CTA examples</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Match the follow-up to the original offer. If the vacancy you mentioned has closed, pick a different live one or drop the specific reference.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Hi &#123;&#123;first_name&#125;&#125;, the &#123;&#123;job_title&#125;&#125; role seems to have closed, so I won&apos;t rewrite that one. If you have another role on the &#123;&#123;specialty&#125;&#125; desk that&apos;s proving hard to fill, I can use that ad for the sample instead.</p>
      <p className="text-[#475569] leading-relaxed mb-4">That follow-up shows you checked again. It also avoids looking automated, even if you prepared it from a template.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When the recruiter pitches you back</h3>
      <p className="text-[#475569] leading-relaxed mb-4">It happens. A recruiter replies asking whether your own agency needs to hire anyone. Answer courteously if you&apos;re interested, or say you&apos;re not hiring and return to your question. Don&apos;t ignore a friendly reply just because it went in a different direction.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Checklist for each desk</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The contact works on the desk or industry named in your email.</li><li>Job ads you mention are still live.</li><li>The offer helps either client acquisition, candidate attraction or internal work.</li><li>No candidate&apos;s personal information appears in the message.</li><li>Any claim about data handling matches your actual process.</li><li>The call to action takes little effort to answer.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re only contacting a handful of specialist firms, manual emails are fine. For a larger list split by recruitment desk, LeadSnipper lets you personalize emails and manage follow-ups from your own inbox. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try LeadSnipper free for 14 days</a>, with no card required. For help choosing which kind of firm to focus on, read <Link href="/blog/how-to-find-a-niche-for-digital-agency" className="text-[#0058be] font-medium hover:underline">how to find a niche for your agency</Link>.</p>
    </BlogLayout>
  );
}
