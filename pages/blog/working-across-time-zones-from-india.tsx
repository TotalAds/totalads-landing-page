import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("working-across-time-zones-from-india")!;

export default function PostWorkingAcrossTimeZonesFromIndia() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Working across time zones from India gets much easier when you agree on a small window of overlapping hours and handle everything else in writing. You rarely need to copy your client&apos;s working day. You need to be available when decisions or blockers come up, and predictable for the rest of the week.</p>
      <p className="text-[#475569] leading-relaxed mb-4">India Standard Time stays the same all year. The US and UK move their clocks forward and back, so the gap changes during the year.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">India, UK and US hours at a glance</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Client location and local time</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">India time during northern winter</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">India time during northern summer</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">London, 9:00 AM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">2:30 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">1:30 PM</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">London, 5:00 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">10:30 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">9:30 PM</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">New York, 9:00 AM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">7:30 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">6:30 PM</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">New York, 12:00 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">10:30 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">9:30 PM</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Chicago, 9:00 AM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">8:30 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">7:30 PM</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Los Angeles, 9:00 AM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">10:30 PM</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">9:30 PM</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">The UK government explains the clock changes on its page about <a href="https://www.gov.uk/when-do-the-clocks-change" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">when the clocks change</a>. In the US, not every state follows daylight saving time in the same way; most of Arizona, for example, doesn&apos;t observe it. The <a href="https://www.nist.gov/pml/time-and-frequency-division/local-time-faqs" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">NIST local time FAQs</a> cover US time conventions.</p>
      <p className="text-[#475569] leading-relaxed mb-4">The US and UK also change clocks on different dates. For a few weeks in March, and around the end of October or start of November, the difference between London and New York isn&apos;t what you&apos;d expect. Check your calendar during those weeks.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Set overlap hours for working across time zones from India</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s my suggestion for working across time zones from India: offer two fixed windows instead of saying &quot;I&apos;m flexible&quot;. Flexible often turns into answering messages at midnight.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">UK client:</strong> 2:30 PM to 6:30 PM IST gives you plenty of shared time.</li><li><strong className="text-[#1e293b]">US east coast client:</strong> 6:30 PM to 8:30 PM IST catches their morning.</li><li><strong className="text-[#1e293b]">US west coast client:</strong> ask for a morning call on their side only once or twice a week, or use an earlier slot if they&apos;re willing to start early. Otherwise, rely heavily on written updates.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Say you&apos;re a freelance product designer in Ahmedabad working with a startup in Boston. This is a hypothetical setup. You do focused design work from 10 AM to 5 PM, then keep 7 PM to 8 PM for questions. The client knows when you&apos;ll reply, and you can still have dinner with your family most days.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A message to propose your schedule</h3>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Hi Emily, I&apos;m based in India (IST, UTC+5:30). I can be available for live calls Monday to Thursday from 7:00 to 8:30 PM my time, which is 8:30 to 10:00 AM in New York right now. Outside those hours I&apos;ll post updates in our shared channel and reply within one working day. Does that work for your team?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Notice the phrase &quot;right now&quot;. Put recurring meetings into a calendar so both sides see the correct local time after a clock change.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Make asynchronous handoffs do the heavy lifting</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A bad handoff costs a full day. If you send &quot;Done, please check&quot; at the end of your evening and the client doesn&apos;t know which file to open, you&apos;ll wait until the next day for an answer.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use the same short format every time:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Update for [date]

Finished:
- [item + link]

Waiting for you:
- [specific question]
- [decision needed by date and time zone]

Next:
- [what I'll work on while waiting]

Blockers:
- [anything stopping progress, or "none"]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Batch your questions. Sending six separate messages throughout the day is harder to answer than one list. And don&apos;t mark a message urgent unless something is actually broken.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For visual work, a short screen recording can replace a meeting. Walk through what changed and say exactly what feedback you need. Still, a live call is better for kickoff, disagreements or anything where tone could be misread.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What counts as an emergency?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Define this with the client at kickoff. A live website that&apos;s down may justify a phone call. A small text change to a draft usually doesn&apos;t.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write down who should call, which number to use and what response the client can expect. If you don&apos;t provide emergency support, say that too. Otherwise every late message can start to feel urgent to you, even when the client expected you to read it the next morning.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Put your working hours in your email signature or chat status as well. That way, a new person joining the client&apos;s team won&apos;t assume you&apos;re available throughout their afternoon.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Plan around holidays on both sides</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Share your holiday list at the start of the project, and ask for the client&apos;s. Diwali, Holi, Thanksgiving, the UK August bank holiday and Christmas can all land in the middle of a deadline.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Two time zones also mean &quot;Friday delivery&quot; is ambiguous. Friday evening in California is Saturday morning in India. Write deadlines with a date and time zone: &quot;Friday, 15 January, 5 PM IST.&quot;</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What if the client wants more overlap?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Sometimes a client genuinely needs you during their afternoon, for example if you&apos;re supporting live customer operations. You can agree to a shifted schedule, but treat that as a deliberate choice. Charge for it or reduce other commitments if it affects your evenings.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you don&apos;t want to shift, offer an alternative: one weekly live meeting plus daily written updates. Clients who&apos;ve never hired remotely may just need to see that this works. There&apos;s more on answering these concerns in our guide to <Link href="/blog/offshore-outsourcing-objections" className="text-[#0058be] font-medium hover:underline">handling offshore outsourcing objections</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A quick weekly check</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Confirm this week&apos;s calls show both local times.</li><li>Send a written update before you finish for the day.</li><li>List any decisions you&apos;re waiting on, with a deadline.</li><li>Check for upcoming holidays in both countries.</li><li>Recheck meeting times in weeks when clocks change.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">None of this requires special software. A shared document and a calendar are enough for one client. If you manage several clients, use the same template for all of them so you don&apos;t have to remember different routines. Our post on <Link href="/blog/cold-email-reporting-for-agency-clients" className="text-[#0058be] font-medium hover:underline">reporting to agency clients</Link> has ideas for longer weekly or monthly reports.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Outreach timing is a separate question from delivery work. For that, see <Link href="/blog/best-time-to-send-cold-emails-from-india-us-uk" className="text-[#0058be] font-medium hover:underline">the best time to send cold emails from India</Link>. If you&apos;d rather not convert times yourself, LeadSnipper can schedule prospect emails in the buyer&apos;s time zone. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a free trial</a> to see how it fits your workflow.</p>
    </BlogLayout>
  );
}
