import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-real-estate-agencies")!;

export default function PostColdEmailToRealEstateAgencies() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A good cold email to real estate agencies goes to whoever controls the marketing budget, points out one problem on the brokerage&apos;s own website or listings, and offers to fix just that. For an independent office, that&apos;s usually the principal broker or owner. Writing to every individual agent in the building mostly gets you twenty versions of the same polite silence.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Real estate is tricky because agents themselves send a lot of prospecting email. They know what a mail merge looks like. If your opener is &quot;I help real estate professionals generate more leads,&quot; you&apos;ve told them nothing they haven&apos;t read this morning.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pick the brokerage before you pick the agent</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d split real estate into groups that buy completely different things. An owner-led brokerage with a dozen agents needs someone to make the shared website work. A solo agent is looking for listings in one neighbourhood. A Dubai off-plan broker may be selling new developments that don&apos;t have a finished building to photograph yet.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Brokerage type</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Who to email</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Offer that fits</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Independent residential brokerage</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Principal broker or owner</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Brokerage website, local neighbourhood pages</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Multi-branch agency</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Marketing manager or operations director</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Consistent branch pages and branding</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Off-plan or luxury broker</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Sales director or founder</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Property brochures and project landing pages</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Lettings and property management</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Managing director</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Landlord enquiry pages and valuation requests</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">If you only sell one service, don&apos;t force it across all four rows. A Bengaluru design studio that makes property brochures should probably skip the lettings companies entirely.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Research you can do in five minutes</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Open the brokerage website on a narrow browser window, or use your phone. Try to act like a homeowner who wants to sell. Can you find a valuation form? Does the form send you to a specific office or a dead end?</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then look at the last few listings. Are sold properties still showing as available? Do agent profile pages exist at all, or does every enquiry land in one inbox?</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write down one observation and the page URL where you found it. That&apos;s enough. Your prospect spreadsheet needs very little beyond that: name, email, brokerage, city, observation, URL. There&apos;s a fuller guide to setting up a <Link href="/blog/prospect-list-csv-cold-email" className="text-[#0058be] font-medium hover:underline">cold email prospect CSV</Link> if your list is a mess right now.</p>
      <p className="text-[#475569] leading-relaxed mb-4">One warning. Don&apos;t call something a problem if it might be intentional. Some brokerages keep sold listings up as a portfolio. Ask about it instead of accusing them.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to real estate agencies: templates for brokers</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a hypothetical example: a small SEO agency in Indore is writing to the owner of an estate agency in Leeds. The seller-side pages are the angle.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Email 1: the seller enquiry</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Sellers in Headingley

Hi {{first_name}},

I was looking at {{company}}'s site to see what a homeowner in Headingley would find. Your listings pages are easy to use, but every area link I tried leads back to the same general valuation page.

I build local seller pages for independent estate agencies. I could sketch one for Headingley, using schools, transport and recent sales, and send you the outline.

Would that be useful?

{{sender_name}}
{{agency}}
{{postal_address}}
Reply "no" and I won't email again.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only send this if you actually checked the area links. And if the sketch is free, say so plainly.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Email 2: the listing presentation</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Your off-plan brochures

Hi {{first_name}},

Saw that {{company}} is marketing {{project_name}}. The project page has the floor plans, but I couldn't find a brochure a buyer could download and share.

We design short property brochures and project pages. Could I mock up the first two pages for this project, at no cost?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The second template assumes you&apos;ve verified that the brochure really is missing. Some sites send brochures only after a form submission. Check that first, or your email makes you look careless.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to say in the follow-up</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t resend the same pitch with &quot;just bumping this.&quot; Give them the thing you promised, or a smaller version of it.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Sellers in Headingley

Hi {{first_name}}, I put together a quick outline for that Headingley page. Section one would answer "what's my house worth", section two would show your recent local sales, and the valuation form would come right after those. If you'd rather not look at it now, no problem.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">That&apos;s plenty. I&apos;d use two or three follow-ups at most and stop as soon as anyone replies. More options are in this guide to a <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Timing around property deals</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Brokers are often at viewings or open houses, and those vary by market. If you&apos;re working from India, check <Link href="/blog/best-time-to-send-cold-emails-from-india-us-uk" className="text-[#0058be] font-medium hover:underline">when to send cold emails to the US and UK</Link>. Schedule for the recipient&apos;s working day, not yours. If a contact tells you they&apos;re busy until a launch or a deal closes, believe them and ask for a date.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d also avoid guessing at a brokerage&apos;s revenue from the number of listings. A big list of properties doesn&apos;t tell you whether they have money for an outside agency.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Should you contact several agents at one brokerage?</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Start with one person. If the owner hasn&apos;t replied after the full sequence, you can try the marketing manager with a slightly different note. Emailing the whole office on the same day gets your agency talked about, and not in a good way.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Deduplicate by company domain before sending. Independent agents who use personal Gmail addresses may need a separate check by brokerage name.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Fair housing and the claims you make</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Keep both your email and any sample work away from audience targeting based on protected characteristics. In the US, HUD explains who is covered and what discrimination the <a href="https://www.hud.gov/helping-americans/fair-housing-act-overview" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Fair Housing Act</a> prohibits. If you pitch ad campaigns, it&apos;s a good sign to mention that you&apos;ll work within those rules, but don&apos;t turn your first email into a legal lecture.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For UK prospects, check the <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s B2B marketing guidance</a>. A limited company brokerage and a self-employed sole trader aren&apos;t treated the same under PECR.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A checklist before you send</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>You&apos;ve confirmed the recipient can approve or recommend a marketing purchase.</li><li>Every personal detail in the email has a source URL in your sheet.</li><li>The offer is small enough to deliver in a day or two if they say yes.</li><li>Sold, rented and inactive listings haven&apos;t been described as current ones.</li><li>Your footer has your identity, address and an easy way to opt out.</li><li>Anyone who declined before is removed from the list.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you only have twenty brokers you&apos;re going after, send each email by hand. Automation earns its keep when you&apos;re running separate campaigns for US brokerages, UK estate agents and UAE brokers, and each group needs its own timing and templates. LeadSnipper sends those campaigns from your own inboxes and schedules them in the buyer&apos;s timezone. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try it for 14 days</a> without a card.</p>
    </BlogLayout>
  );
}
