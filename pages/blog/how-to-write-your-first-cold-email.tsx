import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-write-your-first-cold-email")!;

export default function PostHowToWriteYourFirstColdEmail() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">If you&apos;re learning how to write your first cold email, keep it to four parts: a true observation about the recipient, a problem you can help with, a brief explanation of how you help, and an easy question. Write to one person about one offer. Then send that draft to yourself and cut anything you wouldn&apos;t say out loud.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Most first drafts are too long because the writer tries to explain the whole company. The reader hasn&apos;t agreed to a conversation yet. Your only job is to make replying feel easy and worthwhile.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pick one person before you write a word</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d choose ten similar prospects and write the first email to just one of them. If you start with a template for &quot;all business owners&quot;, you&apos;ll end up with generic lines like &quot;we help companies grow&quot;.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Let&apos;s use a hypothetical example. You&apos;re at a small web development agency in Pune. You find a family dental clinic in Austin, Texas. On your phone, the clinic&apos;s appointment page takes you to a contact form, and the form asks visitors to call during office hours. The clinic&apos;s reviews mention that patients have trouble reaching the front desk.</p>
      <p className="text-[#475569] leading-relaxed mb-4">That&apos;s enough material for a relevant email. You don&apos;t need to know the owner&apos;s hobbies.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose a subject line that sounds like normal email</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Good subject lines tell the reader roughly what&apos;s inside without trying too hard.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>your online appointment page</li><li>booking appointments at Oak Street Dental</li><li>question about the clinic website</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Avoid fake &quot;Re:&quot; prefixes, excessive punctuation and anything that pretends to be an invoice. If you&apos;re selling, let the email be recognizably a sales email. For more options, see these <Link href="/blog/cold-email-subject-lines" className="text-[#0058be] font-medium hover:underline">cold email subject line examples</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A quick test: read the subject and the email together. If the subject would make someone feel tricked after opening, rewrite it.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to write your first cold email: a simple structure</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Opening:</strong> Mention something specific and real.</li><li><strong className="text-[#1e293b]">Problem:</strong> Connect that detail to something the recipient may care about.</li><li><strong className="text-[#1e293b]">Offer:</strong> Say what you do in plain language.</li><li><strong className="text-[#1e293b]">Question:</strong> Ask for one small next step.</li><li><strong className="text-[#1e293b]">Signature:</strong> Include your name, company, required contact details and an opt-out.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">You can write the first four parts in about 60 to 120 words. That&apos;s my preference, not a universal rule. A technical offer to an engineer may need an extra sentence; a simple offer may need fewer.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">First cold email example: from rough draft to final</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a rough first attempt for the Pune agency:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Transform Your Dental Practice with Cutting-Edge Solutions!!!

Dear Dr. Miller,

I hope this email finds you well. We are a full-service digital agency
founded by passionate professionals. We offer web development, mobile apps,
SEO, branding, social media and paid ads to clients worldwide.

I wanted to reach out to see if you would be open to a 30-minute call
next week to discuss how we can take your business to the next level.

Best regards,
Neha`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Nothing here is specific to the clinic. It could have gone to a restaurant or a software company.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Now the revision:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: appointment page on your website

Hi Dr. Miller,

I tried booking an appointment on the Oak Street Dental website from my
phone. The appointment page leads to a form that asks patients to call
the clinic during office hours.

My team in Pune adds online booking to existing clinic websites, keeping
the current design where possible.

Would you like me to send a two-minute recording showing how that page
could work with online booking?

Neha Sharma
Example Web Studio, Pune, India
[Postal address]

If this isn't relevant, reply "no thanks" and I won't email again.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The revision makes a smaller request. It also admits where the sender is. I&apos;d rather say I&apos;m in India than pretend to be a local office in Texas.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Notice that Neha doesn&apos;t claim the clinic is losing a certain number of patients. She doesn&apos;t have that data. Stick to what you actually observed.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use a beginner cold email template carefully</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Once one email reads well, turn it into a template for similar prospects.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [specific topic from their business]

Hi [first name],

I noticed [specific observation about their company].
[One sentence connecting it to a problem you solve.]

I run [type of business] in [city], and we help [type of company] with [specific service].

Would [small next step] be useful?

[Full name, company, postal address]
[Simple opt-out]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">For US recipients, the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guide</a> requires a valid physical postal address and a clear way to opt out, among other things. Other countries have different rules, so check before sending internationally.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you don&apos;t have case studies, don&apos;t invent them. Offer a useful sample, an observation or a short plan instead. A stranger is allowed to judge you on that.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What I&apos;d leave out of the first message</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Attachments. An unexpected file from an unknown sender can make people suspicious.</li><li>Multiple links. One is plenty, and zero is fine if you&apos;re offering to send something.</li><li>Your full service menu. Pick the service that matches the observation.</li><li>Flattery you can&apos;t back up. &quot;I loved your amazing website&quot; followed by criticism sounds odd.</li><li>Urgency that isn&apos;t real. &quot;Last chance&quot; in a first email is hard to believe.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Should you mention that you&apos;re writing from another country? If location could affect the work, yes. A sentence about overlapping working hours can answer the question before it&apos;s asked.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Send a test and read it on your phone</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Before sending to the prospect, send the email to another account you own.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Check that the greeting uses the right name.</li><li>Confirm every placeholder has been replaced.</li><li>Open any link you included.</li><li>Read the message on a phone screen and break up dense paragraphs.</li><li>Make sure the reply goes to an inbox you monitor.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Timing matters a little, but relevance matters more. Send during the recipient&apos;s working day if you can. From India, that may mean scheduling US emails for your evening.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Prepare one follow-up</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Silence doesn&apos;t always mean no. People get busy. Write a short follow-up now so you aren&apos;t wondering what to say three days later.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Dr. Miller,

Following up on my note about the appointment page. If online booking
is already planned for this year, I'm happy to leave it there.
If not, I can still send the short recording.

Neha`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Stop if they reply, and stop if they ask you not to contact them. Our <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">cold email follow-up guide</Link> has longer sequences if you need them.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;d like help drafting, try the <Link href="/ai-cold-email-generator" className="text-[#0058be] font-medium hover:underline">AI cold email generator</Link>, then edit the result so it includes details only you would have noticed. When you&apos;re sending to more people than you can track by hand, LeadSnipper can schedule personalized emails and follow-ups from your own business inbox. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> with no card required.</p>
    </BlogLayout>
  );
}
