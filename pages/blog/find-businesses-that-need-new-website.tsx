import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("find-businesses-that-need-new-website")!;

export default function PostFindBusinessesThatNeedNewWebsite() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Here&apos;s how to find businesses that need a new website: pick one type of business and one area, browse local listings, and manually check each site for problems that get in a customer&apos;s way. Then keep only the businesses that appear able to pay for a redesign. An ugly website by itself isn&apos;t a qualified lead.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This is written for web design agencies and freelancers doing their own prospecting. The examples are hypothetical.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to find businesses that need a new website: pick one category</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start narrow. If you search every business in Dallas, you&apos;ll see restaurants, plumbers, dentists and consultants, and each website needs a different kind of review.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Choose a category where customers use the website to take an action. Dental clinics want appointments. Home service companies want calls or quote requests. Restaurants want people to see menus, hours and locations. Once you know the action, it&apos;s easier to spot when a site fails.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A new agency could also look at <Link href="/blog/how-to-get-white-label-web-development-clients" className="text-[#0058be] font-medium hover:underline">white-label web development clients</Link>, where the prospect is another agency rather than the local business. That&apos;s a different search, because you&apos;re looking for firms that already sell websites and need extra delivery capacity.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Where to look for web design leads</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Google Maps and local search</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Search for a category and a city, such as &quot;dentist in Plano&quot; or &quot;roofing contractor in Leeds&quot;. Open the business listing and follow its website link. Some listings point to a Facebook page or have no website at all.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t assume every business without a website wants one. A busy tradesperson who gets all their work through referrals may be perfectly content. Note these separately and decide later.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Directories and association lists</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Local chambers of commerce, professional directories and industry associations often publish member lists. These are useful because the businesses are grouped by location or profession. Check the directory&apos;s terms before collecting data, and copy only what you need.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Recent openings and expansions</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A new clinic, a restaurant&apos;s second branch or a company changing its name may need new pages. Local news and the businesses&apos; own announcements are good places to spot these changes.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to check on each website</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Give each site two or three minutes. You&apos;re looking for evidence, not writing a full audit.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What you notice</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Why it may matter</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to record</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Text is tiny or menus break on mobile</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Customers struggle to use the site on phones</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The page and the specific problem</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">No online booking or quote form</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Customers must call during opening hours</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">How a customer currently takes action</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Browser shows a security warning</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Visitors may leave immediately</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The exact warning</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Old hours, closed locations or past events</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Customers get incorrect information</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The outdated detail</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Broken links on main service pages</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Visitors can&apos;t reach important information</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Which link is broken</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Several locations share one vague contact page</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Customers can&apos;t tell which branch to visit</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The affected locations</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Check the mobile version first by narrowing your browser or using your phone. A site can look fine on a desktop monitor and still be frustrating on a phone.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use PageSpeed Insights as supporting evidence</h2>
      <p className="text-[#475569] leading-relaxed mb-4"><a href="https://developers.google.com/speed/docs/insights/v5/about" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s PageSpeed Insights</a> reports lab data and, when available, real-user data about a page&apos;s performance. Run it on the homepage or a main service page if speed seems to be an issue.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t build your whole pitch around a score. Business owners care more about missed calls and bookings than about a performance metric. Also, a single slow test can result from a temporary issue, so recheck anything surprising before mentioning it. If the site only needs image compression, say so honestly. Offering a smaller fix can earn trust, even if the first project is less profitable.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Qualify the business before adding it</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A site can have plenty of problems and still belong to a business that won&apos;t buy. Before you add a prospect, ask:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Is the business active, with recent reviews, updated posts or current opening hours?</li><li>Does it sell services valuable enough to justify your project fee?</li><li>Is it independent, or part of a franchise whose website is controlled centrally?</li><li>Did it launch a new website recently? If so, leave it alone.</li><li>Can you find the owner or the person responsible for marketing?</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">You won&apos;t know the budget for certain. Use reasonable signs, like multiple locations, an established team or ongoing advertising, and don&apos;t pretend those signs are proof.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d skip websites that are merely unfashionable if they work well. Telling a profitable owner that their colors are outdated is a weak opening.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep a simple prospect sheet</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`business,city,website,issue,evidence_url,contact,priority
Northline Dental,Plano,https://northline.example,No online booking; mobile menu covers phone button,https://northline.example/contact,Practice owner,high
Example Roofing,Leeds,https://example-roofing.example,Quote page returns an error,https://example-roofing.example/quote,Owner,high
Example Cafe,Plano,No website listed,Only social profile,https://maps.example/cafe,Unknown,review`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Save a screenshot for yourself if the issue might be intermittent, and note the date you checked. Websites change, so recheck the issue shortly before sending.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write an email about one problem</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid opening with &quot;Your website is terrible.&quot; Even if it&apos;s true, the owner may have paid a friend or family member to build it. Describe what a customer experiences instead.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Booking on your Plano site

Hi Sarah,

I opened Northline Dental's website on my phone to check appointment hours.
The menu covered the call button, and I couldn't find a way to book online.

Our team in Pune builds websites for independent dental practices.
I can send you two suggestions for making booking easier on mobile.
Would that be useful?

Thanks,
Rahul`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Make sure the person actually checked the site. If you claim to have visited on mobile, do that visit. You can adapt more structures from our <Link href="/blog/cold-email-templates-for-agencies" className="text-[#0058be] font-medium hover:underline">cold email templates for agencies</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Follow the email rules for the recipient&apos;s country. For US recipients, commercial emails need to meet CAN-SPAM requirements; see our <Link href="/blog/is-cold-email-legal-us-can-spam" className="text-[#0058be] font-medium hover:underline">CAN-SPAM guide</Link>. For UK sole traders, check the <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s business-to-business marketing guidance</a>, because different consent rules can apply.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Know when to stop researching</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Build a batch, send it, and listen to the responses before collecting hundreds more businesses. If owners keep saying their website is managed by head office, adjust your search toward independent businesses. If they say the site works fine, look for a clearer customer problem or try a different category.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Once you have a qualified list, LeadSnipper can send your emails and follow-ups from your own Google Workspace, Microsoft 365 or other mailbox. It doesn&apos;t find businesses or audit websites, so the prospecting above remains yours to do. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> without a card when your first batch is ready.</p>
    </BlogLayout>
  );
}
