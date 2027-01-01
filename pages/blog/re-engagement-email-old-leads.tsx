import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("re-engagement-email-old-leads")!;

export default function PostReEngagementEmailOldLeads() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A re-engagement email contacts an old lead with a fresh reason to talk, such as a change at their company, something new you offer or the date they asked you to get back in touch. Remind them who you are, refer to the last conversation and ask one easy question. Don&apos;t send the same message to every old contact in your spreadsheet.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Old lists are tempting. You already paid for them, or spent hours building them, and some of those people once replied. But some addresses will be dead by now, and some people will have forgotten you entirely.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Clean your list before sending a re-engagement email</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d start by removing people, not writing copy.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Remove everyone who unsubscribed, complained or asked not to be contacted.</li><li>Remove addresses that hard-bounced.</li><li>Separate existing customers so they don&apos;t receive a prospecting email.</li><li>Check whether the contact still works at that company.</li><li>Verify the remaining addresses if the list has been sitting for months.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">People change jobs and companies close domains. Sending to a neglected list can push up your bounce rate, which is bad for every other campaign on that mailbox. Read our guide to <Link href="/blog/email-list-cleaning-why-verification-prevents-bounce-disasters" className="text-[#0058be] font-medium hover:underline">cleaning an email list</Link> if you&apos;re unsure where to begin.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also check whether you&apos;re still allowed to contact these people. In the UK, the <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s guidance on electronic mail marketing</a> explains how PECR applies to different types of recipients. An old conversation doesn&apos;t automatically give you permission forever. There&apos;s a separate overview of <Link href="/blog/cold-email-uk-gdpr-pecr" className="text-[#0058be] font-medium hover:underline">UK cold email rules</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose the message based on why the lead went cold</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Look at your notes from the last exchange. That&apos;s usually where the opening line is hiding.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What happened last time</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Angle for the new email</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">They said the budget was frozen</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ask whether the project is back on the calendar</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">They asked you to return in a later month</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Refer to that date</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">They wanted a feature you didn&apos;t have</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Mention it only if you now offer it</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">They never replied to any email</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Send one new, relevant message or leave them out</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">They chose another provider</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ask how things are going without criticizing that provider</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d spend most of my effort on people who replied before. A lead who ignored four cold emails six months ago is barely a lead.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Re-engagement email templates for old leads</h2>
      <p className="text-[#475569] leading-relaxed mb-4">All of the following scenarios are hypothetical.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When the prospect asked you to check back</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose a Delhi marketing agency spoke with a real estate firm in Dubai, and the firm said it would revisit marketing after opening a second office.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: The second office launch

Hi Khalid,

When we spoke in August, you suggested I get back in touch after your Abu Dhabi office opened. I saw on your website that it's now taking appointments.

Are you still looking for help with marketing for that location? If so, I can send a short plan covering the first few weeks.

[Your name]
[Agency]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When budget or timing stopped the project</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Is the customer portal project still planned?

Hi Rachel,

Last spring we discussed rebuilding your customer portal. You paused the project because your team was focused on moving warehouses.

Has that project come back onto your list for this year? If the original scope is still too large, we could start with just the login and order history pages.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t pretend you don&apos;t remember why they paused. Referring to it shows you kept notes.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you have something new to offer</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Hindi and English support for your store

Hi Ankit,

When we talked about your online store, you asked whether our team could build a bilingual storefront. At the time, we couldn't take that on.

We've since added that work to our services. Is a bilingual store still something you're considering?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only write this if the change matters to that particular person. A new logo on your website isn&apos;t news to them.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When the lead chose someone else</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: How's the new booking system?

Hi Dr. Green,

You chose another developer for your clinic's booking system last year, which made sense given your timeline.

I won't assume anything is wrong with it. If you ever need an extra hand with maintenance or new features, our team is available for smaller projects as well.

Should I keep in touch, or would you rather I close my notes?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">That last question gives them a clean way out. Some people will tell you to close the file. Respect it.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When there&apos;s no specific news</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Checking in from [Agency]

Hi Peter,

We exchanged a few emails last October about improving the search visibility of your legal services pages.

I'm writing because we're planning our content work for the coming quarter, and I remembered that your employment law pages were the priority. Is that still on your list?

If not, no need to explain. A short "not now" is enough.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d use this version sparingly. If you can&apos;t find any reason to write, it&apos;s often better not to.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to send re-engagement emails safely</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start with a small batch of the contacts you know best. Watch bounces, replies and complaints before sending to the rest. If bounces jump, stop and check the list again. Our <Link href="/blog/cold-email-bounce-rate" className="text-[#0058be] font-medium hover:underline">cold email bounce rate guide</Link> explains how to calculate and investigate them.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t dump thousands of old addresses into a mailbox on Monday morning. Even if the copy is good, the sudden volume and the stale data can hurt your sender reputation.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep your old notes accurate, too. Nothing feels worse than receiving &quot;Congrats on the new role&quot; a year after changing jobs.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">What to do with the replies</h3>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>If they&apos;re interested, answer the actual question and suggest a next step.</li><li>If they&apos;ve moved companies, don&apos;t automatically add their new address without checking the rules that apply.</li><li>If they say the timing is still wrong, ask when would be better and record the answer.</li><li>If they want no further contact, add them to your suppression list.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">One follow-up after the re-engagement email is enough for me. After that, archive the contact.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A note on newsletters</h2>
      <p className="text-[#475569] leading-relaxed mb-4">This advice is about one-to-one sales leads. If you&apos;re trying to win back inactive newsletter subscribers, send that campaign through your newsletter platform and give them a choice to stay subscribed or leave. Don&apos;t move unengaged subscribers into a cold email campaign to get around their preferences.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you run campaigns for several clients, <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> lets you import lists from CSV or Excel, optionally verify addresses with your own Reoon key and pause sending when bounce or complaint thresholds are reached. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> if that would help with your next campaign.</p>
    </BlogLayout>
  );
}
