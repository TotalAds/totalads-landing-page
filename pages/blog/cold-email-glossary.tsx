import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-glossary")!;

export default function PostColdEmailGlossary() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">This cold email glossary explains 30 terms you&apos;ll meet when planning, sending and measuring cold email campaigns. The terms fall into four groups: finding prospects, preparing your email setup, writing and sending messages, and reading results. Keep it handy the first time a bounce message or a client report throws an acronym at you.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;ve grouped the entries by the order you&apos;re likely to encounter them. The examples are hypothetical.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email glossary: prospecting terms</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">1. Cold email</h3>
      <p className="text-[#475569] leading-relaxed mb-4">An email to someone who hasn&apos;t previously engaged with you, usually to start a business conversation. A Pune web agency writing to a Texas dentist it&apos;s never spoken to is sending a cold email.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">2. Prospect</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A person or company that could reasonably buy what you sell. Not every contact is a prospect. If you only redesign websites and the contact just launched a new one, they may be a poor fit.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">3. ICP (ideal customer profile)</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A description of the type of company you serve best. &quot;Independent dental practices in the US with one to three locations&quot; is an ICP. &quot;Businesses that need marketing&quot; is too vague to help.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">4. Decision-maker</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The person who can approve a purchase or strongly influence it. At a small clinic that might be the owner. At a larger firm, an operations manager may evaluate vendors before a director signs off.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">5. Lead list</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The set of contacts you plan to email, usually stored as a CSV or spreadsheet. A basic list has columns for first name, email, company and website, plus anything you&apos;ll use to personalize the message.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">6. Email verification</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Checking whether an email address appears able to receive mail before you send to it. Verification reduces bounces, but it can&apos;t tell you if the person is interested.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">7. Catch-all domain</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A domain configured to accept mail addressed to any mailbox name, even ones that don&apos;t exist. Verification tools often can&apos;t confirm individual addresses on these domains. Our <Link href="/blog/catch-all-accept-all-email-cold-email-2026" className="text-[#0058be] font-medium hover:underline">guide to catch-all emails</Link> covers how to handle them.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Email deliverability terms and technical setup</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">8. DNS</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The Domain Name System translates domain names into information computers use. You edit DNS records at your DNS host to connect your domain to a website and to email services.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">9. MX record</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A mail exchange record tells other servers where to deliver incoming email for your domain. If your MX records are wrong, prospect replies may never reach you.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">10. SMTP</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Simple Mail Transfer Protocol is the standard servers use to send and transfer email. When a tool offers custom SMTP, it can send through your provider using the outgoing mail settings you supply.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">11. IMAP</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Internet Message Access Protocol lets software read and sync messages stored in a mailbox. Cold email tools often use IMAP to detect replies.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">12. SPF</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Sender Policy Framework is a DNS record listing the servers allowed to send email for a domain. Publish only one SPF record per domain.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">13. DKIM</h3>
      <p className="text-[#475569] leading-relaxed mb-4">DomainKeys Identified Mail adds a digital signature to outgoing email. The receiving server checks it against a public key in your DNS.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">14. DMARC</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A policy that checks whether SPF or DKIM passed for a domain aligned with the visible From address. It also tells receivers what you&apos;d like them to do with messages that fail. Google lists the requirements for senders in its <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">email sender guidelines</a>.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">15. Warm-up</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Gradually increasing sending from a new mailbox or domain. The same word is used for automated services that exchange emails to simulate engagement, so ask which meaning someone intends.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">16. Sender reputation</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The assessment mailbox providers make about a sending domain or IP address, based on signals such as complaints, bounces and sending patterns. You can&apos;t see one universal score because each provider has its own view.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">17. Blacklist (blocklist)</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A published list of IP addresses or domains associated with spam or abusive activity. Some receiving servers consult these lists when deciding whether to accept mail.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">18. Deliverability</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Whether your email reaches the inbox rather than spam or being rejected. Delivery only means the receiving server accepted the message. An accepted message can still go to junk.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Writing and sending: cold email terminology</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">19. Sequence (cadence)</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The first email plus planned follow-ups. For example, day 1, day 4 and day 9. A good sequence stops when the prospect replies.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">20. Merge tag</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A placeholder replaced with each prospect&apos;s details. If your email says &quot;Hi &#123;&#123;first_name&#125;&#125;&quot;, the tool inserts &quot;Hi Aisha&quot; for that contact. Always set a fallback or check for empty fields.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">21. Spintax</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A way to write alternative wordings inside one template, such as &#123;Hi|Hello&#125;. The sending tool picks one option for each message. Use it for natural variation, not to disguise a bad pitch.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">22. CTA (call to action)</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The action you ask the reader to take. &quot;Should I send over two examples?&quot; is a smaller CTA than &quot;Book a 45-minute demo this Friday.&quot;</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">23. Daily cap</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The maximum number of emails a mailbox is allowed to send in a day. Remember that follow-ups usually count toward it.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">24. Pacing</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Leaving gaps between outgoing emails instead of sending them all at once. Pacing spreads your daily volume across working hours.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Results and list management terms</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">25. Hard bounce and soft bounce</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A hard bounce is a permanent failure, such as an address that doesn&apos;t exist. A soft bounce is usually temporary, like a full mailbox or a server that&apos;s briefly unavailable. The <a href="https://www.rfc-editor.org/rfc/rfc5321.html" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">SMTP standard</a> uses 4xx replies for temporary negative responses and 5xx for permanent ones.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">26. Spam complaint</h3>
      <p className="text-[#475569] leading-relaxed mb-4">When a recipient marks your email as spam or junk. Complaints hurt because they tell the mailbox provider the message was unwanted.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">27. Suppression list</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Contacts you must not email again, including people who opted out and often addresses that hard-bounced. Check every new list against it before sending.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">28. Reply rate</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The share of recipients or sent emails that received a reply, depending on how your tool calculates it. Two tools can show different rates for the same campaign, so check the denominator. See <Link href="/blog/how-to-measure-cold-email-reply-rate" className="text-[#0058be] font-medium hover:underline">how to measure cold email reply rate</Link>.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">29. Positive reply</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A response showing interest, such as asking for pricing or agreeing to a call. An out-of-office auto-reply is a reply in some systems, but it isn&apos;t interest.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">30. A/B test</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Sending two versions to comparable groups to see which performs better. Change one element, like the subject line or CTA, so you know what caused any difference.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How these terms fit into one campaign</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a hypothetical SEO agency in Jaipur contacting UK law firms:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Stage</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What the agency does</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Terms involved</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prepare</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Connects a business mailbox and checks DNS</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">DNS, MX, SPF, DKIM, DMARC</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Build the list</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Chooses employment law firms and verifies contacts</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">ICP, lead list, email verification</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Write</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Drafts an opening email and two follow-ups</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Merge tag, CTA, sequence</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Send</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Limits daily volume and spaces out emails</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Daily cap, pacing</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Review</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Removes opt-outs and reads interested replies</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Hard bounce, suppression list, positive reply</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re new to this, don&apos;t try to memorize everything. Learn the deliverability terms before your first send, because mistakes there affect every email afterward. The writing terms will make sense once you&apos;ve drafted a campaign or two.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When you&apos;re ready to put a campaign together, <Link href="/" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> sends from your agency&apos;s own inboxes and includes personalization, follow-ups and campaign analytics. There&apos;s a 14-day free trial if you want to <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try LeadSnipper</a>.</p>
    </BlogLayout>
  );
}
