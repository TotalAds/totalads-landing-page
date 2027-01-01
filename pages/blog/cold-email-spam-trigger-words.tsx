import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-spam-trigger-words")!;

export default function PostColdEmailSpamTriggerWords() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Spam trigger words in cold email are less important than the promises, pressure and tricks surrounding them: phrases like &quot;guaranteed results&quot;, fake reply prefixes and hard-to-find opt-outs make a message look untrustworthy. Skip the list of forbidden words. I&apos;d write something specific that you can back up, and make it easy for the reader to say no.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You don&apos;t need to panic because you typed &quot;free&quot; in an otherwise thoughtful email. Worry when the whole message reads like a flyer pushed under someone&apos;s door.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What spam trigger words can and can&apos;t tell you</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Lists of &quot;spam words&quot; circulate widely, often mixing ordinary words such as &quot;free&quot;, &quot;offer&quot; and &quot;urgent&quot;. Context matters. &quot;I can send a free outline&quot; describes a real offer if you intend to provide it. &quot;FREE!!! LIMITED OFFER!!! ACT NOW!!!&quot; creates pressure and tells the reader nothing about why you contacted them.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s email sender guidelines</a> cover authentication, message formatting, accurate sender information and spam complaints. They tell senders to keep spam rates reported in Postmaster Tools below 0.3%, and to aim below 0.10%. Those are user-reported spam rates, so the recipient&apos;s reaction to your message matters. No copy checklist can guarantee inbox placement.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This article focuses on editing the words and presentation of your email. For technical causes, see <Link href="/blog/why-cold-emails-land-in-spam-fix-today" className="text-[#0058be] font-medium hover:underline">why cold emails land in spam</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Eight copy mistakes and how to rewrite them</h2>
      <p className="text-[#475569] leading-relaxed mb-4">All of the following are fictional examples.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">1. Promising results you can&apos;t guarantee</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`We guarantee you'll double your revenue in 30 days!`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`I reviewed your product category pages and noted a few ways to make
the descriptions more specific. Would you like to see them?`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Replace a sweeping promise with a concrete task or observation. If you mention a past result, use one you can substantiate and have permission to share.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">2. Faking an existing conversation</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: our discussion

Hi [First name], following up on my previous note...`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After, for a genuine first email:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [Company]'s product category pages

Hi [First name], we haven't spoken before. I'm writing about...`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Google specifically says not to use Re: or Fwd: in subject lines unless the message is an actual reply or forward.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">3. Inventing urgency or scarcity</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Only one slot left this week. Reply today or lose your chance!`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`If you're updating the site before your [month] launch, I can send
the notes by [day].`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">A real deadline related to the prospect&apos;s work is useful. A made-up deadline is pressure.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">4. Making the sender or message identity unclear</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`From display name: [Recipient's first name]
Subject: document attached`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`From display name: Arjun Shah, Example Studio
Subject: Suggestions for [Company]'s service page`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Use your real name and, if helpful, your agency. Don&apos;t put the recipient&apos;s name in your own display name to grab attention. Google advises that display names should identify the sender.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">5. Hiding where links go</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Click here: example.com/audit for a surprise.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Our category-page portfolio is here:
https://example.com/portfolio`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">For a first cold email, consider whether you need a link at all. Offering to send a sample lets the prospect decide. If you include a link, describe its destination accurately.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">6. Sending unexpected attachments</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Please open the attached proposal and let me know what you think.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`I've prepared a short outline for [Company]. May I send it over?`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">An unexpected file asks the recipient to trust a stranger. Ask first, then deliver what you promised.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">7. Overloading the format</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`BIG NEWS!!! We help businesses with SEO, ads, websites, branding,
social media, video AND more...`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`We help independent retailers write clearer product descriptions.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid using all caps, repeated punctuation or several colors and fonts. If you use HTML, keep it simple. Google&apos;s guidelines say not to hide content with HTML and CSS, because hidden content may cause messages to be marked as spam.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">8. Making it awkward to say no</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`If you're not interested, please let me know why so I can understand
your concerns.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`If you'd rather not receive further emails, reply "unsubscribe".`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">A simple opt-out respects the reader. The <a href="https://ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guide</a> requires commercial email to offer a clear opt-out method and include a valid postal address.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A full editing example</h2>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example email before editing</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Urgent opportunity!!!

Dear Sir/Madam,

Congratulations! You've been selected for an exclusive offer.
Our revolutionary service guarantees explosive growth at zero risk.

Click here now to claim your free audit. Act fast!

Best regards,
Growth Team`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example email after editing</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [Company]'s [service] page

Hi [First name],

I read the [service] page on [Company]'s website. It explains what you
do, but the page title doesn't mention [city], where your team works.

I'm [Your name] from [Agency]. We write and edit service pages for
[type of business].

I drafted an alternative title and introduction for that page. Would
you like me to send them to you here?

[Your name]
[Agency]
[Postal address]

Reply "unsubscribe" if you don't want further emails from me.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The rewrite doesn&apos;t depend on swapping synonyms for supposedly dangerous words. It changes the entire message into a relevant, identifiable offer.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A copy review checklist to share with your team</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Check</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Question to ask</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Sender</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Does the display name clearly identify the person sending?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Subject</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Does it accurately describe this email?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Relevance</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Is there a clear reason this particular person received it?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Claims</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Can we support every statement and deliver every offer?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Urgency</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Is any deadline real?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Links and files</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Is each one needed, and would the recipient expect it?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Personalization</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Are all merge fields filled in correctly?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Opt-out</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Can the reader stop future messages easily?</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to edit your next campaign</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d read the email out loud before launch. If you hear yourself sounding like a late-night sales ad, rewrite that part, whatever words you used.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Read the subject, preview text and body as if you didn&apos;t know the sender.</li><li>Highlight every promise, number, deadline and claim about the recipient.</li><li>Verify each highlighted item or delete it.</li><li>Remove unnecessary links, attachments and formatting.</li><li>Send a test to yourself and confirm the signature and opt-out line appear.</li><li>Start with a small batch and monitor replies and complaints before sending more.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">If copy edits don&apos;t solve delivery problems, check your authentication and sender setup. Use the <Link href="/tools/email-deliverability-checker" className="text-[#0058be] font-medium hover:underline">email deliverability checker</Link>, then follow the <Link href="/blog/cold-email-deliverability-checklist" className="text-[#0058be] font-medium hover:underline">cold email deliverability checklist</Link>. For a broader overview, read <Link href="/blog/how-to-avoid-spam-folder-cold-email" className="text-[#0058be] font-medium hover:underline">how to avoid the spam folder with cold email</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper combines cold email campaigns with SPF, DKIM, DMARC and MX checks, per-mailbox daily caps and auto-pause on bounce or complaint thresholds. It can&apos;t guarantee inbox placement, but it gives your agency tools to monitor sending health. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Start a 14-day free trial</a> with no card required.</p>
    </BlogLayout>
  );
}
