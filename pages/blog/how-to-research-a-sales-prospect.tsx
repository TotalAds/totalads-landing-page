import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-research-a-sales-prospect")!;

export default function PostHowToResearchASalesProspect() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">If you&apos;re wondering how to research a sales prospect quickly, spend one minute checking company fit, two minutes looking for a problem your service solves, one minute confirming the contact, and one minute writing a note. Stop when the timer ends. The goal is one accurate reason to email the person, not a biography.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This five-minute routine works best when your target customer is already clear. If you&apos;re still deciding who to sell to, you&apos;ll spend most of those five minutes just trying to understand the business.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Before you start the timer</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Open the company website, your prospect spreadsheet and a search engine tab. Close anything else that&apos;s likely to distract you. Keep a short research format ready so you aren&apos;t designing new columns for every prospect.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d also group similar prospects together. Researching twenty dental clinics in a row is faster than switching between a clinic, a SaaS company and a law firm, because you already know which pages to check.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to research a sales prospect: the five-minute checklist</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Time</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to check</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to record</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">0:00 to 1:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">What the company sells, where it operates, approximate size</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fit or skip</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">1:00 to 3:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The page most related to your service</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One observation</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">3:00 to 4:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The contact&apos;s current role</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Confirmed or uncertain</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">4:00 to 5:00</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your notes</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A short note and source link</td></tr></tbody></table></div>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Minute 1: Does this company fit at all?</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Read the homepage and, if needed, the About page. Work out what the company sells and who buys it. Check the location and whether it looks like the size of business you serve.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If it&apos;s clearly a bad fit, mark it and move on. Don&apos;t spend the remaining four minutes looking for a reason to email. Early rejection is the biggest time saver in prospect research.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Say a hypothetical SEO agency in Jaipur is researching UK law firms. It opens a website that turns out to be a directory of lawyers rather than a law firm itself. That&apos;s a skip, even though the directory appeared in the same search results.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Minutes 2 and 3: Find one relevant observation</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Go straight to the page connected to your offer. You don&apos;t need to read the whole site.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Selling web design? Open the site on a narrow browser window or check the main service page and contact flow.</li><li>Selling SEO? Look at whether each main service has its own page and read the page titles.</li><li>Selling paid ads? Check the landing page and what action it asks visitors to take.</li><li>Selling development? Look at product pages, help docs or job openings for signs of a technical project.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">In the Jaipur example, the researcher might find that a law firm lists employment law, family law and conveyancing together on a single &quot;Services&quot; page. That&apos;s a concrete observation related to SEO.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Only write down what you can verify. &quot;Your website is losing you clients&quot; is a guess. &quot;Three practice areas share one services page&quot; is something the recipient can check.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Minute 4: Confirm you&apos;re writing to the right person</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Check the team page or the contact&apos;s professional profile. Confirm their name, employer and role. If the person has moved on, don&apos;t email them anyway and hope for the best.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For UK companies, <a href="https://find-and-update.company-information.service.gov.uk/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Companies House</a> can help confirm directors when the website doesn&apos;t list a team. Use it as a supporting source, since a director may not personally manage the service you&apos;re selling.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you can&apos;t confirm the contact within a minute, mark the row as uncertain and review it later in a batch.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Minute 5: Write a note you&apos;ll understand next week</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the note short and factual. Include a link to the page where you found it.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`company: Example Law LLP
contact: James Holt, managing partner
fit: yes
observation: Employment, family and conveyancing share one services page
source: https://examplelaw.example/services
checked: 2027-01-04
decision: contact`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The date matters if the list sits for a while. A note without a source is also harder to trust, especially when someone else on your team writes the email.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Turn the note into an email</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s how that fictional note could become a short email:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Employment law page

Hi James,

I noticed Example Law covers employment, family and conveyancing on a single
services page. Someone searching for an employment solicitor in Leeds may
prefer a page dedicated to that issue.

We create and optimize practice-area pages for UK law firms.
Would it help if I sent an outline for an employment law page?

Thanks,
Ananya`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The research doesn&apos;t all need to appear in the email. One detail is enough. For more examples, see <Link href="/blog/cold-email-first-line-personalization" className="text-[#0058be] font-medium hover:underline">cold email first-line personalization</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to skip when you&apos;re short on time</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Skip personal social media, hobbies, family details and old posts that have nothing to do with your offer. Mentioning them can make a cold email feel intrusive. It also takes time you could spend checking the business.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t read every review. If you sell reputation management, reviews are central and you may need a longer process. Otherwise, a quick look is enough only when reviews reveal something tied to your service.</p>
      <p className="text-[#475569] leading-relaxed mb-4">And don&apos;t wait for a perfect trigger. Many good prospects won&apos;t have announced news recently. A relevant observation about their website or service is sufficient.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When five minutes is too much or too little</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Five minutes per prospect adds up quickly. At that pace, 100 prospects take a little over eight hours. Yes, that&apos;s a full working day.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For a broad campaign, check fit in bulk and use shared segment research, then personalize only a smaller priority group. Our guide to <Link href="/blog/how-to-personalize-cold-email-at-scale" className="text-[#0058be] font-medium hover:underline">personalizing cold email at scale</Link> covers that approach. For a high-value account where one contract could keep your team busy for months, spend longer and prepare something more detailed.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re working in the UK or contacting people elsewhere with strict privacy rules, stick to information relevant to their professional role. The <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO</a> explains that UK GDPR still applies when you process personal data for business direct marketing.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep quality consistent across a team</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If an assistant or junior team member does the research, review the first ten notes together before they do a hundred. Look for vague notes like &quot;nice website&quot; or &quot;seems like a good fit&quot;. Ask them to replace those with something visible on a specific page.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use the same decision labels for everyone: contact, skip, and needs review. That makes it easy to filter the final list before import. You can then follow our <Link href="/blog/prospect-list-csv-cold-email" className="text-[#0058be] font-medium hover:underline">prospect list CSV guide</Link> to prepare the file.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper doesn&apos;t research prospects or find contact details. After you&apos;ve finished your notes, you can import the approved contacts and use your observation column for personalization in emails sent from your own mailboxes. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Start a 14-day free trial</a> to test it with a small researched list.</p>
    </BlogLayout>
  );
}
