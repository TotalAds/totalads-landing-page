import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-uk-clients-from-india")!;

export default function PostColdEmailUkClientsFromIndia() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">By the time a London buyer opens your email after breakfast, you&apos;re already well into your afternoon in India. That&apos;s an advantage: Indian agencies can get UK clients by targeting a narrow group of companies, sending short emails about a specific problem, and being available to talk during the same working day. There&apos;s a catch, though. UK email rules differ between companies and sole traders, so I&apos;d be careful about who goes on the list.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Below, I&apos;ll show you how to build that list, check it, and turn it into a campaign. The email examples are illustrative.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pick a UK buyer you can research</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start with one sector and one type of company. A general message to every business in London gives you no common problem to write about. A campaign aimed at multi-location veterinary groups, regional accountancy firms or independent e-commerce brands does.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For a first UK campaign, I&apos;d rather write 30 emails to similar firms than spread the same effort across several industries. You&apos;ll learn much faster which message gets a response.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write your target as a filter:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">[Industry] companies in [UK region], organised as limited companies or LLPs, where [observable condition] suggests they need [service].</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">For example: accountancy firms with several offices in Manchester and Leeds whose service pages are hard to use on a phone. Or Shopify stores selling homeware that have launched a new product range but still send visitors to a generic collection page.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Look for a reason the company might spend now. Useful signals include a new office, a job advert for a developer or marketer, a recent rebrand, or a website feature that visibly fails. A signal is only a reason to investigate; check the company yourself before mentioning it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check UK rules before you add anyone</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Information Commissioner&apos;s Office guidance on business-to-business marketing</a> divides recipients into corporate and individual subscribers.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Recipient</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">PECR electronic mail rules</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Limited companies, LLPs, Scottish partnerships and some government bodies</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Corporate subscribers; the PECR restrictions on marketing email do not apply</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Sole traders</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Individual subscribers; you generally need consent or a valid soft opt-in</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Most ordinary partnerships</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Individual subscribers; treat like sole traders</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">This distinction matters if you sell websites to small local businesses, because some of them may be sole traders. Use the <a href="https://find-and-update.company-information.service.gov.uk/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Companies House search</a> to confirm the legal form, and don&apos;t assume a business is a company just because it has a polished website.</p>
      <p className="text-[#475569] leading-relaxed mb-4">UK GDPR still applies to personal data, including a named employee&apos;s work email. Identify your lawful basis, tell people how you obtained their details and link to your privacy notice. Identify yourself honestly and stop contacting anyone who objects. The ICO notes that its guidance is under review following the Data (Use and Access) Act, so reread it before launching. This is general information, not legal advice.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Build and record a UK prospect list</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Find companies through their own websites, trade association directories and the company register. Then decide who owns the problem. At a small firm, that may be the managing director. At a larger one, it could be the marketing manager or head of operations.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Add these columns to your spreadsheet:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Company name, website and Companies House number</li><li>Subscriber type and contact source</li><li>Contact name, role and business email</li><li>The specific page or issue you reviewed</li><li>One observation written in your own words</li><li>Privacy or opt-out status</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Clean the list before sending. Our guide to <Link href="/blog/email-list-cleaning-why-verification-prevents-bounce-disasters" className="text-[#0058be] font-medium hover:underline">email list cleaning</Link> explains how to remove bad addresses.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Schedule the campaign from IST</h2>
      <p className="text-[#475569] leading-relaxed mb-4">India doesn&apos;t change its clocks, while the UK moves between Greenwich Mean Time and British Summer Time.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">London time</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">IST during GMT (winter)</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">IST during BST (summer)</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">09:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">14:30</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">13:30</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">10:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">15:30</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">14:30</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">14:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">19:30</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">18:30</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">16:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">21:30</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">20:30</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">A morning send in the UK lands in your afternoon, so someone on your team can answer replies the same day. Check England, Scotland, Wales and Northern Ireland bank holidays separately because the dates aren&apos;t always identical. Offer meeting times with the time zone written out, for example &quot;Thursday, 14:00 UK time&quot;.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write in plain British English</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use British spelling in a UK campaign: organise, optimise, enquiries. Write dates as 14 March rather than March 14, and use £ when you mention prices. These small choices show that you wrote the message for this reader.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid leading with low hourly rates. A UK buyer who has never met you is more likely to wonder whether the work will be good, whether communication will be clear and what happens if something breaks.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s an opening email for a web development agency:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Your Manchester office enquiry form

Hi [First name],

I tried the enquiry form on your Manchester office page from my phone. After I selected [service], the submit button sat below the visible area, and I had to scroll past the keyboard prompt to find it.

I'm [Name] from [Agency] in [City], India. We fix booking and enquiry flows for multi-office accountancy firms. I can send you a short screen recording with suggested changes.

Would that be useful?

[Name]
[Agency], [postal address]
If this isn't relevant, reply "no" and I won't email again.
Your details: I found your work email on [source]. Privacy notice: [link]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only describe problems you actually observed. If the form worked, choose another observation or skip the company.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A follow-up that adds something</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Your Manchester office enquiry form

Hi [First name],

One more detail from the same page: the phone number isn't a tap-to-call link on mobile. Both issues could be fixed without rebuilding the site.

Happy to send the recording if you'd like to see it.

[Name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">For spacing and stopping rules, see our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Turn a positive reply into a small first project</h2>
      <p className="text-[#475569] leading-relaxed mb-4">When someone replies, send exactly what you offered. Then propose a contained next step, such as fixing one enquiry flow or refreshing a group of service pages. Include the deliverables, timeline, price in pounds, revision rounds and the hours your team is available for UK calls.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the prospect asks for proof, share work you&apos;re allowed to show and offer a call with the person who will do the project. Never imply that your agency has a UK office if it doesn&apos;t.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Before launching, read the <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">guide to getting US clients from India</Link> if you also plan to run a separate US campaign. Keep the two lists apart so each gets the right spelling, currency and schedule.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Handle &quot;send me some information&quot; replies</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A UK prospect who asks for details hasn&apos;t necessarily agreed to a call. Send a concise response that continues the conversation you started.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

Here's the recording of the Manchester enquiry form: [link]. It shows the mobile issue at [timestamp] and two ways to fix it.

If you'd like us to make the changes, we'd treat this as a fixed-scope project and test it on a staging copy before publishing. Is this something your team is currently responsible for?

[Name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Use a link only if the recording is ready and doesn&apos;t expose anyone&apos;s personal information. Keep track of which conversations came from which sector. After finishing your first sequence, compare the substance of the replies: did accountancy firms care about enquiry forms, or did they respond more to questions about maintaining their sites? Use that feedback to refine the next UK list.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t assume every reply needs another sales call. Some buyers will forward your findings to an internal developer. Thank them, and ask whether it&apos;s acceptable to check back later if there&apos;s a natural reason to do so.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Run your UK campaign</h2>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper sends from your own Google Workspace, Microsoft 365, Zoho or custom SMTP inbox and supports buyer-timezone scheduling and automated follow-ups. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> with no card required, or compare <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">plans and pricing</Link>.</p>
    </BlogLayout>
  );
}
