import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-write-a-portfolio-email")!;

export default function PostHowToWriteAPortfolioEmail() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To learn how to write a portfolio email, start with the recipient rather than your portfolio: mention one thing about their business, link to the single sample that best matches it, and ask an easy question. A long introduction and a link to twenty unrelated projects make the reader do all the work.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Your portfolio is the evidence. The email explains why that evidence matters to this person.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to write a portfolio email in five parts</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Subject line.</strong> Keep it specific and ordinary. It should look like a message from a person, not a newsletter.</li><li><strong className="text-[#1e293b]">Opening line.</strong> Say why you&apos;re writing to them. Refer to a product, a page, a campaign or a job post.</li><li><strong className="text-[#1e293b]">Relevant sample.</strong> Pick one piece of work, or two at most. Say what you did on it.</li><li><strong className="text-[#1e293b]">Connection.</strong> Explain how that work relates to something they might need.</li><li><strong className="text-[#1e293b]">Question and sign-off.</strong> Ask one question they can answer quickly.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a weak version, followed by a better one. Both are hypothetical.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Subject: Portfolio of a talented graphic designer  Dear Sir/Madam, I am a passionate designer with experience in many types of design. Please find attached my portfolio. Kindly give me an opportunity to work with your esteemed organisation.</blockquote>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Subject: Label design for your new cold brew  Hi Laura, I saw that your cafe in Bristol just launched a bottled cold brew. I designed the labels and shipping boxes for a small tea brand last year: [link]. I handled the illustration and prepared the print files.  If you&apos;re planning more packaging for the cold brew range, would you like me to send two label ideas?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">The second email gives Laura something she can open and judge. It doesn&apos;t ask her to hire anyone yet.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Four portfolio email templates for freelancers</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you found a business you&apos;d like to work with</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [specific project or page] at [company]

Hi [name],

I came across [company] while looking at [context].
[One genuine observation about their product or work.]

I'm a freelance [role] based in [city], India.
Here's a similar project I worked on: [link].
My part was [your specific contribution].

Are you working on anything like this in the next few months?

[Your name]
[Postal address and opt-out line]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When someone referred you</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [Referrer] suggested I get in touch

Hi [name],

[Referrer] mentioned you're looking for help with [type of work]
and suggested I contact you.

I've linked two relevant samples below:
[Project 1 link]: [one line on what I did]
[Project 2 link]: [one line on what I did]

Would a 15-minute call next week be useful to hear what you need?

[Your name]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you don&apos;t have client work yet</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: A sample onboarding screen for [app type]

Hi [name],

I use [product] and noticed your team recently added [feature].
I made a personal concept redesign of an onboarding flow for a
similar app: [link]. It's not client work, but it shows how I
approach the problem.

Would you be open to freelance design help if your team has
overflow work this quarter?

[Your name]
[Postal address and opt-out line]`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When a client asks for your portfolio after a call</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Samples we discussed

Hi [name],

Thanks for talking today. You mentioned [priority], so I've
picked the two projects closest to that:

[Link 1]: [what the project was and your role]
[Link 2]: [what the project was and your role]

I can share more detail on either one if it helps.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The last one is different because the person already wants to see your work. You can send a little more. Still, choose samples based on what they told you.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Should the email be different for each recipient?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Keep your basic structure, but change the opening and the sample. If you send the same portfolio email to a wedding photographer and a software company, at least one of them will get an irrelevant example.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A quick approach is to group recipients into two or three types. Prepare a preferred sample for each type, then write a fresh first line for each person. That&apos;s faster than starting from scratch and still gives the reader a reason to care.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choosing which work to show</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Open your portfolio and pretend you&apos;re the client. Would you know within a few seconds which project is relevant?</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re a video editor emailing a fitness coach, lead with a short fitness or coaching video. Don&apos;t lead with a wedding film just because it was your biggest project. Keep a small set of links ready for each type of client you approach.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Say what you personally contributed. Clients know that websites and campaigns often involve several people. &quot;I wrote the product descriptions&quot; is clearer than &quot;I worked on this launch&quot;, and it&apos;s more honest.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Never show confidential work without permission. If a past client hasn&apos;t agreed to publication, describe the type of project without naming them, or use another sample. For new freelancers, our guide on <Link href="/blog/get-clients-for-new-agency-without-case-studies" className="text-[#0058be] font-medium hover:underline">getting clients without case studies</Link> covers how to create samples worth sharing.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Subject lines and small checks before sending</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A few subject line ideas:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Packaging samples for [brand]</li><li>Video edits for your weekly podcast</li><li>[Referrer] suggested I email you</li><li>Following up on your illustration opening</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the subject line accurate. If you&apos;re sending commercial email to US recipients, the <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guide</a> says subject lines mustn&apos;t be deceptive, among other requirements. For more options, see these <Link href="/blog/cold-email-subject-lines" className="text-[#0058be] font-medium hover:underline">cold email subject line examples</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Before you hit send, check:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The recipient&apos;s name and company are spelled correctly.</li><li>Every link opens in a private window without asking for permission.</li><li>The sample works on a phone.</li><li>You haven&apos;t left a placeholder like [company] in the email.</li><li>Your email includes your name and a way to contact you.</li></ul>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Follow up once or twice, then stop</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If there&apos;s no reply after a few working days, send a short note in the same thread.</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">Hi Laura, just bringing this back to the top of your inbox. The label project I mentioned is here: [link]. If packaging isn&apos;t a priority right now, no worries at all.</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">You could add one new relevant sample, but don&apos;t send a completely different pitch. If they still don&apos;t answer, move on. Silence usually means the timing is wrong or they don&apos;t need the work.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Read through more <Link href="/blog/cold-email-templates-for-agencies" className="text-[#0058be] font-medium hover:underline">cold email templates</Link> if you want variations for other services. And if you&apos;re sending personalised portfolio emails to a larger list, LeadSnipper supports personalization and automated follow-ups from your own inbox. You can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">try it for 14 days</a>.</p>
    </BlogLayout>
  );
}
