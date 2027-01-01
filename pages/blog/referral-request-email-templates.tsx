import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("referral-request-email-templates")!;

export default function PostReferralRequestEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A referral request email asks someone who already knows your work whether they can connect you with a specific type of person you could help. Send it after a good result or a positive conversation, describe exactly who you&apos;re looking for and make it easy to decline. A vague &quot;Do you know anyone?&quot; puts all the thinking on the other person.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Asking can feel awkward. I get it. But a former client who was happy with your work may simply not realize you&apos;re taking on new projects.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When to send a referral request email</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Timing does most of the work here. Good moments include:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Just after a client thanks you for finishing a project</li><li>After a monthly report that shows progress they&apos;re pleased with</li><li>When a client renews or extends the contract</li><li>At the end of a project, during handover</li><li>When a colleague mentions a problem you know how to solve</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t ask in the middle of a complaint or while an invoice dispute is unresolved. Fix that first.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Chandigarh SEO agency that has worked with a dental clinic in Toronto for six months. The clinic owner writes to say the new service pages are much clearer. That&apos;s a natural moment to reply with thanks and, if it feels right, ask for a referral. You don&apos;t have to force it into every thank-you, though.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Referral request email templates</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The following examples are fictional. Only describe results that actually happened.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">After a client gives positive feedback</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: New service pages

Hi Dr. Wilson,

Thanks, I'm glad the new pages are working well for your team.

We're taking on a couple of similar projects with independent clinics in Canada. If you know another clinic owner who's unhappy with their website, would you be comfortable introducing us?

No worries at all if nobody comes to mind.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Notice that it names a type of person and a problem. Your client can now think of someone specific.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">At the end of a project</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Handover complete for [Project]

Hi Jonathan,

I've sent over the final files and login details, so the handover is complete. It's been a pleasure working with you on the online store.

If another founder in your network is planning a store migration, I'd appreciate an introduction. We're especially interested in helping teams that sell in both the UK and Europe.

Thanks again for trusting us with this one.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the handover information easy to find. If the referral request distracts from important technical details, send it as a separate email a few days later.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Asking a past client</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: How's the new booking system treating you?

Hi Aisha,

It's been a few months since we launched your booking system. I hope the front desk team has settled into it.

I also wanted to ask if you know any other business owners in Dubai who still take appointments over WhatsApp and struggle to keep track of them. We're looking to work with more clinics like yours this quarter.

If someone comes to mind, you could forward this email to them. Either way, I hope things are going well.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Forwarding is less awkward for some clients because they don&apos;t have to write an introduction themselves.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Asking a peer who doesn&apos;t compete with you</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Clients asking about website maintenance?

Hi Rohan,

You mentioned that some of your branding clients ask what to do after their logo and guidelines are finished. Our team handles website maintenance for small businesses, and we're happy to help with that part.

If one of them needs maintenance, feel free to pass along my contact details. I'll do the same when a client needs branding work.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">This is a peer referral. If you want a formal arrangement with fees, discuss that separately.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When the client already offered to help</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Introduction to the operations team at [Company]

Hi Lisa,

On our call yesterday, you kindly offered to introduce me to [Name] at [Company]. I've written a short note below that you can forward if it's easier.

Thanks, Lisa. I appreciate it.

---

Hi [Name], this is [Your name] from [Agency]. Their team helped us move our help center to a new platform, and they thought their work might be relevant to your upcoming documentation project. I'll leave it to you two to decide whether a conversation makes sense.

---`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Write the forwardable note in the client&apos;s voice, and tell them they can edit it. Don&apos;t put praise in their mouth that they haven&apos;t expressed.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to ask for a referral via email without pressure</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Compare these two asks:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Avoid</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Try</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Please refer me to anyone who needs marketing.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Do you know a clinic owner who&apos;s planning to redesign their website?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Send me their phone number.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Would you be comfortable asking if they&apos;d like an introduction?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I&apos;ll need three referrals by Friday.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Only if someone comes to mind.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">As promised, I expect an introduction.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You mentioned you might know someone. Is now still a good time?</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t ask your client to hand over someone else&apos;s personal contact details without that person&apos;s knowledge. An introduction, or permission to make one, protects both relationships.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Should you offer a reward?</h3>
      <p className="text-[#475569] leading-relaxed mb-4">You can, but decide carefully. Some clients will find a cash reward odd, and some industries restrict referral payments. If you do offer an incentive, disclose it to the person being referred.</p>
      <p className="text-[#475569] leading-relaxed mb-4">In the US, the <a href="https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s endorsement guidance</a> explains that material connections, including payments or free products, should be disclosed when they affect an endorsement. A private introduction between two people is different from a public testimonial, but honesty still helps.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For most agency clients, I&apos;d start without any incentive. A genuine recommendation is worth more than one made for a gift card.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to do once you receive a referral</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Thank the person who made the introduction.</li><li>Contact the referred person promptly.</li><li>Mention the referrer naturally, without exaggerating what they said.</li><li>Don&apos;t add the referred person to an automated campaign.</li><li>Later, tell the referrer how it went, without sharing confidential details.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a thank-you you can send:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Dr. Wilson,

Thank you for introducing me to Dr. Ahmed. We had a useful conversation, and we're going to discuss his clinic's website next month. I appreciate you thinking of us.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the client doesn&apos;t respond to your referral request, let it go. One reminder is the maximum, and even that can feel pushy. They don&apos;t owe you a referral.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If your client asks what results you&apos;ve delivered, a clear report helps them describe your work to others. See our guide to <Link href="/blog/cold-email-reporting-for-agency-clients" className="text-[#0058be] font-medium hover:underline">cold email reporting for agency clients</Link>, or read about <Link href="/blog/get-clients-for-new-agency-without-case-studies" className="text-[#0058be] font-medium hover:underline">getting clients without case studies</Link> if you&apos;re just starting out.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Referrals and outbound can run side by side. When you need a steadier flow of new conversations than referrals alone provide, <Link href="/" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> helps agencies run cold email from their own inboxes. You can look at the <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">plans and pricing</Link> to see if it fits.</p>
    </BlogLayout>
  );
}
