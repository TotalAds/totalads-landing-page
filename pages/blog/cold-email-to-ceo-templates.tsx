import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-ceo-templates")!;

export default function PostColdEmailToCeoTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A cold email to a CEO should focus on one business issue the CEO cares about, say why you&apos;re writing now and ask for a small response. Keep it to a few short paragraphs. If your offer belongs to a department head, consider emailing that person instead, or ask the CEO who handles it.</p>
      <p className="text-[#475569] leading-relaxed mb-4">CEOs at small companies often make buying decisions themselves. At a larger company, the CEO may forward a relevant email or never see it. Write something that works in either case, including when it&apos;s forwarded.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Is the CEO the right person to contact?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Before you write, check the size of the company and who owns the problem.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Company situation</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Who I&apos;d email</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner-run business with a small team</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The owner or founder</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Growing startup</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Founder or CEO if the issue affects company priorities</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Mid-sized company with clear departments</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The department head, with the CEO as a fallback</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Large enterprise</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The person responsible for that specific function</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose a Noida agency fixes website performance for online retailers. If the retailer has ten employees, the founder probably cares. If it has a dedicated e-commerce director and a technical team, the director is a better first contact.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Emailing the CEO when there&apos;s an obvious specialist can waste a contact. You may also annoy the specialist if the CEO forwards your message down with no context.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to email a CEO: what to research</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Spend a few minutes on sources the CEO would recognize:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The company&apos;s own announcements, such as a new location or product</li><li>Recent interviews or letters from the founder</li><li>Job postings that show what the team is building</li><li>The product or website itself, if your offer relates to it</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Pick one detail and connect it to your point. Don&apos;t list everything you found to prove you did research.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid fake familiarity. Writing &quot;Following up on our conversation&quot; when you&apos;ve never spoken is dishonest, and it can also run into rules about misleading email. The <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guide</a> requires commercial emails to use accurate sender information and subject lines that reflect the content.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to a CEO templates</h2>
      <p className="text-[#475569] leading-relaxed mb-4">These are fictional examples. Replace the observations with things you&apos;ve verified.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">After a company announcement</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Your second location in Leeds

Hi Catherine,

I saw that [Company] is opening a second clinic in Leeds in March. Your current website sends every appointment request to the Bristol reception team.

We set up location-specific booking pages for clinics, so each location gets its own requests and opening hours.

Is the booking setup for Leeds already sorted? If your operations manager is handling it, I'd be happy to send them the details.

[Your name]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Pointing out a specific problem</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Mumbai development shop notices that a Texas retailer&apos;s mobile site has a broken size guide.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Size guide on your mobile product pages

Hi Robert,

On my phone, the size guide button on [product page URL] doesn't open. I tried it in Safari this morning, and the same button worked on desktop.

I run a small development team that fixes issues like this in online stores. I can send you a screen recording so your developer can take a look. Would that be useful?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Check the issue again right before sending. If the company already fixed it, your email looks careless.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you&apos;re writing to a founder about growth</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Customer questions after the UAE launch

Hi Sara,

Congratulations on launching [Product] in the UAE. I read your post about setting up local customer support.

We help software companies write Arabic and English help center articles. If your support team is getting repeated questions from new customers, we could turn the most common ones into documentation.

Who is looking after customer documentation on your team?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">This version doesn&apos;t force a meeting. Asking who owns the problem is reasonable, especially if the CEO has a team.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Emailing an executive assistant</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Who handles packaging suppliers at [Company]?

Hi [Assistant name],

I'm hoping you can point me in the right direction. We supply recyclable mailer packaging to consumer brands, and I noticed [Company] recently added a refill range.

Is there a procurement or operations person responsible for packaging? I'd rather contact them directly than take up [CEO name]'s time.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Treat assistants with respect. Their job includes filtering requests, and trying to trick them into passing you through is a bad idea.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A short follow-up</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Size guide on your mobile product pages

Hi Robert,

I checked the product page again today and the mobile size guide still doesn't open. Here's a screenshot: [URL]

If someone else on your team owns this, feel free to forward my note.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">One useful follow-up beats several messages asking whether the CEO had a chance to read your email.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to cut before sending</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Read your draft as if you were standing in an elevator. Cut anything that doesn&apos;t help the CEO decide.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Company history that starts with the year you were founded</li><li>A list of every service you offer</li><li>Flattery about the CEO being inspirational</li><li>Attachments they didn&apos;t ask for</li><li>Several questions at the end</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d also skip the claim that you can save them a specific amount of money unless you have evidence for that number. A made-up promise is worse with a CEO, because they&apos;ll ask where it came from.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Subject lines for CEO emails</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Use plain language that describes the topic. &quot;Your second location in Leeds&quot; is better than &quot;Partnership opportunity&quot;. Don&apos;t add &quot;Re:&quot; to pretend there&apos;s an earlier thread.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You can find more ideas in our guide to <Link href="/blog/cold-email-subject-lines" className="text-[#0058be] font-medium hover:underline">cold email subject lines</Link>. For the opening sentence, see <Link href="/blog/cold-email-first-line-personalization" className="text-[#0058be] font-medium hover:underline">cold email first-line personalization</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">If the CEO replies</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Answer while the conversation is fresh, and respect what they told you.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If they forward you to a colleague, start that new email by summarizing the original point in one or two sentences. The colleague may not have read the thread.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If they say no, thank them and stop. If they ask for information, send that information in the body of the email rather than insisting on a call first.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Some CEOs will reply from their phone with just a few words. Match their brevity.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Sending to executives at scale</h2>
      <p className="text-[#475569] leading-relaxed mb-4">You can personalize a handful of CEO emails by hand. If you&apos;re running a campaign for an agency client, keep the same standard: every personalized detail should be accurate, and the list should contain the right decision makers.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> supports personalization, optional email verification with your own Reoon key and scheduling in the buyer&apos;s time zone. It sends through your agency&apos;s existing mailboxes. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try LeadSnipper for 14 days</a> without a credit card.</p>
    </BlogLayout>
  );
}
