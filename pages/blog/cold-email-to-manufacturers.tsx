import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-manufacturers")!;

export default function PostColdEmailToManufacturers() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A cold email to manufacturers should go to the person responsible for the specific problem you solve: the sales or export manager if you help them win orders, the plant or operations manager if you improve production. Use plain language and name the product or process you noticed. The general sales inbox is built for buyers requesting quotes, not for agencies.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Manufacturers can be harder to research than online brands. Some have old websites, some don&apos;t list staff, and many receive very few marketing emails compared with ecommerce companies. That gives a careful email a chance, as long as it doesn&apos;t read like jargon.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Figure out what the factory actually makes</h2>
      <p className="text-[#475569] leading-relaxed mb-4">&quot;Manufacturing&quot; covers a CNC job shop, a food packaging plant and a company making medical components. Don&apos;t write one campaign for all of them.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Start with the capabilities page. Look for processes, materials, tolerances, certifications and industries served. If the company lists ISO certification, only refer to it as it&apos;s shown on the site. Don&apos;t guess.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then see who they sell to. A firm that makes custom parts for engineers needs different marketing from a firm selling packaged goods through distributors.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Consider a hypothetical Coimbatore website agency targeting metal fabrication companies in Ohio. It finds a fabricator whose capabilities page lists laser cutting, bending and welding in a single paragraph. There&apos;s no page explaining materials or file formats for requesting a quote. That&apos;s a useful observation.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to manufacturers: choosing the recipient</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Your offer</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Start with</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">If the company is small</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Export marketing or lead generation</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Sales director or export manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Website and technical SEO</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Marketing manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner or sales director</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Production software or automation</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Plant manager or operations manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Recruitment marketing</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">HR manager or plant manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Video of facilities and processes</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Marketing or sales manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Multi-plant manufacturers may have a corporate team and separate plant teams. A plant manager might like your idea and still be unable to buy it. Ask early who handles that decision, without making the first email a routing request.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use the quote request as your research path</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If you sell websites or marketing, follow the path a buyer would take to request a quote.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Open the capabilities or products section and choose one product.</li><li>Look for specifications a purchasing engineer would need.</li><li>Find the request-for-quote page and see what information it asks for.</li><li>Check whether there&apos;s a downloadable catalogue and whether the link works.</li><li>Note the date or any trade show the company mentions on its news page.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t submit a fake RFQ. Estimators spend real time preparing quotes, and a false enquiry is a rude way to introduce yourself.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Trade shows can give you a timely angle. If the company says it&apos;ll exhibit at a particular show, you could offer help with a page for visitors to that show. Verify the event date on the organiser&apos;s website before mentioning it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Templates for manufacturing outreach</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For a sales director</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Quote requests for {{capability}}

Hi {{first_name}},

I looked at {{company}}'s page on {{capability}}. It lists the process, but your quote form doesn't say which drawing formats buyers can upload.

We build capability pages and quote forms for industrial suppliers. I'd add a short list of accepted formats and the details your estimators need, so fewer enquiries come in incomplete.

Could I send you a sample layout for that page?

{{sender_name}}
{{agency}}
{{postal_address}}
Reply "no thanks" and I won't contact you again.`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For an export manager</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {{company}} catalogue for {{market}}

Hi {{first_name}},

I saw that {{company}} supplies {{product_category}} and exhibits at {{trade_show}}. Is {{market}} one of the regions you're hoping to reach through distributors?

Our team adapts technical catalogues and product pages for overseas buyers, including units, terminology and local search terms. I could rework one catalogue page as a sample.

Would that be useful before the show?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The export template assumes the company hasn&apos;t already localised that content. Check for language versions of the site first.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For an operations contact</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {{process}} at {{location}} plant

Hi {{first_name}},

{{company}}'s careers page mentions that the {{location}} plant runs {{shift_detail}}. We build production reporting dashboards that collect shift data without replacing the existing ERP.

If reporting still takes manual spreadsheet work there, I'd be glad to show you a simple example using sample data. If this sits with someone else, I'd appreciate a name.

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only use that last line&apos;s assumption carefully. It&apos;s phrased as a possibility, which is better than declaring their process outdated.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Expect awkward email data</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Some manufacturers use a shared mailbox, and some domains accept mail for addresses that don&apos;t really exist. Read up on <Link href="/blog/catch-all-accept-all-email-cold-email-2026" className="text-[#0058be] font-medium hover:underline">catch-all email addresses</Link> before treating every verified-looking address as safe.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you can only find a sales address, a short request for the right contact is acceptable. Keep it separate from your main campaign and don&apos;t send the same person repeated messages through different inboxes. Clean obviously old contacts too; the <Link href="/blog/email-list-cleaning-why-verification-prevents-bounce-disasters" className="text-[#0058be] font-medium hover:underline">email list cleaning guide</Link> covers that process.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Security and export controls may affect your work</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Manufacturers supplying defence or other sensitive sectors may restrict who can access drawings and technical files. In the US, NIST publishes <a href="https://csrc.nist.gov/pubs/sp/800/171/r3/final" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">SP 800-171</a>, which sets requirements for protecting controlled unclassified information in nonfederal systems.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You don&apos;t need to discuss this in every email. But if your agency will receive technical drawings, be ready to explain where they&apos;ll be stored and who can access them. For a public website project, ask for marketing-approved material only.</p>
      <p className="text-[#475569] leading-relaxed mb-4">UK manufacturers follow the same general email marketing rules as other UK businesses. The <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s business-to-business guidance</a> distinguishes corporate subscribers from sole traders and some partnerships.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write follow-ups with something concrete</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Manufacturing sales cycles can be slow, and a plant shutdown or annual inventory can delay replies. I&apos;d space follow-ups further apart than you would for a startup.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A good follow-up adds one useful detail:</p>
      <p className="text-[#475569] leading-relaxed mb-4">Hi &#123;&#123;first_name&#125;&#125;, one more thought on the quote page. You could ask buyers for material, quantity and required delivery date in the same form. That&apos;s often enough for an estimator to decide whether the job is a fit. Happy to send the layout if you want it.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t attach a large catalogue or video to the first email. Offer to send it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pre-send checklist</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Campaigns are separated by manufacturing type or by the service offered.</li><li>Each email names a real product, process or facility.</li><li>Technical terms match the wording on the company&apos;s own site.</li><li>You haven&apos;t submitted false quote requests during research.</li><li>Shared sales inboxes are flagged separately.</li><li>Trade show dates and job postings are still current.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If your list is ready and you want to send from your existing mailboxes, LeadSnipper supports per-mailbox daily caps, pacing and automatic pauses when bounces cross your thresholds. You can <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">see how the cold email software works</Link>.</p>
    </BlogLayout>
  );
}
