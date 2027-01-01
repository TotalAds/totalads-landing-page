import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("first-international-client-checklist")!;

export default function PostFirstInternationalClientChecklist() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A first international client checklist should cover four stages: verify the client, agree on the work and payment in writing, run a clear kickoff, and hand over the finished project properly. Don&apos;t start the actual work until the scope is signed or accepted and the first payment, if you agreed on one, has arrived.</p>
      <p className="text-[#475569] leading-relaxed mb-4">First projects feel exciting. That&apos;s exactly when people skip steps. Keep this list open and tick things off as you go.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check the client before you say yes</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start with the person and the company. A legitimate client should be able to explain what their business does and what they want from you.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Look up the company website and see whether the sender&apos;s email domain matches it.</li><li>Have a short video or voice call if the project is substantial.</li><li>Ask who will approve the work and who handles invoices.</li><li>Check whether the client&apos;s request matches their public business.</li><li>Be careful if they offer far more than your quoted price, refuse any conversation, or ask you to forward money to someone else.</li><li>Don&apos;t run unknown software or open unexpected files just because a &quot;client&quot; sent them as a brief.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">A small business owner writing from Gmail isn&apos;t automatically suspicious. Plenty of small businesses do that. It&apos;s a reason to verify a bit more, though.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the client uses a marketplace, keep the project on that marketplace so its terms and protections apply.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Your first international client checklist for the agreement</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Write down the following and get the client to agree before kickoff:</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Deliverables.</strong> Name each item you&apos;ll hand over. &quot;Five-page website: home, about, services, contact and blog template&quot; is better than &quot;website redesign&quot;.</li><li><strong className="text-[#1e293b]">Exclusions.</strong> List things the client might assume are included, such as copywriting, hosting or ongoing maintenance.</li><li><strong className="text-[#1e293b]">Timeline.</strong> Include start date, milestones and the final delivery date, with a time zone.</li><li><strong className="text-[#1e293b]">Client inputs.</strong> Note what they must provide, like brand files, text or access, and by when.</li><li><strong className="text-[#1e293b]">Revisions.</strong> State how many rounds are included and what counts as a new request.</li><li><strong className="text-[#1e293b]">Price and currency.</strong> Specify the currency and whether transfer fees affect the amount.</li><li><strong className="text-[#1e293b]">Payment schedule.</strong> Set the deposit, milestone payments and final payment dates.</li><li><strong className="text-[#1e293b]">Ownership and confidentiality.</strong> Agree when rights to the work transfer and how you&apos;ll handle private information.</li><li><strong className="text-[#1e293b]">Cancellation.</strong> Decide what happens to work and payments if either side stops.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">For copyright, the <a href="https://www.wipo.int/en/web/copyright" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">World Intellectual Property Organization</a> gives a general overview. Ownership terms can vary by country, so have a lawyer review contracts for larger or sensitive projects.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Handle a scope change without an argument</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose you&apos;re a hypothetical WordPress freelancer in Nagpur. A client in Manchester agreed to a five-page site and now asks for a booking system. Don&apos;t silently do it, and don&apos;t reply with a blunt no.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Happy to add the booking system. It wasn&apos;t part of the original five-page scope, so I&apos;d estimate an extra [amount] and [number] working days. Should I add it to this project, or finish the current site first and schedule booking as a second phase?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">That keeps the choice with the client.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Set up invoicing and payment</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Confirm the payment method before the first invoice goes out. Check that the name on your account matches the name on your invoice, or be ready to explain the difference.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re unsure what to charge, read our guide to <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">pricing agency work in USD</Link>. Keep copies of invoices and remittance records together. Your bank can tell you what information it needs for incoming foreign payments, and the <a href="https://www.rbi.org.in/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Reserve Bank of India</a> is the official source for foreign exchange rules. For GST and income tax, ask a chartered accountant.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Run a kickoff that prevents repeated questions</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A 30-minute kickoff is enough for most small projects. Send a short agenda beforehand.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Confirm the goal and what success looks like to the client.</li><li>Introduce everyone who&apos;ll be involved.</li><li>Agree on the main communication channel.</li><li>Agree on overlap hours and expected response times.</li><li>Confirm how feedback will be collected, ideally from one person.</li><li>Request access through the client&apos;s own tools, using separate user accounts.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">After the call, send a written recap:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Kickoff recap for [project]

Hi [name],

Thanks for your time today. Here's what we agreed:

Deliverables: [list]
First milestone: [item], due [date, time zone]
I need from you: [files or access], by [date]
Updates: [channel and frequency]
Approver: [name]

Let me know if I missed anything.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the client delays inputs, tell them quickly how that changes the timeline. Waiting silently and then missing the deadline looks like your fault.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep one folder for the whole project</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Create a folder named after the client and project. Store the signed agreement, kickoff notes, invoices, payment records and final delivery confirmation there. If a question comes up months later, you won&apos;t have to search through several chat apps.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use a naming pattern you can repeat for the next client. It takes a few minutes now and makes it much easier to share records with your accountant later.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">During the project</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Send updates even when there&apos;s little to show. A few lines twice a week is usually enough for a small project. Show work early, at a draft stage, so the client can correct direction before you&apos;ve polished the wrong thing.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep feedback in one place. If comments arrive by email, chat and a document, copy them into a single list and mark each one done.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Finish and hand over properly</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Send final files in the agreed format.</li><li>Transfer ownership of accounts and domains to the client.</li><li>Remove your access, or agree on what access remains for maintenance.</li><li>Delete or return confidential material as agreed.</li><li>Send the final invoice.</li><li>Ask whether anything is unclear during a defined support period.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">A few days after delivery, if the client is happy, ask for a short testimonial or permission to show the work in your portfolio. Ask separately for each, because a client may agree to one and not the other.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then write down what slowed this project down. Maybe the client took a week to send content, or you underestimated mobile testing. Use that note to improve the next agreement.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Once you&apos;ve delivered a project or two, you&apos;ll probably want a steady way to find the next one. Our guide to <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">getting US clients from India</Link> covers direct outreach, and <Link href="/blog/cold-email-unified-inbox-reply-handling" className="text-[#0058be] font-medium hover:underline">reply handling tips</Link> help when several prospects answer at once.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you start contacting more prospects by email, LeadSnipper can keep those conversations in one unified inbox and manage follow-ups. See the <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper plans</Link> if that would save you time.</p>
    </BlogLayout>
  );
}
