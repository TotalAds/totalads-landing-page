import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("discovery-call-script")!;

export default function PostDiscoveryCallScript() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A good discovery call script opens with a short agenda, spends most of the call asking about the prospect&apos;s current problem, and ends by agreeing on one next step. You don&apos;t need slides. Keep a page of questions in front of you and use them as a guide, because reading every line word for word makes the call feel like an interview.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a 30-minute version you can adapt for web design, SEO, or outbound services.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Time</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Part of the call</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What you&apos;re trying to learn</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">0 to 3 min</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Opening and agenda</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Whether the prospect is comfortable with the plan</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">3 to 17 min</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Current situation and problems</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">What hurts and why it matters now</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">17 to 23 min</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Decision process and budget</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Who decides, what they can spend, when to start</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">23 to 28 min</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fit and initial thoughts</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Whether you can help and how</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">28 to 30 min</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Next step</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">What each person will do, and by when</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Do ten minutes of homework first</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Pune web agency has a call with a dental practice in Austin, Texas. Before joining, open the practice&apos;s website on your phone. Try to find the booking page. Read the prospect&apos;s original email reply again so you don&apos;t ask something they already answered.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write down two observations and one question for each. That&apos;s plenty. A full unpaid audit is too much work before you know if the prospect even wants help.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also check the time zone on your calendar. From India, US evening slots move when daylight saving starts or ends there. <a href="https://support.google.com/calendar/answer/37064?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google Calendar</a> lets you display secondary time zones, which I&apos;d turn on if you sell across countries.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">The discovery call script, from hello to the first problem</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start simply.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Hi Sarah, thanks for making time. I&apos;ve kept 30 minutes for us. I&apos;d like to understand how the practice gets new patient enquiries today, and where things get stuck. Then I&apos;ll tell you honestly if I think we can help. Does that work, or is there anything else you wanted to cover?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Then stop talking. If they bring up an urgent issue, follow that instead of forcing your order.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Next question: &quot;What made you reply to my email?&quot; It&apos;s better than &quot;Tell me about your company,&quot; which usually gets a long history lesson. Their answer tells you what they care about right now.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Discovery call questions that get specific answers</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Pick four or five of these based on what you hear. You won&apos;t need all of them.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>&quot;Walk me through what happens when a new patient wants to book an appointment.&quot;</li><li>&quot;Where does that process break down?&quot;</li><li>&quot;Can you tell me about the last time that happened?&quot;</li><li>&quot;What have you already tried to fix it?&quot;</li><li>&quot;Who on your team deals with this every day?&quot;</li><li>&quot;What happens if you leave this as it is for another six months?&quot;</li><li>&quot;If we fixed this, what would look different for you?&quot;</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose Sarah says the website looks outdated. Don&apos;t jump straight into a redesign pitch. Ask, &quot;Outdated in what way? Are patients telling you something, or is it more about how the practice wants to appear?&quot;</p>
      <p className="text-[#475569] leading-relaxed mb-4">Maybe reception keeps getting calls from people who can&apos;t book online. That&apos;s a booking problem, and it needs a different proposal from a visual refresh.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When an answer is vague, use a short follow-up: &quot;What do you mean by that?&quot; or &quot;Could you give me an example?&quot; Silence after a question is fine. Give them a moment.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Ask about budget and decision-makers without being rude</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d bring up money as a practical constraint and keep the wording plain. You could say:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Projects like this usually start at [your starting price]. Before I put together a proposal, I&apos;d like to check whether that&apos;s within the range you&apos;d consider.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">That price placeholder should be your real minimum. If charging in dollars is new for you, work out your fees and payment terms before the call using this guide to <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">pricing agency services in USD from India</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then ask who else needs to be involved. &quot;If we agree on a plan, who else would want to review it?&quot; sounds less confrontational than &quot;Are you the decision-maker?&quot; The office manager may own the process while the practice owner approves spending. Write down both names.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For timing, ask what&apos;s driving the date. A new clinic opening is a firm deadline. &quot;Soon&quot; isn&apos;t.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to say when they ask for your pitch early</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Some prospects open with, &quot;So, what exactly do you do?&quot; Answer them. Dodging a direct question is annoying.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">We build and improve websites for dental practices, mostly the pages patients use to find a service and book a visit. The right approach depends on what&apos;s happening in your practice, so can I ask a couple of questions first?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">If they raise concerns about working with an overseas team, answer with specifics: overlapping working hours, who they&apos;ll speak to, and how approvals happen. Keep a prepared answer for <Link href="/blog/offshore-outsourcing-objections" className="text-[#0058be] font-medium hover:underline">offshore outsourcing objections</Link>, but don&apos;t recite it before anyone asks.</p>
      <p className="text-[#475569] leading-relaxed mb-4">And if you&apos;re not a fit, say so. Referring them elsewhere or suggesting a smaller fix costs you a deal today and keeps the conversation friendly.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to end a discovery call</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Summarize what you heard and let the prospect correct you.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Let me check I&apos;ve got this right. Your reception team spends a lot of time taking appointment calls, and patients struggle to find online booking on mobile. You&apos;d like to improve booking before the second clinic opens. Did I miss anything?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">Then agree on the next step.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">I&apos;ll send a proposal by Thursday covering the booking changes and two options for scope. Can we review it together on Friday at 10 AM Central? Would it make sense for Dr. Patel to join?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">A shared review date is much better than &quot;I&apos;ll send something over.&quot; If they aren&apos;t ready, agree on a reason and a date to reconnect, or close the opportunity. Don&apos;t leave every call as a maybe.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Send this recap the same day</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Recap of today's call

Hi Sarah,

Thanks for your time today. Here's what I noted:

- Priority: make mobile appointment booking easier
- Current issue: patients call reception when they can't find online booking
- Deadline: before the second clinic opens
- Others involved: Dr. Patel

I'll send the proposal by Thursday, and we'll review it on Friday at 10 AM Central.

Please let me know if I misunderstood anything.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the recap next to the original outreach thread so whoever writes the proposal has the full context. If several people handle your inbox, a clear <Link href="/blog/cold-email-unified-inbox-reply-handling" className="text-[#0058be] font-medium hover:underline">reply handling process</Link> helps prevent those notes from getting separated.</p>
      <p className="text-[#475569] leading-relaxed mb-4">After your first few calls, look at your notes. Which questions got useful answers, and which ones made people pause awkwardly? Drop the weak ones. The script should get shorter as you learn which questions matter for your niche.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Book more discovery conversations</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re booking discovery calls through cold email, LeadSnipper can run your outreach from your own inboxes and bring replies into one unified inbox. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try it free for 14 days</a>, with no card required.</p>
    </BlogLayout>
  );
}
