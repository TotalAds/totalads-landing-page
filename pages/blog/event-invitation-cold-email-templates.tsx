import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("event-invitation-cold-email-templates")!;

export default function PostEventInvitationColdEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">An event invitation cold email tells someone who doesn&apos;t know you what the event is, why it&apos;s relevant to them and exactly when and where it happens. Put the date, time zone and registration details near the top. Then explain who will find it useful, without turning the invitation into a disguised sales pitch.</p>
      <p className="text-[#475569] leading-relaxed mb-4">People are protective of their calendars. If they can&apos;t tell within a few seconds whether the event is worth an hour, they won&apos;t register.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When does an event invitation cold email make sense?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d only send one if the recipient is a close match for the audience. A webinar on Shopify checkout problems could be relevant to e-commerce managers. Sending it to every business owner in your database will mostly generate complaints.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Say a Hyderabad agency is hosting an online workshop for UK accounting firms on collecting documents from clients securely. The invitation should go to partners or operations managers at those firms, not to anyone with &quot;manager&quot; in their job title.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Treat promotional invitations as marketing email. The <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM compliance guide</a> says commercial emails include messages that promote a commercial website, and it doesn&apos;t exempt business-to-business email. Include your postal address and a working opt-out. For British recipients, check the <Link href="/blog/cold-email-uk-gdpr-pecr" className="text-[#0058be] font-medium hover:underline">UK cold email rules</Link> before sending.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Event invitation cold email templates</h2>
      <p className="text-[#475569] leading-relaxed mb-4">All events and people below are hypothetical.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Webinar invitation email</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Free workshop on collecting client documents

Hi Emily,

We're running a 40-minute online workshop for UK accounting firms on Thursday, 18 February, at 11:00 AM London time.

We'll cover how to set up a client portal for tax documents, what to ask clients to upload and how to stop files getting lost in email threads. There will be 10 minutes at the end for questions.

I thought of [Firm] because your website mentions onboarding new business clients remotely. You can register here: [URL]

We'll also send a recording to everyone who registers.

[Your name]
[Agency]
[Postal address]
[Opt-out line]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Promise a recording only if you&apos;ll actually send one.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">In-person meetup invitation</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Small meetup for Dubai e-commerce teams

Hi Mariam,

I'm hosting a breakfast meetup for people who manage online stores in Dubai on Wednesday, 10 March, from 8:30 to 10:00 AM, at [Venue].

Each person will bring one customer complaint or website problem, and we'll work through a few of them together. There won't be any sales presentations. Breakfast is included, and there's no charge.

Space is limited to [number] people. Would you like me to reserve a seat for you?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If you say there won&apos;t be sales presentations, keep your word. A surprise pitch in the last ten minutes will make sure those people don&apos;t come back.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Inviting someone to be a speaker</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Would you speak at our clinic marketing session?

Hi Dr. Patel,

Our team is organizing an online panel for independent dental clinics on improving appointment booking. Your clinic's page explaining what happens during a first visit is one of the clearest I've read.

Would you be willing to join a 30-minute panel on 24 February with two other guests? The time commitment would include a 20-minute preparation call the week before.

We're unable to offer a speaker fee, but we'll share the recording with you and won't ask you to endorse our services. If you're interested, I can send the proposed questions.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Be upfront about payment. Hiding it until the speaker has prepared wastes everyone&apos;s time.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Meeting at a conference you&apos;ll both attend</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Coffee at [Conference] in London?

Hi Andrew,

I saw that you're speaking at [Conference] next month about retail inventory systems. I'll be there on both days.

I'd like to hear more about how your team handles stock updates between stores and the website. Could I meet you for coffee after your session on Tuesday afternoon? If your schedule is packed, I'll come to the talk anyway.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t claim you&apos;ll both attend unless that&apos;s true. Public speaker lists are fine to refer to. Don&apos;t imply someone confirmed attendance because they liked a post about the event.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Reminder or final invitation</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Tomorrow: client document workshop

Hi Emily,

A quick reminder that the workshop on collecting client documents is tomorrow, Thursday 18 February, at 11:00 AM London time.

If you're free, you can still register here: [URL]. If the timing doesn't work, the same link lets you sign up for the recording.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Send reminders to registered attendees separately from invitations to people who haven&apos;t responded. Registered attendees need the joining link. Everyone else still needs a reason to sign up.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Get the timing and time zones right</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Message</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Suggested timing</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">First invitation</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">2 to 3 weeks before the event</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One follow-up to non-responders</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">About a week before</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Reminder to registered attendees</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">1 day before</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Post-event thank-you or recording</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Within 1 to 2 working days after</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">For a large conference where people need to book travel, write much earlier. For a free webinar, two or three weeks is usually enough.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Always name the time zone. &quot;11:00 AM GMT&quot; is wrong for London during British Summer Time, so writing &quot;London time&quot; is often simpler. If you&apos;re inviting people from several countries, list the main time and let the registration page convert it. Google Calendar also supports multiple time zones, as explained in <a href="https://support.google.com/calendar/answer/37064?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google Calendar&apos;s help page</a>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re scheduling from India, check our guide to <Link href="/blog/best-time-to-send-cold-emails-from-india-us-uk" className="text-[#0058be] font-medium hover:underline">sending times for US, UK and UAE buyers</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to write after the event</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The post-event email is where a lot of organizers spoil a good impression. Someone attended a workshop and receives a proposal the next morning. Slow down a bit.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Recording from yesterday's workshop

Hi Emily,

Thanks for joining yesterday's workshop. Here's the recording: [URL]

You asked which file types the client portal accepts. It accepts PDF, JPG and PNG files, and the administrator can change the size limit.

If you'd like to discuss setting this up for your firm, I'm happy to talk. No need to reply if the recording is all you needed.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Answer any question they asked during the event. It shows you were paying attention.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For people who didn&apos;t attend, send the recording if they&apos;d registered for it. Don&apos;t send a message that starts with &quot;Sorry we missed you&quot; followed by a long sales pitch.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Before you send your invitation</h3>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Confirm the date, start time, duration and time zone.</li><li>Open the registration link in a private browser window.</li><li>State whether the event is free or paid.</li><li>Check that the recipient actually matches the intended audience.</li><li>Remove people who previously opted out.</li><li>Decide who will reply to questions and handle registrations.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Keep marketing consent separate from event registration. Registering for one webinar doesn&apos;t mean the person wants your weekly newsletter forever.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If your agency invites prospects to events across several client accounts, <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> can schedule personalized emails in each buyer&apos;s time zone and collect replies in a unified inbox. For a small event with existing customers, your usual newsletter tool may be simpler. See <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper pricing</Link> for the differences between plans.</p>
    </BlogLayout>
  );
}
