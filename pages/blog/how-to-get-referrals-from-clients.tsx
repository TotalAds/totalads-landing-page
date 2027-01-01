import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-get-referrals-from-clients")!;

export default function PostHowToGetReferralsFromClients() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">The best way to learn how to get referrals from clients is to ask at a moment when the client is happy, name the kind of person you&apos;d like to meet, and make the introduction easy to write. A vague &quot;Do you know anyone who needs marketing?&quot; puts all the work on the client. A specific request gives them someone to picture.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You won&apos;t get an introduction every time. That&apos;s fine. The aim is to ask without making a good client feel indebted to you.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Choose the right moment</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Good moments are usually obvious if you&apos;re paying attention. A client replies to your report saying the new format is much easier to read. They approve a project and thank your team. They renew without much negotiation.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Ask soon after that. Don&apos;t save it for a month when your pipeline is empty and then send the same request to every client in one afternoon.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d skip the ask in these situations:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>There&apos;s an open complaint or a missed deadline.</li><li>The client is dealing with layoffs, a leadership change, or another internal problem you know about.</li><li>An invoice is overdue or disputed.</li><li>You already asked recently and got no response.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re unsure, ask for feedback on the work first. Their answer will tell you whether a referral request makes sense.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to get referrals from clients with a specific request</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Bengaluru content agency that writes technical articles for SaaS companies. Its current client sells inventory software. The agency could say:</p>
      <blockquote className="border-l-4 border-[#0058be] bg-[#f0f6ff] p-4 rounded-r-xl text-[#334155] mb-6">We&apos;re hoping to work with a few more B2B software companies that have a small marketing team and need help with technical content. Is there anyone you know who fits that description?</blockquote>
      <p className="text-[#475569] leading-relaxed mb-4">The client can now think of actual people. Compare that with &quot;Please send us any referrals,&quot; which could mean anyone.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Only name a type of business you&apos;d genuinely be happy to serve. If you don&apos;t want another client in a conflicting niche, leave that out. And consider confidentiality: a client may not want to introduce you to a direct competitor. Say so yourself if it&apos;s relevant.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A referral request email you can adapt</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: A quick question

Hi Ananya,

Thanks for your note about the new reporting format. I'm glad it's
helping your team.

I have a small request. We're looking to work with one or two more
B2B software companies that need help turning technical product
details into useful articles.

If someone comes to mind, would you be comfortable introducing us?
No problem at all if not. I've added a short note below that you
can forward if it helps.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Keep the email short and personal. If the client usually talks to you on calls, ask during the call and send the written version afterward.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Write a forwardable introduction for them</h3>
      <p className="text-[#475569] leading-relaxed mb-4">The forwardable note should sound like something your client could actually send. Use plain language.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi [Name],

I've been working with [Your name] at [Agency] on content for our
software. I thought of you because you mentioned your team needs
more technical articles.

Would you like me to introduce you two?

[Client name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Notice that this asks permission before sharing contact details. A double opt-in introduction respects both people. If your client prefers to introduce you directly on a group email, that&apos;s also okay. Give them the option and let them choose.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to write after someone introduces you</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Reply promptly, thank the person who made the introduction, and make the next step easy. Don&apos;t paste your full sales pitch into a thread with your client still copied.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi both,

Thanks for the introduction, Ananya.

Hi Rohan, Ananya mentioned that your team is looking for help with
technical articles. I'd be happy to hear what you're working on.
Would a 20-minute call on Tuesday or Wednesday suit you?

Ananya, feel free to drop off the thread from here.

Best,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the referred person doesn&apos;t reply, send one gentle follow-up after a few business days. Don&apos;t go back to your client and pressure them to chase their contact. They did you a favor already.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Treat the new prospect like any other buyer once the conversation starts. Ask about their needs and quote your normal terms. A referral doesn&apos;t mean you owe them a discount.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Do you need to offer referral incentives?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d begin without a formal reward program. A sincere thank-you is enough for most occasional referrals, and you avoid making the relationship feel transactional.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you do create a program, decide the rules before offering anything:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Question</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to decide</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">What earns a reward?</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">An introduction, a signed contract, or a paid first invoice</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">What is the reward?</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A fixed payment, account credit, or another benefit</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Who can receive it?</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Check whether the client&apos;s employer allows gifts or commissions</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">When is it paid?</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">After the referred client pays, for example</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Some employees can&apos;t accept personal payments from suppliers. An account credit to the company may be more appropriate, but ask rather than assume.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If a client publicly recommends your agency and receives something for it, disclosure matters. The FTC&apos;s <a href="https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Endorsement Guides questions and answers</a> say that a connection should be disclosed when it would affect how people evaluate an endorsement and they wouldn&apos;t expect it. This applies to testimonials on your website too. Get separate permission before publishing a client&apos;s words or logo.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Partner with agencies that serve the same customers</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Your clients aren&apos;t the only source of introductions. Businesses that serve the same customers without competing with you can also help.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For example, a web development agency in Surat might partner with a branding studio. The studio sometimes hears that a client needs a website after finishing its visual identity. The development agency meets clients whose branding needs work. Both can make useful introductions.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Start with a conversation about who each of you serves. Then wait for a genuine reason to introduce someone. I&apos;d avoid promising a fixed number of referrals every month before you know the quality of the other agency&apos;s work.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you end up delivering work for each other, write down responsibilities and who owns the client relationship. Our guide to <Link href="/blog/how-to-get-white-label-web-development-clients" className="text-[#0058be] font-medium hover:underline">getting white-label web development clients</Link> explains how that arrangement differs.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep a small referral tracker</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A spreadsheet is enough if you have only a handful of clients. Record the client, the date you asked, whether they made an introduction, and the outcome. Add a column for thanking the client so you don&apos;t forget.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Look at this sheet before monthly client meetings. Your <Link href="/blog/cold-email-reporting-for-agency-clients" className="text-[#0058be] font-medium hover:underline">client reporting process</Link> may already surface positive feedback, which can tell you when to ask. Keep the referral request out of the report itself, though.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Close the loop afterward. &quot;Thanks again for introducing me to Rohan. We&apos;ve started working together&quot; is a nice message to receive. Leave out private details unless the new client is happy for you to share them, and thank the person even if the introduction doesn&apos;t become a paid project.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pair referrals with your own outreach</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Referrals arrive irregularly. If you&apos;re new or moving into a different market, you&apos;ll also need to reach businesses that haven&apos;t heard of you. Use separate messages for warm introductions and <Link href="/blog/cold-email-templates-for-agencies" className="text-[#0058be] font-medium hover:underline">cold emails from your agency</Link>, and never imply that someone made a referral when they didn&apos;t.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Reach prospects outside your network</h2>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper helps agencies run cold email campaigns from their own inboxes to imported prospect lists. If you want to build a steadier outreach routine alongside client referrals, you can <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">start a 14-day free trial</a> with no card required.</p>
    </BlogLayout>
  );
}
