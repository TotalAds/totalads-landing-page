import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("meeting-request-email-templates")!;

export default function PostMeetingRequestEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A good meeting request email says why you&apos;re asking, what the two of you will discuss and how long the call will take, then offers a couple of specific times. Keep it short enough to read on a phone. If the recipient has to guess what the meeting is about, replying becomes a chore and your email sits there.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I usually see people bury the actual request under four lines of pleasantries. You don&apos;t need them. Put the ask where it&apos;s easy to find.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to include in a meeting request email</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start with the reason this meeting makes sense now. Maybe the person replied &quot;send me more details&quot; to your cold email, or you met them at a trade show, or a colleague connected you.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then name the topic. &quot;Discuss synergies&quot; tells them nothing. &quot;Walk through the checkout errors on your mobile store&quot; does.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Last, make choosing a time easy. Give a duration and two options, with the date and the recipient&apos;s time zone. Or ask whether they&apos;re interested before you send a calendar link.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Match the ask to how warm the conversation is:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Situation</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What I&apos;d ask for</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Stranger, first email</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Permission to share something small, or a 15-minute call</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospect replies with interest</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Two specific time slots</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Existing client</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A fixed agenda and one proposed time</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Several people from the same company</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A booking link that shows their local time</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">If nobody has replied to you yet, asking for a meeting in the very first line can feel pushy. A smaller ask often works better, and our guide to <Link href="/blog/cold-email-cta" className="text-[#0058be] font-medium hover:underline">cold email calls to action</Link> covers those options.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Meeting request email templates to copy</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The people and companies below are made up. Swap in your own details, and only keep a claim if it&apos;s true for you.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">After a prospect replies that they&apos;re interested</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Say a Pune web agency wrote to a dental clinic in Austin about its booking page, and the owner replied asking what the agency had in mind.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: booking page on your Austin site

Hi Dr. Miller,

Thanks for getting back to me. Could we take 20 minutes this week to go through it?

I'd show you the two places where the mobile booking form makes patients re-enter their details, and how I'd change them. You can tell me if that's something your front desk deals with.

Would Tuesday, 12 January at 9:00 AM or Wednesday, 13 January at 7:30 AM work for you? Both are Austin time.

If neither fits, send me a time that's easier.

Neha`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Check which parts of the year have daylight saving before you convert times. India doesn&apos;t change its clocks, while the US and UK do, so the gap between you shifts. Google Calendar lets you display a secondary time zone, which saves you from doing the math at midnight. See <a href="https://support.google.com/calendar/answer/37064?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s guide to using different time zones in Calendar</a>.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you&apos;re writing to someone for the first time</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: 15 minutes on your Manchester office pages

Hi James,

I read the page for your Manchester office and noticed it lists the same employment law services as your London page. People searching locally may find it hard to tell which office handles their case.

I work on local SEO at [Agency]. Would you be open to a 15-minute call next week? I can show you how I'd separate the two pages.

If email is easier, I can send my notes instead.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Adding that last line gives the reader an exit that isn&apos;t silence. Some will take the notes. Send them, and don&apos;t turn the notes into another sales pitch.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Meeting request to an existing client</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Planning next month's content

Hi Sarah,

I'd like to schedule a meeting to agree on next month's topics before our writers start on Monday.

The agenda would be:
- Which articles brought in enquiries
- The two topics you mentioned for the Dubai team
- Who will approve drafts while Ahmed is away

Does Thursday at 11:00 AM Dubai time suit you? 30 minutes should be enough.

[Your name]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">After meeting someone at an event</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: The warehouse tracking question from yesterday

Hi Omar,

Good talking to you at the logistics conference in Dubai yesterday. You mentioned that customers still call your team to ask where a shipment is.

I'd be happy to show you the customer tracking page we built, if that's useful. Are you free for 20 minutes on Sunday or Monday afternoon, UAE time?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Send this one within a day or two, while they still remember your face. Mention something they said, not just the name of the event.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you need to bring in another decision maker</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Next step for the store redesign

Hi Priya,

Since your operations head will own the order updates, it might help to include him in the next conversation.

I can prepare a short walkthrough for the three of us. Would you like me to send a few times for next week, or would you prefer to forward my earlier email and set it up yourselves?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Ask before you add someone. Your contact may want to brief their colleague privately first.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Meeting request email subject lines</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Write the subject so the person knows what they&apos;re agreeing to. A few I&apos;d use:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>20 minutes to review your booking page</li><li>Planning next month&apos;s content</li><li>Tuesday or Wednesday for a call?</li><li>Following up from yesterday&apos;s Dubai conference</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid &quot;Quick chat&quot; on its own. Everyone has sent that email, and it could mean anything. There&apos;s more on this in our <Link href="/blog/cold-email-subject-lines" className="text-[#0058be] font-medium hover:underline">cold email subject line guide</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to ask for a meeting across time zones</h2>
      <p className="text-[#475569] leading-relaxed mb-4">For an agency in India, the awkward part is often the hour. A morning slot in Texas can mean a late evening in Pune. Offer only times you&apos;ll actually be awake and prepared for.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write the date out, like 12 January. Indians and Brits read 01/02 as 1 February, while most Americans read it as January 2.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When the meeting involves someone senior, I&apos;d offer two times myself rather than dropping a booking link into the first message. A link is fine once they&apos;ve agreed. It also helps when you&apos;re coordinating several people.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Confirming the meeting</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Once they pick a time, send the calendar invite promptly and add a short note:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Dr. Miller,

Confirmed for Tuesday, 12 January, 9:00 AM Austin time. I've sent a calendar invite with the video link. We'll spend the 20 minutes on the mobile booking form.

Neha`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A quick check before sending</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Is the topic clear without opening earlier emails?</li><li>Does the email say how long the meeting will take?</li><li>Are the day, date and time zone correct?</li><li>Did you check public holidays in the recipient&apos;s country?</li><li>Is there only one decision for them to make?</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re still deciding when to reach buyers abroad, look at our notes on the <Link href="/blog/best-time-to-send-cold-emails-from-india-us-uk" className="text-[#0058be] font-medium hover:underline">best time to send cold emails from India</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Once replies start coming into several mailboxes, it&apos;s easy to lose track of who asked for a call. <Link href="/" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> brings those replies into a unified inbox, so you can answer and arrange the meeting from one place. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try it free for 14 days</a> without a card.</p>
    </BlogLayout>
  );
}
