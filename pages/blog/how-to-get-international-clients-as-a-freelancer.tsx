import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-get-international-clients-as-a-freelancer")!;

export default function PostHowToGetInternationalClientsAsAFreelancer() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">If you&apos;re wondering how to get international clients as a freelancer, start by choosing one type of client and one service, then contact people through your existing network, online communities and direct messages. You don&apos;t need to be in a big city or run an agency. You do need to make it easy for a stranger abroad to understand what you do and why they should trust you.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This guide is for individual freelancers working on their own. If you already run a team that sells only to American companies, our <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">US cold email guide for agencies</Link> goes deeper into that setup.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to get international clients as a freelancer, step by step</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Choose one service you can describe in a sentence</h3>
      <p className="text-[#475569] leading-relaxed mb-4">&quot;I do digital marketing&quot; is hard to buy. &quot;I turn a podcast episode into eight short videos every week&quot; is much easier.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write yours like this:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">I help [type of business] with [specific task or problem], delivered as [what they receive].</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">For example, a hypothetical illustrator in Bhopal might write: &quot;I help independent children&apos;s book authors create illustrations for their picture books, delivered as print-ready files.&quot;</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Choose a market that fits your day</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Think about when you can actually talk. Working with the UK leaves room for afternoon calls from India. The US west coast usually means late evenings. Australia puts calls in your morning.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also think about language and familiarity. If you&apos;ve designed menus for Indian restaurants and want to do the same for restaurants abroad, that&apos;s a reasonable extension. You already know the work.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Where to find your first foreign clients</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use two or three channels. Trying everything at once usually means doing all of them badly.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Former employers and colleagues.</strong> Tell people you&apos;ve worked with what you&apos;re offering now. Some will have moved abroad or work for international companies.</li><li><strong className="text-[#1e293b]">Past clients in India.</strong> Ask whether they know anyone overseas who needs similar work. A specific request is easier to act on than &quot;please refer me&quot;.</li><li><strong className="text-[#1e293b]">Freelance marketplaces.</strong> Useful for seeing active demand, though you&apos;ll compete with other applicants.</li><li><strong className="text-[#1e293b]">Professional communities.</strong> Join places where your clients or adjacent professionals spend time. Help with questions before you promote yourself, and follow each community&apos;s rules on self-promotion.</li><li><strong className="text-[#1e293b]">Partner freelancers.</strong> A web designer in Toronto may need a developer they can recommend. A copywriter may need an illustrator.</li><li><strong className="text-[#1e293b]">Direct outreach.</strong> Pick businesses yourself and write to them.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Partners are underrated, in my view. One designer who regularly sends you work can save you months of pitching strangers.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A referral message you can send today</h3>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Hi Neha, I&apos;ve started taking on freelance projects editing podcast videos for independent creators, including some outside India. If you know anyone who records interviews or webinars and struggles to turn them into short clips, I&apos;d appreciate an introduction. Here&apos;s a one-minute sample: [link]</blockquote>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Make your online presence easy to check</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A foreign client will probably look you up before replying. Spend an hour making that check painless.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use the same name on your email, portfolio and LinkedIn profile. Say clearly that you&apos;re based in India. Show two or three samples close to the work you want, and explain what you personally did on each.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you don&apos;t have paid work to show, create a sample project and label it as one. There&apos;s more on this in our guide to <Link href="/blog/get-clients-for-new-agency-without-case-studies" className="text-[#0058be] font-medium hover:underline">winning work without case studies</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A domain email such as you@yourname.com looks tidy. It&apos;s not mandatory for your first client, though, and I wouldn&apos;t delay outreach for a week just to design a website.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to turn a first conversation into a project</h2>
      <p className="text-[#475569] leading-relaxed mb-4">When someone replies, don&apos;t send a full proposal immediately. Ask what they need, when they need it and who&apos;s involved in the decision. Then suggest a short call at two specific times, written in their time zone.</p>
      <p className="text-[#475569] leading-relaxed mb-4">After the call, send a one-page proposal covering the deliverables, price, timeline and next step. If they go quiet, follow up once with a useful detail from your conversation. Keep the tone relaxed. You&apos;re offering help, not chasing a favour.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Some prospects will say they only hire locally. Thank them and ask if you can stay in touch. Others may be willing to try a small paid task first, which is often easier for both sides than starting with a large commitment.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep a simple record of every conversation: who contacted whom, what service they asked about and when you should follow up. A spreadsheet works. Without one, it&apos;s easy to forget a warm introduction while you&apos;re busy delivering other work.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Write direct emails to a small list</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Pick 20 businesses that match your offer. Look at each one long enough to find a real reason to write.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a hypothetical example from a freelance bookkeeper:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Bookkeeping at [company]

Hi [name],

I noticed [company] sells through both its own store and Etsy.
Reconciling payouts from two channels can get messy at month end.

I'm a freelance bookkeeper based in Jaipur. I clean up overdue
books and hand over reconciled monthly reports.

Is your bookkeeping fully up to date right now, or is this
something you'd consider handing to someone else?

[Your name]
[Portfolio link]
[Postal address]
If you'd rather not hear from me, reply and I'll stop.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the list small enough that every email is researched. If you&apos;re writing to people in the US, review the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM requirements</a>. Other countries have different rules, and some require consent first.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Prepare for the yes before it comes</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Decide how you&apos;ll quote, which currency you&apos;ll invoice in and how the client will pay. Read about <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">setting prices in USD from India</Link> before your first call so you aren&apos;t making up a number on the spot.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For money coming into India, your bank can explain its process and the documents it needs. The <a href="https://www.rbi.org.in/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Reserve Bank of India</a> publishes the foreign exchange rules, and a chartered accountant can tell you how they and tax rules apply to you.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then put a weekly routine on your calendar. Monday, ask for one referral or contact a partner. Tuesday and Wednesday, research and contact new businesses. Friday, follow up with anyone who hasn&apos;t replied and note what led to calls.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t change your whole offer after a few silent days. Give it several weeks, then look at where conversations started and spend more time there.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If direct email becomes a regular part of that routine, <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">LeadSnipper</a> can schedule your emails in the recipient&apos;s time zone and send follow-ups from your own mailbox.</p>
    </BlogLayout>
  );
}
