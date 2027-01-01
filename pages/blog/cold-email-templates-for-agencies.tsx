import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-templates-for-agencies")!;

export default function PostColdEmailTemplatesForAgencies() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Why do so many agency pitches read like a restaurant menu? Websites, SEO, ads, branding: pick one, please. A strong agency cold email mentions one relevant detail about the prospect, explains a single service you could provide and asks one easy question. Use the templates below as starting points, then replace every placeholder with information you&apos;ve checked.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Every situation in these templates is made up for illustration. If a sentence doesn&apos;t match what you actually observed about your prospect, cut it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose the right template</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t send the same template to a web design prospect and an SEO prospect just by swapping the service name. I&apos;d adjust the observation and the question together so they actually connect.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Situation</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Template to use</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Best next step to request</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You found a specific issue you can fix</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">SEO, web design or content example</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Permission to send your notes</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The prospect is growing or hiring</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Paid ads or overflow support example</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A short reply about current plans</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Another agency could refer work</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Partnership example</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Interest in a collaboration</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">No reply to your first email</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Follow-up example</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A simple yes or no</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">SEO agency cold email example</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [Company]'s [city] service pages

Hi [First name],

I was looking at [Company]'s pages for [service] in [city]. The page
titles are very similar, and it's hard to tell which areas each page
covers.

I run [Agency], an SEO studio. We help local businesses make their
service pages clearer for both search engines and customers.

I noted a few title changes for those pages. Would you like me to
email them to you?

[Your name]
[Agency]
[Postal address]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Web design agency cold email example</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Requesting a quote from [Company]

Hi [First name],

I looked at the quote request form on [Company]'s website using my
phone. It asks for several details before explaining what happens
after submission.

I'm a web designer at [Agency]. I could sketch a shorter version of
the form that keeps the fields your team needs to prepare a quote.

Would a rough sketch be useful to you?

[Your name]
[Agency]
[Postal address]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">You don&apos;t need to submit a fake enquiry to write this email. Reviewing the public page is enough.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Paid advertising agency cold email example</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Ads for the [product] launch

Hi [First name],

I saw that [Company] recently launched [product]. The landing page
introduces the whole range, while the announcement focuses mainly on
[specific feature].

Our team at [Agency] builds landing pages and manages paid campaigns
for [type of business]. One option would be a dedicated page for
[product] that continues the message of the launch.

Are you handling the launch campaigns in-house at the moment?

[Your name]
[Agency]
[Postal address]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Content marketing agency cold email example</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Content ideas for [Company]

Hi [First name],

Your guide to [topic] is a helpful introduction. I also noticed some
recurring questions about [related topic] in the public comments on
your site.

I'm [Your name], a content writer with [Agency]. One article idea
would be "[suggested article title]", written for customers who are
comparing their options.

Could I send you a short outline for that article?

[Your name]
[Agency]
[Postal address]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Overflow support example for a growing team</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Extra design capacity for [Company]

Hi [First name],

I saw [Company] is hiring a graphic designer for [team or project].
Congratulations on the growth.

[Agency] works with in-house marketing teams on presentation decks,
campaign graphics and social assets. We can take on a defined batch of
work while your team recruits.

If that could help, I can send a few relevant samples. Would you like
to see them?

[Your name]
[Agency]
[Postal address]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only offer deliverables you can produce yourself. If the prospect replies, send samples promptly.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Partnership email example for another agency</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Development support for [Agency] projects

Hi [First name],

I came across [Company]'s branding work for [project or industry]. I
noticed your services page focuses on strategy and design.

My development team at [Agency] turns approved designs into websites.
We could work behind the scenes on projects where your clients need
development, while you remain their main contact.

Is that something you'd consider for future projects?

[Your name]
[Agency]
[Postal address]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Follow-up example</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

I wanted to add a thought to my earlier note about [topic].
[One specific suggestion or useful detail.]

Would you like me to send [the notes / the sketch / the outline]?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the prospect still doesn&apos;t reply, don&apos;t keep resending the same pitch. Our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link> shows how to plan the timing and when to stop.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">New agency cold email example without case studies</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: A content idea for [Company]

Hi [First name],

I'm [Your name], and I recently started [Agency], a small studio
focused on [specific service] for [type of business].

While reading [Company]'s [page], I noticed [specific detail]. I made
a short sample showing [specific suggestion] so you can judge the work
for yourself.

Would you like me to send the sample?

[Your name]
[Agency]
[Postal address]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Being new is fine if you&apos;re transparent. A relevant sample gives the prospect something concrete to evaluate.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to adapt a template before sending</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Pick one service.</strong> Remove references to every other service your agency sells.</li><li><strong className="text-[#1e293b]">Verify the observation.</strong> Open the page again and confirm the detail is still there.</li><li><strong className="text-[#1e293b]">Add proof only if you have permission.</strong> A real, approved result can help, but never make up numbers.</li><li><strong className="text-[#1e293b]">Adjust the language for the market.</strong> Use consistent US or UK spelling, and name time zones when suggesting a call. See our guide to <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">getting US clients from India through cold email</Link>.</li><li><strong className="text-[#1e293b]">Add your compliance footer.</strong> Include your postal address and a clear opt-out line.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Example footer:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">[Agency name], [full postal address]. If you&apos;d rather not hear from us, reply &quot;unsubscribe&quot; and we&apos;ll remove you.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">For commercial email to US recipients, the <a href="https://ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guide</a> explains the requirements for accurate headers, a postal address and an opt-out method. For UK recipients, check the <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s electronic mail marketing guidance</a>. Its rules distinguish between corporate bodies and individuals, and sole traders are treated as individuals.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Checklist for your final draft</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The email is written to the person most likely to own the problem.</li><li>Every bracket has been replaced.</li><li>The offer is something you can deliver if the prospect says yes.</li><li>There&apos;s only one main request.</li><li>Your name, agency and contact details are easy to see.</li><li>You sent a test to yourself and checked it on mobile.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Once the copy is ready, run through our <Link href="/blog/cold-email-deliverability-checklist" className="text-[#0058be] font-medium hover:underline">cold email deliverability checklist</Link> before launching.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper helps Indian agencies send personalized campaigns and automated follow-ups from their own Google Workspace, Microsoft 365, Zoho or SMTP inboxes. Compare <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">plans and pricing</Link>, or <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> without a credit card.</p>
    </BlogLayout>
  );
}
