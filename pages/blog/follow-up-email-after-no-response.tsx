import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("follow-up-email-after-no-response")!;

export default function PostFollowUpEmailAfterNoResponse() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A follow up email after no response should remind the person of your earlier message, give them an easy way to reply and stay much shorter than the original. Send it in the same thread so they can scroll down for context. For most business emails, waiting three to five working days is reasonable, unless there&apos;s a deadline that forces you to write sooner.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Silence usually isn&apos;t a verdict on you. People travel, get busy, or read an email on the train and forget about it. Write as if that&apos;s what happened.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How long to wait before a follow up email after no response</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The timing depends on what you sent and whether the other person had already replied.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Earlier email</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">When I&apos;d follow up</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">First cold email</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">After 3 to 5 working days</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">They asked for a quote or proposal</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">After about a working week, or on the date they gave</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You need an answer before a fixed date</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Early enough that you still have time to act</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">They said to contact them next quarter</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">On the date they suggested</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Meeting request after they showed interest</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">After 2 working days</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">These are starting points, not rules. If a prospect in the UAE tells you they&apos;re closing the office for a holiday, don&apos;t email the following morning. And if you&apos;ve agreed on a date, use that date.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Sending a second message an hour later looks anxious. Waiting two months means the person won&apos;t remember you. Somewhere in between is fine.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Follow up email templates when someone hasn&apos;t replied</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The examples are fictional. Reply within the original thread whenever you can.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">After a cold email</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Bengaluru development agency emailed a software company in Chicago about a slow onboarding flow.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: onboarding flow for new teams

Hi Mark,

One detail I left out of my last note: the email verification link opens correctly on desktop, but on my phone the page asked me to sign in again before continuing.

Is that something your team is already looking at? A quick yes or no is helpful.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">That follow-up adds a new observation. Compare it with &quot;Just bumping this to the top of your inbox&quot;, which asks for attention and gives nothing back.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">After sending a proposal or quote</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Proposal for the website migration

Hi Laura,

I wanted to check whether you had any questions about the migration proposal I sent last Tuesday.

If the scope needs to change, we could move the blog first and leave the customer portal for a second phase. I'm happy to price that version separately.

Is there anything you'd like me to adjust before you share it with your team?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only offer a smaller package if you&apos;re willing to do it. Don&apos;t discount automatically just because someone hasn&apos;t answered. You don&apos;t know yet whether price is the problem.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">After they asked for more information</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Monthly SEO reporting

Hi Hassan,

You asked how we report on campaigns, so I sent the sample report on Sunday.

Would it help if I walked you through the report on a short call? Or I can answer questions here, if that's easier between meetings.

[Your name]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you suspect you emailed the wrong person</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Supplier onboarding documents

Hi Emma,

I'm not sure this is your area, so I'll keep this short.

Who handles supplier onboarding at [Company]? If you can point me to the right person or team, I won't need to follow up with you about it.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">This is a fair question to ask. Don&apos;t use a fake &quot;Re:&quot; or &quot;Fwd:&quot; subject to make a new email look like an existing conversation, though.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A second follow up with a different angle</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: onboarding flow for new teams

Hi Mark,

I saw your team posted a job for a frontend developer this week. If that person will be taking over the onboarding work, I can send the notes from my review so they have them on day one.

Would you like the notes?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Change the angle if the first message didn&apos;t land. Repeating the same request in slightly different words won&apos;t give the reader a new reason to answer.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When the timing matters</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: January start for the redesign

Hi Tom,

We're finalizing our January schedule on Friday. You mentioned wanting the redesign live before your spring launch, so I wanted to check in before giving that slot away.

Do you still want to start in January? If February suits you better, I can look at that too.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Use a deadline only when it&apos;s real. Invented scarcity is easy to spot, especially if you send the same &quot;last slot&quot; email every week.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Should you reply in the same thread?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d stay in the same thread for the first couple of follow-ups. The recipient sees everything in one place.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A new thread can make sense much later, when you have a genuinely new topic. Don&apos;t create a new subject just to trick someone into opening it.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Your first line should also make sense on its own. The person may read the notification preview without opening the older emails.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Phrases I&apos;d cut from a polite follow up email</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>&quot;As per my last email&quot; sounds irritated, even when you don&apos;t mean it that way.</li><li>&quot;Did you get my email?&quot; rarely helps. Assume they could have seen it and move on.</li><li>&quot;I&apos;m sure you&apos;re very busy&quot; is harmless but wastes a line.</li><li>&quot;Following up again on my previous follow-up&quot; counts your own messages for them. Skip the count.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Read the email aloud once. If it sounds like you&apos;re accusing the person of ignoring you, rewrite it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When to stop following up</h2>
      <p className="text-[#475569] leading-relaxed mb-4">For cold outreach, I&apos;d generally stop after two or three follow-ups. If the person previously talked to you about a project, you have a bit more room, but space the messages out.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Before sending anything else, check:</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Did they reply from another address or through a colleague?</li><li>Did someone on your team already answer them?</li><li>Did they ask you to stop or to contact them later?</li><li>Did your earlier email bounce?</li><li>Does this message contain a reason to reply?</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">If they opted out, stop completely. Under the US <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC CAN-SPAM rules</a>, commercial senders must honor requests to opt out. Our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence guide</Link> lays out a full series of messages, and the <Link href="/blog/cold-email-breakup-email-templates" className="text-[#0058be] font-medium hover:underline">breakup email templates</Link> cover the final note if you decide to close the conversation.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Handling replies is where follow-ups go wrong in agencies with several inboxes. A prospect answers one mailbox, and another campaign keeps writing to them. <Link href="/" className="text-[#0058be] font-medium hover:underline">LeadSnipper&apos;s</Link> unified inbox puts replies from your mailboxes together, which makes it easier to check a conversation before you send another message. You can see the options on our <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing page</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you only send a handful of emails a week, a spreadsheet and a calendar reminder will do the job. You don&apos;t need to buy software for that.</p>
    </BlogLayout>
  );
}
