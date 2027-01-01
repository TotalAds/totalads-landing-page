import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("link-building-outreach-email-templates")!;

export default function PostLinkBuildingOutreachEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A link building outreach email asks a website owner or editor to consider linking to a page of yours, or your client&apos;s, because that page is useful to their readers. Name the exact page you&apos;re referring to, explain what your resource adds and let the editor decide whether to use it. Generic requests for backlinks are easy to delete.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Editors get a lot of these. If your first sentence could be sent to any website on the internet, they&apos;ll probably assume it was.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check the page before you write</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Say a Jaipur SEO agency is building links for a UK law firm. The agency has published a plain-language guide to employment tribunal deadlines and wants to find relevant sites that might reference it.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d open each prospective page and look at a few things. Does the page actually cover this topic? Has anyone updated it recently? Would the guide help a reader at a specific point on that page?</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you can&apos;t point to the paragraph where the link would fit, skip that site. A high authority score doesn&apos;t make an irrelevant page relevant.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also check the site for an editorial or contributor policy. Some publications only accept ideas through a form. Follow that process.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Link building outreach email templates</h2>
      <p className="text-[#475569] leading-relaxed mb-4">These examples are fictional. The resource you&apos;re pitching should exist before you send anything.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Resource page outreach email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Employment tribunal guide for your resources page

Hi Hannah,

I was reading your page of resources for small employers in Leeds. The section on handling staff disputes links to the official guidance and to your own checklist.

Our client, [Firm], has published a guide that sets out employment tribunal deadlines in plain language, with examples of how the dates are calculated: [URL]

It could fit under the staff disputes heading if you think your readers would use it. Either way, thanks for putting that resource list together.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t claim you loved the article and then fail to mention anything in it. One accurate detail is enough.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Broken link building email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Broken link on your hiring advice page

Hi George,

Your article on hiring a first employee links to a guide about written employment contracts. When I opened it today, the link returned a 404 error. It's the second link under "Before their first day".

[Firm] has a current guide on the same topic here: [URL]

You may prefer to replace it with an official source, and that's completely fine. I thought you'd want to know about the broken link anyway.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Open the broken link twice before sending. Sometimes a page fails temporarily, or it blocks automated checkers while working fine in a browser.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Unlinked mention</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Your mention of [Firm]

Hi Alice,

Thanks for mentioning [Firm] in your roundup of employment lawyers for startups in Bristol.

Would you consider adding a link to [Firm]'s website on that mention? Readers could then check which services the firm offers. The address is [URL].

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Keep this one very short. The writer already knows the company.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Original data or a useful tool</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Data on rental deposit disputes

Hi Ben,

In your article about renting in Manchester, you discuss how tenants and landlords disagree over deposits.

Our client analyzed [describe your actual dataset] and published the findings here: [URL]. One finding that relates to your section is [specific finding]. The page also explains the method.

You're welcome to use the data or the chart if you update the article. I can send the chart file if needed.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only use numbers you can stand behind. Editors will notice a thin survey made up to attract links, and so will readers.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Guest contribution pitch</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Article idea: what to include in a probation review

Hi Susan,

I read your contributor guidelines and your recent articles for new managers. I didn't see one on running a probation review.

I'd like to write an original piece for [Publication] with the following outline:
- What to record during the first weeks
- How to give feedback before the final review
- A checklist managers can use in the meeting

I haven't published this article elsewhere. Would this topic be of interest?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re pitching for a client, say who will write the article.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Which link building email fits which page?</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What you found</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Email to send</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A curated list of helpful resources</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Resource page outreach</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A dead link to a similar resource</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Broken link building</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your client&apos;s name without a link</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unlinked mention</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">An article that needs supporting evidence</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Original data or tool</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A publication that accepts contributors</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Guest contribution pitch</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Stay within Google&apos;s rules on links</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Some outreach asks for a straight exchange: link to me and I&apos;ll link to you. Others offer payment for a link that affects rankings. I&apos;d avoid both.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><a href="https://developers.google.com/search/docs/essentials/spam-policies#link-spam" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s spam policies</a> describe link spam as creating links primarily to manipulate search rankings. The examples include buying or selling links for rankings and excessive link exchanges. Paid placements are acceptable when the links are qualified, for example with rel=&quot;sponsored&quot; or rel=&quot;nofollow&quot;.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If an editor says your contribution would be a sponsored post, accept that link attribute. And don&apos;t dictate the anchor text. The editor knows how to write for their own readers.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Following up with editors</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Give editors about a week, then send one follow-up if you haven&apos;t heard back.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Broken link on your hiring advice page

Hi George,

Just checking that my note about the broken contract guide link reached you. The article is here: [URL]

Even if you don't use our guide, I hope the fix helps.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d stop there. You may want to pitch that publication again later. If the editor adds the link, send a quick thank-you without attaching a request for another one.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Track what happens after you send</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Record the page you contacted, the resource you offered, the date and the outcome. A spreadsheet is enough for a small campaign. When a link goes live, check that it points to the right URL and that the surrounding text describes the resource accurately.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Our guide to <Link href="/blog/cold-email-first-line-personalization" className="text-[#0058be] font-medium hover:underline">writing a personalized first line</Link> has more examples of specific openings. If you&apos;re an agency selling this work, see <Link href="/blog/how-to-sell-seo-services" className="text-[#0058be] font-medium hover:underline">how to sell SEO services</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For agencies running larger outreach campaigns from their own inboxes, <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> supports CSV imports and personalization, so each message can refer to the page you reviewed. If you&apos;re contacting ten editors, send those emails yourself from your normal inbox. You can compare <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper plans</Link> when the volume grows.</p>
    </BlogLayout>
  );
}
