import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-vs-spam")!;

export default function PostColdEmailVsSpam() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Cold email vs spam: the difference comes down to targeting, honesty and how you treat the recipient. A cold email is a relevant pitch sent to a specific person you chose, whereas spam is generally indiscriminate or deceptive mail sent to whoever happens to be on a list. The recipient hasn&apos;t asked for either message, and they can mark either one as spam.</p>
      <p className="text-[#475569] leading-relaxed mb-4">That last point trips up a lot of new agencies. You might feel your email is perfectly polite. The reader only sees a stranger asking for their time.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email vs spam: side-by-side differences</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Say a Jaipur SEO shop emails two UK law firms. The first email mentions that the firm&apos;s page for employment disputes isn&apos;t showing its office location, and offers a quick look at the local search setup. The second email goes to 5,000 addresses bought online, uses the subject &quot;Re: our agreement&quot;, and offers &quot;page one rankings guaranteed&quot;.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Both are unsolicited. I&apos;d call the first a cold email and the second spam.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Check</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Thoughtful cold email</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Spam-like email</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Audience</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Chosen because the offer fits their role</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Bought or scraped without much filtering</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Sender identity</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Real name, company and postal details</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fake name, lookalike identity or hidden details</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Subject line</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Matches what&apos;s inside the email</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fake &quot;Re:&quot; or &quot;Fwd:&quot; to suggest an earlier chat</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Message</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One specific reason for writing</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Generic pitch that fits any recipient</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Opt-out</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Easy to find and honoured everywhere</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Missing, hidden or ignored</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Follow-ups</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Stop after a reply or refusal</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Continue regardless</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Personalizing a name doesn&apos;t settle it. &quot;Hi James, I came across your company and was impressed&quot; can be sent to every James in a database.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Is cold email spam under US and UK law?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Laws use their own definitions, and they don&apos;t always match what people mean when they complain about spam.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Under the US CAN-SPAM Act, the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC</a> doesn&apos;t require you to get consent before sending commercial email. It does require honest headers and subject lines, a valid physical postal address, and a clear opt-out. Opt-out requests must be honoured within 10 business days. The rules apply to B2B email too. See our breakdown of <Link href="/blog/is-cold-email-legal-us-can-spam" className="text-[#0058be] font-medium hover:underline">CAN-SPAM rules for cold email</Link> for the details.</p>
      <p className="text-[#475569] leading-relaxed mb-4">In the UK, the <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s guidance on electronic mail marketing</a> treats corporate bodies differently from individuals. You can email corporate bodies such as limited companies, though you should keep a do-not-contact list and respect objections. Sole traders and some partnerships are treated like individuals, which generally means you need consent. Data protection rules still apply when you email a named employee.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re emailing Dubai, check the UAE rules separately. Don&apos;t assume one template&apos;s footer covers every country.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Mailbox providers care about reactions</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Gmail and Outlook don&apos;t read your intentions. They see technical signals and recipient behaviour. If people mark your messages as spam, that works against future messages from your domain.</p>
      <p className="text-[#475569] leading-relaxed mb-4">According to <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s email sender guidelines</a>, senders should keep the spam rate reported in Postmaster Tools below 0.10% and avoid reaching 0.30% or higher. A small campaign may not show data there at all, which is one more reason to pay attention to individual negative replies.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Passing authentication doesn&apos;t make a message wanted mail. SPF, DKIM and DMARC show that the email really came from your domain. A spammer can authenticate their own domain as well.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A rewrite you can borrow</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a hypothetical before and after from a Mumbai recruitment agency.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Before</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: your urgent hiring request

Dear Sir/Madam,
We are a leading recruitment firm offering world-class services.
Call me today for a free consultation!!! `}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The subject invents a previous request. There&apos;s no clue why this person was chosen, and no easy way out.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">After</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: contract QA testers for your Bengaluru team

Hi Priya,

I saw on your careers page that you're hiring four QA testers in Bengaluru.
We place contract testers for product teams, including short engagements
while permanent roles are still open.

Are contractors something you'd consider for this round?

Arjun Mehta
Example Recruiting, Mumbai
[Postal address]
Reply "stop" if you don't want further emails from us.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">It&apos;s still a sales email. That&apos;s fine. The reader can understand it and dismiss it in a few seconds.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check your campaign before you send</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Can you explain, in one sentence, why each group of recipients would care?</li><li>Do you know where the email addresses came from?</li><li>Does the subject line describe the actual content?</li><li>Is your name, company and location easy to find?</li><li>Is there a plain way to opt out?</li><li>Have you removed everyone who previously opted out, across all campaigns and clients?</li><li>Will follow-ups stop automatically when someone replies?</li><li>Would you be comfortable if the recipient forwarded this to a colleague?</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">The shared opt-out list is the one agencies forget. Suppose a prospect tells you no during a campaign for Client A. Two weeks later, your team uploads a fresh list for Client B and emails the same person. From their side, you ignored them.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What if a recipient says your email is spam?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t argue with them. Remove their address and look at similar contacts on the same list. If several people from one segment react the same way, pause that segment.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A short response is enough:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Sorry for the unwanted email. I&apos;ve removed your address and won&apos;t contact you again.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Then record where that contact came from. If most complaints trace back to one purchased database, stop using that source.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">My rule for borderline campaigns</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If the only reason a contact is on your list is that you had their email address, remove them. I&apos;d rather send 100 emails to people who&apos;ve got a plausible problem than 2,000 to a loosely filtered database. You lose some reach, but you get clearer feedback and fewer complaints.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also, don&apos;t hide behind tricks meant to dodge filters. Swapping words or rotating through throwaway domains won&apos;t make an irrelevant offer relevant. If you&apos;re unsure about your setup, run it through our <Link href="/tools/email-deliverability-checker" className="text-[#0058be] font-medium hover:underline">email deliverability checker</Link>, and read up on <Link href="/blog/email-spam-complaint-rate" className="text-[#0058be] font-medium hover:underline">spam complaint rates</Link>. This isn&apos;t legal advice, so get a proper opinion if a market&apos;s rules are unclear.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper lets agencies send from their own inboxes with daily caps, automatic pausing on bounce or complaint thresholds, and separate client workspaces. If that would help you keep campaigns under control, have a look at <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper pricing</Link>.</p>
    </BlogLayout>
  );
}
