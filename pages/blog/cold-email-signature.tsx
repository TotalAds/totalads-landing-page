import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-signature")!;

export default function PostColdEmailSignature() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A cold email signature should tell the reader who you are, which company you represent and how to check that you&apos;re real. For most agency outreach, that&apos;s your name, role, company, website and a postal address, plus a clear opt-out line. Save the banners, quotes and long legal disclaimers for somewhere else.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email signature templates you can copy</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Start with plain text. Here&apos;s a signature for a hypothetical founder at a Pune web development agency:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Neha Kulkarni
Founder, Northlane Studio
northlanestudio.example
Office 12, FC Road, Pune, Maharashtra 411004, India

If you'd prefer no further emails from me, reply "stop".`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">The company and address are examples, so replace every line with your own details. Keep the signature consistent with the name on the sending account. If the From field says Neha and the signature says &quot;Alex, Growth Team&quot;, the recipient has to guess who they&apos;re talking to.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">When you&apos;re emailing on behalf of a client</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Agencies sometimes send from a client&apos;s domain. Make the relationship clear rather than pretending to be someone else.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Rohan Mehta
Partnerships, writing on behalf of Brightpath Software
brightpath.example
[Brightpath Software's valid postal address]

Reply "stop" and we won't send you further outreach.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only describe your role in a way the client has approved. If you&apos;re using the client&apos;s actual employee as the sender, that employee should know and agree.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A shorter follow-up signature</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Neha
Northlane Studio | northlanestudio.example
Office 12, FC Road, Pune, Maharashtra 411004, India
Reply "stop" to opt out.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">It&apos;s shorter, but the identification is still there. I&apos;d avoid cutting the signature down to just a first name, because people also read follow-ups on their own or forward them to colleagues.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Does a cold email need a postal address?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If the message is commercial and covered by the US CAN-SPAM Act, yes. The <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM compliance guide</a> says your message must include a valid physical postal address. It can be a street address, a USPS-registered post office box, or a private mailbox registered with a commercial mail receiving agency under US rules.</p>
      <p className="text-[#475569] leading-relaxed mb-4">The same guide says CAN-SPAM doesn&apos;t make an exception for business-to-business email. It also requires a clear way to opt out and accurate header information.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you work from home in India and don&apos;t want to publish your home address, look into a legitimate business mailing option before launching. Check that the option satisfies the rules for the countries you&apos;re emailing. Don&apos;t invent an office address or borrow a client&apos;s address without permission.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Other countries have their own requirements. For example, see our guides on <Link href="/blog/cold-email-uk-gdpr-pecr" className="text-[#0058be] font-medium hover:underline">cold email rules in the UK</Link> and <Link href="/blog/is-cold-email-legal-us-can-spam" className="text-[#0058be] font-medium hover:underline">CAN-SPAM for US cold email</Link>. This is practical guidance, not legal advice for a specific campaign.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What to cut from a professional email signature</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s an overloaded version, again hypothetical:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Neha Kulkarni | Founder & CEO | Award-winning growth expert
Northlane Studio
Call | WhatsApp | Book a meeting | Portfolio | Blog
[Large banner: Get 50% off this month!]
Follow us on Instagram, Facebook, LinkedIn, X and YouTube
"Success is a journey..."
Confidentiality notice: this email is intended only...`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Nothing here is necessarily disastrous. It&apos;s just a lot to put under a five-line email. And a confidentiality notice looks odd on a message you sent uninvited to a stranger.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Element</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">First cold email</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Why</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Real name and role</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Keep</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Identifies the sender</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Company and website</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Keep</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Lets the reader verify you</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Postal address</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Keep where required</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Supports legal compliance</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Opt-out line</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Keep</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Gives the reader an easy exit</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Phone number</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Optional</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Useful if you actually want calls</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Logo or banner</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Usually cut</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Adds visual weight and distraction</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Multiple social icons</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Usually cut</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Competes with your main request</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Booking link</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Optional</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Use it if booking is the email&apos;s goal</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Your email body already has a call to action. If you ask whether the prospect wants a quick audit, and then the signature offers a demo, a podcast and three social profiles, you&apos;ve given them too many directions. Pick one main action; our <Link href="/blog/cold-email-cta" className="text-[#0058be] font-medium hover:underline">cold email CTA guide</Link> has examples.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Plain text or HTML signature?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d use plain text for first contact. It matches the way most people write to a colleague, and it&apos;s predictable across email apps.</p>
      <p className="text-[#475569] leading-relaxed mb-4">An HTML signature can make sense for proposals and invoices, where the recipient already knows your business. If you do use one, keep the text readable without images. Some email clients block remote images by default.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Watch out for signature duplication, too. Your email provider may add its own signature while your outreach tool adds another. Send a test and see what actually arrives.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Set up and test your signature</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Write the signature in a plain-text editor first.</li><li>Confirm the sender&apos;s name, role and company with the person who&apos;ll appear in the email.</li><li>Add it wherever your sending setup generates signatures, whether that&apos;s the mailbox or the outreach tool.</li><li>Check the mailbox settings for automatic signatures that could be added twice.</li><li>Send tests to a Gmail address and an Outlook address you control.</li><li>Open both on your phone and on a desktop.</li><li>Click every link and confirm the website loads.</li><li>Reply to the test and make sure the reply goes to the right person.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Read the whole email on your phone. If the signature takes up more screen than the message, trim it.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Check the domain in your links</h3>
      <p className="text-[#475569] leading-relaxed mb-4">If you send from a separate outreach domain, linking to your main company website is normal. Just make sure the names are recognizably related. A recipient who sees <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">neha@meetnorthlane.example</code> and a link to an unrelated brand may hesitate.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also check that your sender domain can receive replies. A beautiful signature won&apos;t help if the address bounces when someone answers. Run the domain through our <Link href="/tools/email-deliverability-checker" className="text-[#0058be] font-medium hover:underline">email deliverability checker</Link> before starting.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep signatures consistent across the team</h2>
      <p className="text-[#475569] leading-relaxed mb-4">For an agency, write one approved signature format per client. Store the company name, website, postal address and opt-out wording in a shared document, and let each sender fill in their own name and role.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Review it whenever the client changes address, rebrands or ends the contract. Old signatures tend to survive in follow-up templates long after everyone has forgotten them.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When your copy and signature are ready, LeadSnipper can send personalized campaigns and automated follow-ups from your own inboxes. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Start a 14-day free trial</a> to test a campaign with your own accounts.</p>
    </BlogLayout>
  );
}
