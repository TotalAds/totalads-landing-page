import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-cta")!;

export default function PostColdEmailCta() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Would you give half an hour to a stranger who has just told you their agency does web design? I wouldn&apos;t. A cold email CTA should ask for one small, specific next step that the recipient can accept with a quick reply. Save the meeting request for when the prospect has shown interest, unless the email already gives them a strong reason to talk.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Feel free to copy any closing line or email below, as long as you adapt the bracketed details before sending.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose a CTA that matches the reader&apos;s interest</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Think of your request as a ladder. The less the prospect knows about you, the smaller the first step should be.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">CTA type</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Effort for the reader</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">When to use it</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Example</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Permission to share</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Low</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">First email with a useful observation</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Shall I send you the two suggestions?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Diagnostic question</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Low to medium</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">When you need to learn who owns a task</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Is your team handling content in-house?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Referral</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Medium</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">When you may have the wrong person</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Who looks after the website at [Company]?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meeting</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">High</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">After a positive reply or a very relevant offer</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Would Tuesday at 10 AM UK time work for a short call?</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to write a cold email CTA in five steps</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d read your closing line on its own before sending. If you need the rest of the paragraph to understand the ask, make the ask clearer.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Decide what you want to happen next.</strong> Pick one outcome, such as permission to send a sample.</li><li><strong className="text-[#1e293b]">Check that the body earns it.</strong> If you close by offering notes on a product page, the body should mention that page.</li><li><strong className="text-[#1e293b]">Make the request concrete.</strong> Name what you&apos;ll send or what the call will cover.</li><li><strong className="text-[#1e293b]">Reduce the effort of replying.</strong> A question that can be answered with &quot;yes&quot; or a name is easy to handle on a phone.</li><li><strong className="text-[#1e293b]">Delete every other request.</strong> If the email also asks the reader to visit your site, watch a video and book a call, keep only the main one.</li></ol>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Copy-ready cold email CTA examples</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Permission-based CTAs for first emails</h3>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;I wrote down three changes to your [page name]. Would you like me to send them over?&quot;</li><li>Example: &quot;Want me to share a sample headline for [product]?&quot;</li><li>Example: &quot;I can send a short outline here by email. Interested?&quot;</li><li>Example: &quot;Would a rough mock-up of [page or feature] be useful?&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Only offer something you&apos;re prepared to deliver. Once the prospect says yes, send the promised item without making it conditional on a call.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Questions that start a conversation</h3>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;How does your team currently handle [task]?&quot;</li><li>Example: &quot;Is improving [area] something you&apos;re working on this quarter?&quot;</li><li>Example: &quot;Are you planning to update [page or product] before [event]?&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Keep these questions relevant and avoid asking for confidential information. Nobody owes a stranger details about their budget or internal problems.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Meeting CTAs for interested prospects</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Once they&apos;ve replied with interest, make the next step easy:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;Thanks for sending that over. Could we spend 15 minutes walking through the mock-up on [day]?&quot;</li><li>Example: &quot;Would [day, time, time zone] or [day, time, time zone] suit you for a short call about [topic]?&quot;</li><li>Example: &quot;If a call is easier, you can pick a time on my [scheduling page]. We can focus on [specific topic].&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re contacting buyers from India, always name the time zone. Daylight saving changes in the US and UK can also shift the difference from Indian Standard Time, so verify the actual date before proposing a slot.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">CTAs when you may have the wrong contact</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A polite way out for someone who&apos;s on the wrong email:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;If [topic] sits with someone else, could you point me to the right person?&quot;</li><li>Example: &quot;Are you the best person to ask about [Company]&apos;s [area]?&quot;</li><li>Example: &quot;Who on your team looks after [project]?&quot;</li></ul>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Follow-up CTAs</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Try lowering the effort required to reply:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Example: &quot;Should I send the outline, or is this not a priority right now?&quot;</li><li>Example: &quot;Would it be better to revisit this after [event or month]?&quot;</li><li>Example: &quot;Here&apos;s the one suggestion I mentioned: [suggestion]. Want the rest?&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">For timing, see our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Before and after: rewriting weak closing lines</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Weak closing (example)</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Why it&apos;s weak</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Rewritten example</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Let me know your thoughts.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The reader doesn&apos;t know what to respond to.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Would you like me to send the two page suggestions?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Book a demo, visit our site and follow us.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Too many actions.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Can I email you a short sample for [product]?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Are you free for a call today?</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Rushed and gives no reason to call.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Would a 15-minute call next week about your [page] help?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Reply now or miss out!</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Pressure without a real deadline.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Is this worth discussing before your [launch]?</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I&apos;d love to pick your brain.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Asks for the reader&apos;s time without offering value.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I have an idea for [page]. Shall I share it?</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A complete example: from weak ask to easy yes</h2>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example of an overloaded email ending</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

I noticed [Company] recently added a [product category]. We build
ecommerce websites and run ads. Can we schedule a 30-minute call this
week? Also check out my portfolio and let me know if you want pricing.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example of a focused rewrite</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [Company]'s new [product category]

Hi [First name],

I noticed [Company] recently added a [product category]. The new
collection page doesn't yet let shoppers filter by [attribute], which
could make a larger range harder to browse.

I'm [Your name] from [Agency]. Our team works on ecommerce navigation
and category pages.

I sketched a simple filter layout for that collection. Would you like
me to email it to you?

[Your name]
[Agency]
[Postal address]

If you'd prefer no further emails, reply "unsubscribe".`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example response after the prospect says yes</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

Here's the filter layout I mentioned: [link or attachment].
The main change is adding [attribute] as a filter near the top of the
collection.

If you'd like to talk through how it could work on your current store,
I'm happy to set up a short call.

[Your name]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A CTA is separate from an opt-out</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t hide your unsubscribe option or make it harder to use than your main CTA. For US commercial email, the <a href="https://ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guidance</a> requires a clear and conspicuous way to opt out. If your CTA uses a link, follow <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s email sender guidelines</a>: links should be visible and easy to understand, so recipients know what to expect when they click.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pre-send CTA checklist</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>There&apos;s one main question in the email.</li><li>The question connects to the observation and offer above it.</li><li>The reader can understand the request without rereading the email.</li><li>Any promised sample or resource is realistic for you to provide.</li><li>Suggested meeting times include a time zone.</li><li>Your footer gives a simple way to stop receiving emails.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">You can use a reply as the starting point for a longer conversation. Our guide to <Link href="/blog/outbound-stack-20-meetings-per-month" className="text-[#0058be] font-medium hover:underline">building an outbound stack</Link> covers the wider process, and the <Link href="/ai-cold-email-generator" className="text-[#0058be] font-medium hover:underline">AI cold email generator</Link> can help you draft alternatives to edit.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you run outreach for an agency, LeadSnipper brings replies into a unified inbox and shows campaign analytics, so you can see which messages lead to conversations. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Start a 14-day free trial</a> with no credit card.</p>
    </BlogLayout>
  );
}
