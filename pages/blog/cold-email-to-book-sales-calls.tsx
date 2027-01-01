import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-book-sales-calls")!;

export default function PostColdEmailToBookSalesCalls() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A cold email to book sales calls should name one problem relevant to the prospect, explain briefly why you&apos;re contacting them, and ask for a short conversation. Once they agree, send a calendar invitation and a reminder that restates what the call is about. If they don&apos;t show up, give them an easy way to reschedule without making them feel guilty.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Booking the call and getting the person to attend are two separate jobs. Here&apos;s how I&apos;d handle both.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Start with a cold email to book sales calls</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the first email focused on the reason for talking. Don&apos;t describe your entire agency or ask for an hour.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Hyderabad agency that helps B2B software companies improve their demo request pages. It writes to the head of marketing at a UK software company:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Demo request page

Hi Emma,

I tried to book a demo from your pricing page on my phone. The
button opens a form, but the company size field doesn't include
an option for teams under 10 people.

We help software companies review and simplify their demo pages.
Would a 15-minute call next week be useful to go through what I
noticed and see if any changes are worth making?

Best,
[Your name]
[Business address and opt-out line]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only mention an observation if you&apos;ve actually checked it. The missing option might be intentional, so don&apos;t write as if you&apos;ve proven the company is losing customers.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the prospect hasn&apos;t shown any interest, asking whether the topic is relevant can be a softer first step. You can compare approaches in our guide to <Link href="/blog/cold-email-cta" className="text-[#0058be] font-medium hover:underline">cold email calls to action</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For US recipients, follow commercial email requirements, including accurate sender information, a postal address and a way to opt out. The <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM compliance guide</a> explains these rules. Other countries may require consent, so check before sending.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Confirm the meeting while interest is fresh</h2>
      <p className="text-[#475569] leading-relaxed mb-4">When Emma replies yes, stop the cold sequence and arrange the call. Offer two specific times or send a booking link.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Emma,

Great. Would Tuesday at 10:00 AM or Thursday at 2:00 PM UK time
work? I'll send an invitation once you choose.

We'll spend 15 minutes on the mobile demo flow, and I'll share
the notes afterward.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Send the calendar invite promptly after she chooses. Include the agenda, the video link, and your contact email in the description. <a href="https://support.google.com/calendar/answer/37161?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google Calendar</a> allows you to invite guests even if they don&apos;t have Google Calendar, and their RSVP appears on the event.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Check the time zone yourself. India doesn&apos;t change its clocks, but the US and UK do, and they don&apos;t always change on the same dates. Writing the city alongside the time in your email helps the prospect verify it; see our guide to <Link href="/blog/best-time-to-send-cold-emails-from-india-us-uk" className="text-[#0058be] font-medium hover:underline">email timing for US and UK buyers</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use a sales call reminder email that adds context</h2>
      <p className="text-[#475569] leading-relaxed mb-4">For a meeting booked several days ahead, I&apos;d send a reminder the business day before. If the call was booked for later the same day, the confirmation is usually enough.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Tomorrow's call about your demo page

Hi Emma,

Looking forward to our call tomorrow, Tuesday, at 10:00 AM UK time.
I'll share my screen and walk through the mobile demo request flow.

Here's the meeting link: [link]

If something has come up, just reply and we can find another time.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Making rescheduling acceptable is useful. A prospect who moves the meeting is better than one who silently disappears.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You can also enable automatic reminders. <a href="https://support.google.com/calendar/answer/10729749" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google Calendar appointment schedules</a> support confirmation emails and reminders, with up to five reminders; Google notes that the reminder email text can&apos;t be edited. That&apos;s one reason to send a personal note when you want to add context. Don&apos;t use both a full set of automatic reminders and several manual ones.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to do when the prospect doesn&apos;t join</h2>
      <p className="text-[#475569] leading-relaxed mb-4">First, check your own setup. Make sure you&apos;re on the right link and haven&apos;t made a time zone mistake. Then wait a few minutes.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">No-show follow-up email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Demo request page

Hi Emma,

I'm on the call now in case you're running a few minutes late.
Here's the link again: [link]

If today isn't convenient, we can reschedule.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Leave the meeting after a reasonable wait, say ten to fifteen minutes. Later that day, or the next business day, send new options if you haven&apos;t heard back. Don&apos;t send multiple messages within minutes.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Emma,

Sorry we missed each other today. I know things come up.

Would Friday at 10:00 AM or Monday at 2:00 PM UK time work instead?
If you'd prefer, I can send the two observations by email.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">&quot;Sorry we missed each other&quot; avoids blaming them. You don&apos;t know what happened.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">If there&apos;s still no response</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Wait three or four business days and send a final note.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Emma,

I'll close out our scheduled discussion for now. If you'd like to
revisit the demo page later, reply here and we'll arrange a time.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t put the prospect straight back into the original cold email sequence. They already engaged with you, and starting over with &quot;just following up on my previous email&quot; looks automated and careless.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Track attendance separately</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Use different statuses for booked, attended, rescheduled, canceled, and no-show. If you count every booking as a success, you won&apos;t notice a problem with attendance.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Status</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">How I&apos;d record it</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Booked</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospect agreed to a time and received an invite</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Attended</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The call actually took place</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Rescheduled</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospect or agency moved it before the call</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Canceled</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Either side called it off</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">No-show</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospect didn&apos;t attend and didn&apos;t give notice</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Once a month, review no-shows by campaign and time slot. Look for patterns you can act on: long gaps between booking and meeting, confusing time zone wording, or first emails that promised something different from the call. A small number of meetings won&apos;t tell you much, so read the individual threads before changing your process. See <Link href="/blog/cold-email-kpis" className="text-[#0058be] font-medium hover:underline">cold email KPIs</Link> for ways to fit this into your wider reporting.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A short checklist for every booked call</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Stop automated cold follow-ups after the prospect replies.</li><li>Confirm the date, duration and time zone.</li><li>Send an invitation with the agenda and joining link.</li><li>Check whether the invitation was accepted.</li><li>Send one useful reminder.</li><li>Record attendance and the next step after the call.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">This routine is quick enough for a solo founder. If you&apos;re booking only one or two calls a month, a calendar and a written note will do; you don&apos;t need a complicated automation setup.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Schedule outreach around your buyers</h2>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper lets you schedule cold emails in your buyer&apos;s time zone and manage replies from your sending inboxes in one place. If you&apos;d like to use it for booking outreach, <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a>, with no card required.</p>
    </BlogLayout>
  );
}
