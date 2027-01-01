import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-law-firms")!;

export default function PostColdEmailToLawFirms() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A cold email to law firms works best when it&apos;s about one practice area and goes to the partner or marketing lead responsible for it. Skip the broad offer of &quot;digital marketing for law firms.&quot; A family lawyer and a corporate merger partner at the same firm have almost nothing in common when it comes to finding clients.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Lawyers also read for a living. They&apos;ll notice a vague claim, an exaggerated result or a detail that doesn&apos;t match their website. So write plainly and leave out anything you can&apos;t prove.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose a practice area you can actually help</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Jaipur SEO agency deciding between two fictional firms in Manchester. One handles personal injury and employment disputes. The other advises businesses on acquisitions. Both are law firms, but only the first is likely to depend heavily on people searching the web for help.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Business law firms often get work through referrals and existing relationships. They might still need help with content, recruitment pages or a website redesign. Just don&apos;t pitch them local search ads as if every partner were waiting for strangers to fill in a form.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d pick one practice area for each campaign:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Practice area</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Who to contact</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Reasonable angle</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Personal injury or family law</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Managing partner or marketing manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Consultation forms, local practice pages</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Employment law</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Head of employment department</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Explainer articles, enquiry routing</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Corporate and commercial law</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Managing partner or business development lead</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Partner biographies, thought-leadership editing</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Conveyancing and private client</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Firm director or practice manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fee transparency pages, online enquiries</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">At a small firm, the managing partner may approve everything. At a larger one, start with the marketing or business development team. They&apos;re used to talking to agencies, and they know which partners have budget.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Look for something a lawyer would correct</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s my research routine. Open the chosen practice page on the firm&apos;s site. Read the first few paragraphs and check whether it&apos;s clear who the service is for and what happens after someone gets in touch. Then open two partner profiles linked from that page.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Sometimes the profile still lists a lawyer who moved, or the practice page names nobody at all. Check once more before mentioning it. A lawyer could have the same name at another office, or the page could have changed since you looked.</p>
      <p className="text-[#475569] leading-relaxed mb-4">UK solicitors give you another concrete thing to inspect. The SRA&apos;s <a href="https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Transparency Rules</a> require firms to publish cost and service information for certain services, along with complaints information. I wouldn&apos;t write an email accusing a firm of breaking those rules. You can mention that a price page is hard to find on mobile and offer to make it easier to read.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to law firms: sample templates</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For a managing partner</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {{practice_area}} page on mobile

Hi {{first_name}},

I read {{firm}}'s {{practice_area}} page while looking at firms in {{city}}. It explains your services well. On a phone, though, the consultation form is at the very bottom, and there's no link to it near the top.

Our team edits and rebuilds practice pages for small law firms. I'd suggest adding a short summary of the first consultation and a link to the form near the opening section.

Could I send a marked-up screenshot? No call needed.

{{sender_name}}
{{agency}}
{{postal_address}}
Reply "unsubscribe" to stop these emails.`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For a legal marketing manager</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Editing partner articles

Hi {{first_name}},

I saw {{partner_name}}'s article on {{article_topic}}. It's a useful explanation of {{specific_detail}}.

We turn notes and recorded conversations from lawyers into draft articles, which the lawyer then reviews and approves. Would an outside editor be useful when your partners don't have time to write?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only write the second one if you&apos;ve read the article. If you can&apos;t name a specific detail, don&apos;t pretend. You can find more ideas for opening lines in <Link href="/blog/cold-email-first-line-personalization" className="text-[#0058be] font-medium hover:underline">cold email first line personalization</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Both templates avoid promising case wins or a fixed number of clients. Good. Keep it that way in your follow-ups too.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Confidentiality comes up early</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Expect the firm to ask how you&apos;d handle sensitive information. You don&apos;t need to put a security questionnaire in your opening email, but have an answer ready for the first reply.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A reasonable reply would say which systems your team uses, who gets access, and whether you&apos;re willing to sign the firm&apos;s NDA. If your work only involves public website content, say that. Narrowing the scope can make an overseas agency easier to approve.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Be careful about the follow-up content as well. Never ask a prospect to send client details over email to demonstrate a problem.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What about lawyer advertising rules?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Your own cold email is a sales message to a business. The campaigns you later run for the firm are a separate matter, and those may be governed by the professional rules where the lawyers practise. In England and Wales, for example, the SRA publishes a warning notice on <a href="https://www.sra.org.uk/solicitors/guidance/marketing-public/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">marketing your services to members of the public</a>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re pitching advertising, offer to submit copy for the firm&apos;s approval before anything goes live. That&apos;s a practical detail, and it shows you won&apos;t publish claims on their behalf.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For your own UK outreach, check the <Link href="/blog/cold-email-uk-gdpr-pecr" className="text-[#0058be] font-medium hover:underline">cold email rules under UK GDPR and PECR</Link>. Sole practitioners need a closer look than incorporated firms or LLPs.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Following up with a busy partner</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Lawyers may be in court, in meetings or working toward filing deadlines. I&apos;d leave more room between emails than you would for a quick ecommerce pitch.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Try this as a follow-up:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: {{practice_area}} page on mobile

Hi {{first_name}}, I made the screenshot I mentioned. The note on it shows where I'd place the consultation link. Happy to send the editable notes to whoever maintains your site.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Before attaching anything, think about whether an attachment will get through the firm&apos;s filters. A plain email asking permission to send it is often simpler. If they already asked for the screenshot, send it.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the reply says &quot;speak to our office manager,&quot; send a fresh email to that manager and include the original context. Don&apos;t make them dig through a long thread to understand the offer.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When a firm says no</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Some firms will tell you their marketing is handled by a parent group or an existing agency. Thank them and stop. If they give a renewal month and you&apos;re curious, it&apos;s fine to ask once whether you can check back then. Record the answer.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Proofread like the recipient will</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Confirm the partner still works at the firm and handles that practice area.</li><li>Use the correct firm name, including any recent merger or rename.</li><li>Remove superlatives and any result you can&apos;t document.</li><li>Check that your proposed sample doesn&apos;t require confidential information.</li><li>Make sure the email contains one clear request.</li><li>Read the whole thing aloud. If a sentence sounds like a brochure, cut it.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">This level of research doesn&apos;t scale to thousands of firms a week. I don&apos;t think it should. A smaller list of firms in one practice area gives you better emails and makes every reply easier to handle.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When you&apos;ve written separate versions for each practice area, LeadSnipper can send them from your own inboxes with personalization fields and automated follow-ups. Take a look at <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">LeadSnipper&apos;s cold email software</Link> if you&apos;d like to set up that campaign.</p>
    </BlogLayout>
  );
}
