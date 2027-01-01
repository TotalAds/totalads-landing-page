import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("build-trust-with-foreign-clients")!;

export default function PostBuildTrustWithForeignClients() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To build trust with foreign clients, show them who you are, agree on the work in a clear contract, run a useful first call and provide references you&apos;ve actually been given permission to share. A client in another country can&apos;t visit your office, so they judge you by how clearly and reliably you behave before the project starts.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Trust also goes both ways. You&apos;re deciding whether this client will pay on time and treat your work fairly.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Start with a consistent public identity</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use the same name, business name and location across your email signature, website, LinkedIn profile and invoices. If your invoice says one company name and your email comes from another, explain the connection.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Be open about being in India. Pretending to have a local office abroad is a bad trade. The client will find out, and then everything else you&apos;ve said becomes questionable.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A short signature is enough:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Ananya Rao
Freelance UX designer, Pune, India
ananya@example.com
Portfolio: [link]
Available calls: 6:00-8:30 PM IST, Monday to Thursday`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use the discovery call to show how you think</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t spend the whole call listing your skills. Ask about the client&apos;s problem and summarise what you heard.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here are questions for a hypothetical call between a Pune designer and a UK software company:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>What made you start looking for help now?</li><li>Who uses this product, and where are they getting stuck?</li><li>What have you already tried?</li><li>Who else will review the designs?</li><li>What would make this project a success for you?</li><li>Is there a budget range or deadline I should know about?</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Repeat back the problem before proposing anything: &quot;So your support team keeps getting the same question during setup, and you want the onboarding screens to fix that. Did I get that right?&quot;</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you don&apos;t know an answer, say you&apos;ll check. Guessing on a call might feel smooth, but it can create a promise you can&apos;t keep.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Send a recap the same day with decisions, open questions and the next step. That&apos;s one of the simplest ways to show you&apos;ll communicate well later.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Put the important terms in a contract</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A written contract protects the client and you. At minimum, cover:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The legal names of both parties</li><li>Deliverables and exclusions</li><li>Timeline and client responsibilities</li><li>Revision limits and how changes are priced</li><li>Fees, currency, invoices and payment dates</li><li>Confidentiality and handling of data</li><li>Intellectual property and when ownership transfers</li><li>How either party can end the project</li><li>Which country&apos;s law applies and how disputes are handled</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If the client sends their own contract, read all of it. Watch for unlimited revisions, delayed payment terms, broad liability or restrictions on working with other clients. It&apos;s reasonable to ask about a clause you don&apos;t understand. For a large contract, pay a lawyer to review it.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Copyright rules differ across countries. <a href="https://www.wipo.int/en/web/copyright" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">WIPO&apos;s copyright overview</a> explains the basics, but your contract should say what happens to the files and when.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Agree on access and confidential information</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Ask the client to invite you as a separate user wherever possible, rather than sharing passwords. Use two-factor authentication on accounts that hold client data.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;ll handle personal data of people in the UK, the client may need a data processing agreement. The <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">UK Information Commissioner&apos;s Office</a> explains rules for international transfers. Don&apos;t sign a data agreement without reading it, and ask a qualified adviser if you&apos;re unsure.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Ask for references and testimonials the right way</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Always ask permission before giving someone&apos;s contact details to a prospect. Some clients are happy to write a testimonial but don&apos;t want calls.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Hi Tom, glad the new dashboard is working well for your team. I&apos;m speaking with another company about a similar project. Would you be comfortable if I shared your name as a reference? They&apos;d probably ask about communication and delivery. No problem if you&apos;d prefer not to.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">When you introduce a reference, tell them what the prospect needs so the conversation is relevant.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Testimonials must be genuine. Don&apos;t write one yourself and don&apos;t offer something in exchange without considering disclosure rules. The FTC publishes guidance on <a href="https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">endorsements and testimonials</a>, which is useful if you target US clients.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">If you don&apos;t have references yet</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Show a sample project and explain your decisions. Offer to walk through your process on screen. Or propose a small paid milestone so the client can judge your work directly. See <Link href="/blog/get-clients-for-new-agency-without-case-studies" className="text-[#0058be] font-medium hover:underline">how to win clients without case studies</Link> for more options.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to build trust with foreign clients after signing</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Most of the relationship happens after the contract. A few habits matter more than fancy promises:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Reply when you said you would, even if the answer is still pending.</li><li>Warn the client early if a deadline is at risk.</li><li>Show progress before the final delivery.</li><li>Record decisions in writing after calls.</li><li>Invoice exactly what was agreed.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If something goes wrong, tell the client yourself. For example: &quot;The payment integration took longer than I estimated, and I won&apos;t finish it today. I&apos;ll deliver it tomorrow by 4 PM UK time. The rest of the site is ready for you to review now.&quot; That&apos;s uncomfortable to send. It&apos;s still better than disappearing.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A small trust check before sending a proposal</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Read your proposal as if you were the client. Can they tell who will do the work? Is it clear what happens if the timeline changes? Do they know exactly how much to pay and when?</p>
      <p className="text-[#475569] leading-relaxed mb-4">If any answer is vague, fix it before sending. You can also include a sample weekly update with any confidential details removed. It shows the client what working with you will feel like, which is more convincing than saying you&apos;re a reliable partner.</p>
      <p className="text-[#475569] leading-relaxed mb-4">At the end of a project, ask the client if there&apos;s anything you could have explained better. Their answer may point to a gap you can fix for the next client.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Watch for warning signs from the client too</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Be cautious if a prospect avoids agreeing on scope, pushes you to start before payment terms are settled, or sends an overpayment and asks you to refund the difference. Trust should grow on both sides through clear agreements.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For specific responses when a prospect questions your location or experience, read <Link href="/blog/offshore-outsourcing-objections" className="text-[#0058be] font-medium hover:underline">how to handle offshore outsourcing objections</Link>. If you&apos;re contacting UK companies, check the <Link href="/blog/cold-email-uk-gdpr-pecr" className="text-[#0058be] font-medium hover:underline">UK cold email rules</Link> as well.</p>
      <p className="text-[#475569] leading-relaxed mb-4">As your outreach grows, keeping track of promises made in emails becomes harder. LeadSnipper brings replies from your connected inboxes into a unified inbox, so you can follow up with the full conversation in view. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try LeadSnipper free</a> for 14 days.</p>
    </BlogLayout>
  );
}
