import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("ideal-customer-profile-for-agency")!;

export default function PostIdealCustomerProfileForAgency() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To define an ideal customer profile for agencies, look at the clients who paid fairly and were good to work with, write down what those businesses had in common, and turn that into filters you can apply to a prospect list. If you&apos;re new, write your best guess and test it. Keep the whole thing to one page.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Plenty of agencies start much broader than this. &quot;US companies with 10 to 500 employees&quot; is a country plus a headcount. It doesn&apos;t tell you what to say in the email.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Why a vague ICP makes every cold email weaker</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Say a Jaipur SEO agency wants foreign clients. It sends the same audit offer to a UK law firm, a Dubai clothing store and a Texas roofing company. The law firm cares about consultations for a particular practice area. The clothing store wants product pages to rank. The roofer needs local calls after a storm. One email can&apos;t speak sensibly to all three.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Narrow the group and the writing gets easier. So does delivery, because your team starts repeating a type of project it already knows. Picking a niche is a bigger decision, covered in our guide on <Link href="/blog/how-to-find-a-niche-for-digital-agency" className="text-[#0058be] font-medium hover:underline">how to find a niche for a digital agency</Link>. Your ICP goes further and says which companies inside that niche deserve your time.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to define an ideal customer profile for agencies</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">1. Sort your past and current clients</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Open your invoices and list every client from the last year or two. For each one, note the industry, country, rough team size, service bought, fee, and how the project ended. Then mark it as &quot;want more like this&quot;, &quot;okay&quot;, or &quot;wouldn&apos;t repeat&quot;.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t rank purely by revenue. A big project that needed four rounds of unpaid revisions and paid late may teach you who to avoid. If you only have a handful of clients, include freelance jobs and shorter contracts.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">2. Find the conditions that made the good ones good</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Compare the clients you&apos;d like to repeat. Maybe they all had someone in-house who approved work quickly. Maybe they already spent money on ads, so SEO was an extra channel rather than their first marketing experiment. Look for conditions you can check before contacting someone.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You can ask a current client a few questions too:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>What was happening in your business when you started looking for help?</li><li>What had you tried before you contacted us?</li><li>Who else had to approve the spend?</li></ul>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">3. Check the money side</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Work backwards from your minimum project fee. If your smallest website build is $4,000, a solo therapist who needs a $500 template won&apos;t fit, however nice they are. You rarely know a prospect&apos;s budget in advance, so use proxies: number of locations, paid advertising, staff, or the prices they charge their own customers.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">4. Write your rejection rules</h3>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d write the rejection rules on the same afternoon as the positive ones. Otherwise every big-sounding company sneaks onto the list. These rules are sometimes called a negative ICP.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">An agency ICP template you can fill in</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a hypothetical example for a Pune web development agency selling booking websites to dental practices.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Field</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Example</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Industry</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Independent dental practices</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Location</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Texas, United States</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Size</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Two to five locations</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Visible problem</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Website takes patients to a phone number or a long contact form, with no online booking</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ability to pay</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Established practice with several dentists and advertised implant or cosmetic services</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Buyer</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner dentist or practice manager</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Offer</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Booking website rebuild starting at $4,000</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Exclusions</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Large dental chains with central marketing teams, recently redesigned sites, existing clients</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">And a blank version for your own agency:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Our main service:
Industries we serve best:
Countries and time zones:
Company size range:
Problems we can spot from outside:
Signs they can afford our minimum fee:
Who usually signs the contract:
Who influences the decision:
Companies we won't contact:
What would make this a bad fit after a call:`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Ideal customer profile vs buyer persona</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The ICP chooses the company. The buyer persona chooses who you talk to there.</p>
      <p className="text-[#475569] leading-relaxed mb-4">In the dental example, the practice is the ICP. The owner dentist might care about patients booking implants, while the practice manager is tired of phone calls interrupting the front desk. Both could approve the same website for different reasons. That&apos;s why it helps to write the company profile first and add one or two buyer notes underneath.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Test the profile on a small list</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Take 20 businesses that match your written filters and inspect each one yourself. If half of them feel wrong, your filters are missing something. Fix the definition before you spend money exporting a bigger list from a data provider.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then run a small campaign and record qualified replies separately from polite no&apos;s. A reply saying &quot;we just rebuilt our site&quot; is useful feedback too. It might mean you need to check for redesigns beforehand. Our <Link href="/blog/cold-email-kpis" className="text-[#0058be] font-medium hover:underline">cold email KPIs guide</Link> explains which numbers to track.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the first test small enough that changing the offer doesn&apos;t waste a whole month of sending. I&apos;d avoid rewriting the ICP after ten emails, though. If nobody responds, the subject line or the deliverability could be the problem, so change one thing at a time.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you sell into the UK, also record what kind of business each prospect is. The <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s guidance on business-to-business marketing</a> explains that sole traders and some partnerships are treated like individual subscribers under PECR, unlike companies. A profile full of UK freelancers therefore needs a different compliance check from one full of limited companies.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When to change your ICP</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Review it when you&apos;ve finished a few projects or when your pricing changes. An agency that moves from small fixes to monthly retainers will usually need larger or more established clients. If your fees are still unsettled, work through <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">pricing agency services in USD</Link> alongside the profile.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You don&apos;t need fancy scoring software for this. A spreadsheet column with &quot;fits&quot;, &quot;maybe&quot; and &quot;no&quot; is enough until several people are building lists and disagree about what counts.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Once your list matches the profile, you still need somewhere to run the outreach. LeadSnipper doesn&apos;t find leads for you. It takes the CSV or Excel list you&apos;ve already built and sends from your own inboxes. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> without a card to test your first segment.</p>
    </BlogLayout>
  );
}
