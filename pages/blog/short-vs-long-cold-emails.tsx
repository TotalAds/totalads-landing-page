import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("short-vs-long-cold-emails")!;

export default function PostShortVsLongColdEmails() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Could three sentences beat a beautifully written proposal? I&apos;d bet on the three sentences. Keep most first cold emails short, covering why you&apos;re writing, what you offer and one question, and use a longer email only when the offer is complex or the reader asks for more detail.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;ve written the same fictional pitch three ways below. Read them side by side and decide what deserves to stay.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Short, medium and long cold emails compared</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The word ranges here are practical editing guidelines, not measured benchmarks.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Length</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Approximate size</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Best fit</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Main risk</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Short</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">50–125 words</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">First contact, simple offer, follow-up</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Too vague to show why you wrote</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Medium</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">126–200 words</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Specialized service or offer needing some explanation</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Including background the reader doesn&apos;t need</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Long</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">More than 200 words</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Requested proposal, technical explanation, detailed response</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Burying the point and the next step</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">A short email isn&apos;t automatically better. &quot;We help companies grow. Open to a chat?&quot; is short, but it gives the recipient almost nothing to evaluate. Likewise, a longer email can hold attention if every paragraph adds something specific.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">The same pitch at three lengths: examples</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a web accessibility consultancy in India contacting a fictional online retailer, Harbor Home, in the UK. All three emails are examples.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Example 1: short cold email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Accessibility of Harbor Home's checkout

Hi [First name],

I looked at Harbor Home's checkout and noticed that the postcode field
relies on placeholder text instead of a visible label.

I'm [Your name] from [Agency]. We review online stores for accessibility
issues and work with developers to fix them.

I noted a couple of other labelling issues. Shall I send them over?

[Your name], [Agency]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">This version works for a first touch because it names one observation, identifies the sender and asks a simple question.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Example 2: medium cold email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Accessibility of Harbor Home's checkout

Hi [First name],

I looked at Harbor Home's checkout and noticed that the postcode field
relies on placeholder text instead of a visible label. When a shopper
starts typing, that text disappears, which can make the form harder to
complete.

I'm [Your name] from [Agency]. We review online stores for accessibility
issues and give development teams a prioritized list of fixes.

For a store like yours, I'd start with product search, the basket and
checkout, since those are the steps a customer needs to place an order.
We can deliver written findings for your developers or help implement
the changes.

Would you like me to send the other checkout notes I found?

[Your name], [Agency]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The extra detail helps because the service may be unfamiliar. It explains the problem and the working process without turning into a proposal.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Example 3: longer email after the prospect asks for details</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Accessibility review details for Harbor Home

Hi [First name],

Thanks for asking how a review would work. Here's a suggested scope.

1. Pages covered: homepage, one product page, product search, basket
and checkout.
2. Review process: automated checks plus manual keyboard and screen
reader checks.
3. Deliverable: a written list of issues, with affected pages, severity
and suggested fixes for your developers.
4. Walkthrough: a call to answer your team's questions and agree on
priorities.

To keep the work focused, I wouldn't review the entire catalogue in
this first phase. We'd choose representative templates and use those
findings to identify patterns elsewhere on the site.

If this scope looks right, which checkout or payment steps should we
include? We wouldn't need access to live customer data for the initial
review.

[Your name], [Agency]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">This longer message is justified because the recipient asked for it. Sending the same detail to someone who hasn&apos;t replied would ask them to read a proposal before they know whether they&apos;re interested.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to decide which length to use</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d start with the short version for most agency pitches. You can always send more detail after someone replies, and by then you know what they want to hear.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Ask yourself these questions before adding another paragraph:</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Does the reader already understand this type of service?</strong> Common services such as web design need less explanation than a specialized technical audit.</li><li><strong className="text-[#1e293b]">Is this the first contact?</strong> First emails should introduce one idea. Later replies can carry more detail.</li><li><strong className="text-[#1e293b]">Would removing this sentence change the reader&apos;s understanding?</strong> If not, cut it.</li><li><strong className="text-[#1e293b]">Is the detail about the recipient or about you?</strong> A sentence about their project usually earns more space than your agency&apos;s founding story.</li><li><strong className="text-[#1e293b]">Did the recipient request information?</strong> If they asked for pricing, scope or process, answer those questions directly.</li></ol>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to shorten a cold email without losing meaning</h2>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example draft before editing:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

I hope you're doing well and having a productive week. My name is
[Your name] and I'm reaching out from [Agency], which is a full-service
digital agency offering a wide range of services to businesses across
many industries. I was browsing your website the other day and I
wanted to say that I really liked what I saw, especially your new
furniture collection. We have helped many clients and I would love to
tell you more about our solutions. Please let me know if you would be
available for a call at your earliest convenience.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example after editing:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

I saw Harbor Home's new furniture collection. On the collection page,
the product photos don't include a close-up of the fabric.

I'm [Your name] from [Agency], and we produce product photography for
homeware stores. Would you like to see a few relevant samples?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The edited version replaces vague praise and self-description with a concrete observation and offer. Use it only if you actually saw that issue.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Cuts you can make to almost any draft</h3>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Remove apologies for sending the email.</li><li>Replace a list of services with the one service relevant to this prospect.</li><li>Move company history to your website or signature.</li><li>Combine repeated points into one sentence.</li><li>Delete any second or third closing question.</li></ul>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Make either length easy to read</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use short paragraphs, ideally one idea each. If a longer email covers several items, a numbered list helps the reader scan it. Check the result on a phone, where a dense paragraph takes up much more of the screen.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep your signature even when you cut the body. The <a href="https://ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guide</a> requires commercial emails to include a valid physical postal address and a way to opt out. If you write differently worded versions, <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s sender guidelines</a> still require the content to be accurate.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A quick length test for your own campaigns</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Write a short and a medium version that make the same offer. Send them to similar groups of prospects, keep the sender and timing comparable, and compare the quality of replies. Don&apos;t conclude too much from a handful of responses. If the short version produces confused replies, add back the missing explanation. If the longer version gets little interest, try removing background.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Follow-ups deserve their own editing pass; the <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence guide</Link> shows how to add a new point in each one. For technical products, see <Link href="/blog/cold-email-for-saas-companies" className="text-[#0058be] font-medium hover:underline">cold email for SaaS companies</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper lets agencies send personalized cold emails and automated follow-ups from their own inboxes and review campaign analytics. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Try it for 14 days free</a>, with no card needed, or see our <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">cold email software</Link> overview.</p>
    </BlogLayout>
  );
}
