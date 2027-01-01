import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-personalize-cold-email-at-scale")!;

export default function PostHowToPersonalizeColdEmailAtScale() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Nobody wants to receive &quot;Hi [first_name]&quot;, and nobody wants to write hundreds of emails manually. To personalize cold email at scale, group prospects by a shared business problem, write one template for each group and fill in a few carefully researched details for each recipient. That middle ground is where I&apos;d put my effort. You don&apos;t have to write every message from scratch, and you still avoid the generic pitch that only changes the recipient&apos;s first name.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You&apos;ll find an example spreadsheet, some templates and a review checklist below. All the names and data are fictional.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Decide how much personalization each prospect gets</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Not every account needs the same amount of research. Set tiers before you open your spreadsheet.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you only have time to research one detail per person, pick the detail that explains why your offer is relevant. A birthday or a recent holiday photo rarely does that.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Tier</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Who belongs here</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Personalization approach</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">High priority</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A small number of ideal-fit accounts</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Research each company and write a custom note</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Core segment</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Companies sharing a clear need</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Segment template plus one researched detail</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Broad but relevant</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Companies that fit your basic criteria</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Segment-level message with basic contact details</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">If a prospect doesn&apos;t fit any tier, don&apos;t send just because you have their email address.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 1: Build segments around a shared problem</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Split your list by something that changes what you&apos;d say. Industry alone may not be enough. For example, an SEO agency could divide its prospects into:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Dental clinics with several locations and separate location pages</li><li>Ecommerce stores with a large catalogue and thin category descriptions</li><li>B2B software companies publishing educational guides</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Each group has a different reason to care about SEO. A campaign for US, UK and UAE prospects may also need separate versions for spelling, local references and sending times.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 2: Create a clean personalization spreadsheet</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use one row per contact and one column per piece of information.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example spreadsheet, shown as fields for one contact:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`email: maya@example.com
first_name: Maya
company: Northside Dental
city: Austin
segment: multi-location dental clinic
observation: your Austin and Dallas location pages use the same page title
offer: location page title suggestions
source_url: https://example.com/locations
checked_on: 2027-01-01`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The source_url and checked_on columns don&apos;t need to appear in the email. They help you verify the message later.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Clean the fields before importing</h3>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Change &quot;NORTHSIDE DENTAL LLC&quot; to the name the company normally uses, such as &quot;Northside Dental&quot;.</li><li>Preserve capitalization in names like &quot;McKenna&quot; or brands like &quot;eBay&quot;.</li><li>Remove duplicate contacts and anyone who previously opted out.</li><li>Check that each observation fits grammatically into the sentence where it&apos;ll appear.</li><li>Delete information you don&apos;t need for the campaign.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Email verification is a separate task from cleaning text. See our guide to <Link href="/blog/email-list-cleaning-why-verification-prevents-bounce-disasters" className="text-[#0058be] font-medium hover:underline">cleaning an email list</Link> before sending to an imported list.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 3: Write a template around the fields</h2>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example template for the dental clinic segment</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [company] location pages

Hi [first_name],

I was looking at [company]'s website and noticed that [observation].

I'm [Your name] from [Agency]. We work on local SEO for clinics with
more than one location, helping each branch explain which services it
offers and where.

Would you like me to send [offer] for your [city] clinic?

[Your name]
[Agency]
[Postal address]

Reply "unsubscribe" to stop receiving emails from me.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example rendered email</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Northside Dental location pages

Hi Maya,

I was looking at Northside Dental's website and noticed that your
Austin and Dallas location pages use the same page title.

I'm Arjun from Example Studio. We work on local SEO for clinics with
more than one location, helping each branch explain which services it
offers and where.

Would you like me to send location page title suggestions for your
Austin clinic?

Arjun
Example Studio
[Postal address]

Reply "unsubscribe" to stop receiving emails from me.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The rendered version repeats &quot;location&quot; several times. Reading the assembled email reveals problems that are easy to miss in a template.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example of a tighter closing line</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Would you like me to send a few title suggestions for the Austin clinic?`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 4: Personalize more than the opening sentence</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A custom first line followed by an unrelated pitch still feels generic. Match at least these elements to the segment:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">The problem:</strong> describe an issue common to that group, using a verified detail where possible.</li><li><strong className="text-[#1e293b]">The offer:</strong> name the specific service or deliverable that addresses it.</li><li><strong className="text-[#1e293b]">The proof:</strong> use a relevant example you&apos;re allowed to share, or leave proof out.</li><li><strong className="text-[#1e293b]">The question:</strong> ask for a next step that suits the offer.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example segment adaptations</strong></p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Segment</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Problem sentence</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Offer sentence</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Multi-location clinics</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Each branch page should make clear where patients can book.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I can suggest clearer headings for your branch pages.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ecommerce stores</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your category pages have very little text describing the products.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I can draft a description for one category.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">B2B software</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your guides don&apos;t always link to the product pages they relate to.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I can send a short list of internal linking ideas.</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 5: Use AI as a drafting assistant, with checks</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If you use AI, give it the source material and limit what it can claim.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example prompt</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Using only the text below, write one sentence describing a specific
feature of this company's service page that relates to local SEO.
Do not invent facts, numbers or problems. If there is no relevant
detail, return "no detail found".

Company: [company]
Page text: [paste public page text]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Compare every generated claim with the source. If the model writes &quot;I loved your recent expansion&quot; and the source never mentions an expansion, discard the sentence.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 6: Review, then launch in small batches</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Filter the spreadsheet for blank values in required columns.</li><li>Preview several assembled emails from each segment, including rows with unusually long names.</li><li>Send test messages to your own inboxes and check them on desktop and mobile.</li><li>Launch a small batch and read the replies for signs of confusion.</li><li>Fix recurring issues before sending the remaining rows.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example fallback email when a custom observation is missing</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [first_name],

Our studio helps dental clinics with several locations improve their
local search pages. I'm writing because [company] has clinics in
[city] and other areas, according to your website.

Would a short set of suggestions for your location pages be useful?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Move incomplete rows into a separate campaign like this one rather than sending a broken personalized email.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Privacy and relevance checklist</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use professional, relevant information and keep records of where it came from. The <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s electronic mail marketing guidance</a> explains that UK data protection rules also apply when personal data is used for direct marketing. <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s sender guidelines</a> emphasize sending messages that recipients want and keeping spam rates low.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Every custom claim has a source.</li><li>No message refers to sensitive personal details.</li><li>Opted-out contacts are excluded across segments.</li><li>Follow-ups refer to the same topic as the original email.</li><li>Sending volume stays within the limits you&apos;ve set for each mailbox.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">For volume planning, read about <Link href="/blog/how-to-send-cold-emails-at-scale-without-getting-blacklisted" className="text-[#0058be] font-medium hover:underline">sending cold email at scale</Link> or use the <Link href="/tools/cold-email-sending-limit-calculator" className="text-[#0058be] font-medium hover:underline">cold email sending limit calculator</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper imports prospects from CSV or Excel and supports personalization, buyer-timezone scheduling and optional verification through your own Reoon key. It doesn&apos;t include a lead database, so you bring the prospect list. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Start a 14-day free trial</a>, no card required.</p>
    </BlogLayout>
  );
}
