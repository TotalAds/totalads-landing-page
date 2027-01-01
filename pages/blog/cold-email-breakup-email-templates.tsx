import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-breakup-email-templates")!;

export default function PostColdEmailBreakupEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Don&apos;t let your last cold email guilt-trip the reader into answering. A breakup email is the final message in a cold email sequence: it says you&apos;ll stop following up, reminds the reader why you wrote and leaves the door open without pressure. Keep it short and polite, and then actually stop sending.</p>
      <p className="text-[#475569] leading-relaxed mb-4">The worst final emails try to squeeze out a reply with guilt, such as &quot;I guess you&apos;re too busy to respond.&quot; I&apos;d never send a line like that. The templates below end things without pressure, and you only need to replace the brackets with your own details.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When a breakup email makes sense</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Situation</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to send</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">No response to your planned sequence</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A simple closing email</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospect said &quot;not now&quot; earlier and later went quiet</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A timing-based closing email</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You suspect you contacted the wrong person</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A referral-based closing email</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A conversation started and then stalled</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A recap of what was left open</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Prospect unsubscribed or said &quot;stop&quot;</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Nothing at all</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Before writing, check the entire thread. An automated out-of-office reply, a forwarded message or a reply to a colleague can change what you should send. If the person already declined, accept that answer without adding another pitch.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to write a breakup email</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">State that this is your last message.</strong> Don&apos;t call it final if you plan to send another one next week.</li><li><strong className="text-[#1e293b]">Give a one-line reminder.</strong> Mention the original topic so the reader doesn&apos;t have to search for it.</li><li><strong className="text-[#1e293b]">Leave something useful, if you have it.</strong> A single suggestion or resource can close the exchange on a helpful note.</li><li><strong className="text-[#1e293b]">Offer an easy way back.</strong> Make it clear that the prospect can contact you later.</li><li><strong className="text-[#1e293b]">Sign off with your full details.</strong> Keep the same sender identity and opt-out information.</li></ol>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Seven copy-ready breakup email templates</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">1. Example: simple breakup email after no reply</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Closing the loop on [topic]

Hi [First name],

I haven't heard back about my notes on [Company]'s [page or project],
so this will be my last email on the topic.

If improving [area] becomes a priority, you're welcome to reply here.
Wishing you and the team all the best.

[Your name]
[Agency]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">2. Example: breakup email that leaves a useful tip</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

I'll stop following up after this note. Before I go, here's one
suggestion you can use without working with us:

[One specific, actionable suggestion.]

If you'd like the rest of my notes on [page or project] later, just
reply to this email.

[Your name]
[Agency]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Make the tip complete enough to use on its own. A teaser that hides the useful part can feel like another trick.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">3. Example: breakup email for bad timing</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

You mentioned earlier that [project] was on hold until [month or event].
I don't want to keep filling your inbox, so I'll leave it here for now.

If the project starts again, I'd be happy to share the ideas we
discussed about [topic].

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the prospect gave you a specific date to reconnect, follow that date instead of sending a premature closing email.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">4. Example: breakup email asking for the right contact</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

This is my last note about [topic]. I may have reached the wrong
person, and that's completely fine.

If you know who handles [area] at [Company], I'd appreciate a name or
team email address. Otherwise, no action is needed.

Thanks,
[Your name]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">5. Example: breakup email after a stalled conversation</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

When we last spoke, you were considering [proposal or next step] for
[project]. I assume priorities have changed, so I'll close this out on
my side.

For reference, the open question was [specific question]. If you pick
this up again, reply here and we can continue from there.

[Your name]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">6. Example: breakup email with a seasonal angle</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

With [season or event] approaching, I imagine [team] is focused on
[relevant activity]. I'll stop following up about [topic].

If you'd like to revisit [specific idea] afterwards, you can reach me
at this address.

Best wishes for [season or event],
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid assuming what a person celebrates. A business season, such as a product launch or planning period, is usually a safer reference.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">7. Example: breakup email for an agency partnership</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

I reached out a few times about supporting [Company] with overflow
[design/development] work. I'll stop here so I don't add unnecessary
emails.

If your team needs an extra hand on a future project, feel free to
send me the brief. I'd also be glad to keep [Company] in mind for
[relevant collaboration].

Best,
[Your name]`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Lines to avoid, with better replacements</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Avoid this example</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Why</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Use this example instead</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Since you haven&apos;t replied, I assume you don&apos;t care about growth.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Blames the reader</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I&apos;ll stop following up about [topic].</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Should I close your file?</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Creates artificial importance</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">No action is needed on your side.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Last chance to work with us!</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Invents urgency</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You&apos;re welcome to reach out if [topic] becomes relevant.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I&apos;ve emailed you five times without a response.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Makes silence the subject</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One final note about [topic].</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Just checking in again.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Adds nothing and doesn&apos;t close</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">This will be my last email about [topic].</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to do after sending</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Whatever wording you choose, keep your word. If you said this was your last message, sending another one a week later makes the whole sequence feel dishonest.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">End the sequence.</strong> Confirm that no further automated messages are scheduled for that contact.</li><li><strong className="text-[#1e293b]">Record the outcome.</strong> Mark the contact as sequence completed, interested later, wrong person or opted out.</li><li><strong className="text-[#1e293b]">Handle late replies personally.</strong> If someone responds weeks later, answer their question and don&apos;t restart the old sequence automatically.</li><li><strong className="text-[#1e293b]">Respect opt-outs permanently.</strong> Keep a suppression record so the contact isn&apos;t added back during a future import.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">The <a href="https://ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM compliance guide</a> explains opt-out requirements for US commercial email. For UK outreach, the <a href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO&apos;s guidance on electronic mail marketing</a> recommends keeping a list of people who object and screening new lists against it. Our guide to <Link href="/blog/list-unsubscribe-one-click-cold-email-2026" className="text-[#0058be] font-medium hover:underline">unsubscribe options for cold email</Link> covers the setup in more detail.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Example replies to late responses</h2>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">If the prospect replies, &quot;Sorry, missed this. Send the notes.&quot;</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [First name],

No problem at all. Here are the notes on [page]: [notes or link].
Happy to answer any questions.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">If the prospect replies, &quot;Please remove me.&quot;</strong></p>
      <p className="text-[#475569] leading-relaxed mb-4">Remove the contact immediately from outreach. A reply isn&apos;t necessary, and sending one can feel like another unwanted email.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Final checklist</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The email clearly ends the sequence.</li><li>The tone would still feel respectful if forwarded to a colleague.</li><li>Any tip or attachment is genuinely useful.</li><li>The message doesn&apos;t invent scarcity or imply an existing relationship.</li><li>You know when and why you might contact this business again.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">To plan the messages that come before this one, use our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up sequence</Link>. You can also review <Link href="/email-deliverability" className="text-[#0058be] font-medium hover:underline">cold email deliverability</Link> if many prospects never seem to respond.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper supports automated follow-ups and a unified inbox, helping your agency manage sequences and replies from one place. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Start a 14-day free trial</a> without a card.</p>
    </BlogLayout>
  );
}
