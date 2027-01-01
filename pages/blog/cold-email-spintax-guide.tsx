import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-spintax-guide")!;

export default function PostColdEmailSpintaxGuide() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A badly written spintax template can turn one polished cold email into hundreds of embarrassing ones. Spintax lets you write several interchangeable phrases into one template, and your sending tool picks one option from each group for every message. Use it for natural variation, and check that every possible version is accurate and grammatical.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s the trap. In the editor, your template looks clever; in a prospect&apos;s inbox, one unlucky combination can read like nonsense. So before anyone else sees it, let&apos;s check every version.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How spintax syntax works</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A common format puts the alternatives inside curly braces and separates them with vertical bars.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Example:</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`{Hi|Hello|Hey} [First name],`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">That one group can produce three greetings: &quot;Hi [First name],&quot;, &quot;Hello [First name],&quot; or &quot;Hey [First name],&quot;. Brackets in this article mark ordinary merge fields that you replace or map to prospect data.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Syntax differs between tools. Before pasting anything into a live campaign, check which characters your editor recognizes and generate a preview.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Spintax vs personalization vs separate variants</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Technique</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What changes</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Example</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Best used for</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Spintax</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Wording</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Choose between &quot;Best,&quot; and &quot;Thanks,&quot;</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Small, equivalent variations</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Personalization</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Recipient details</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Insert the recipient&apos;s company and city</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Making the email relevant</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Separate email variants</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The whole message or angle</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One version offers notes; another asks a question</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Comparing different approaches</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">One early warning: don&apos;t swap sentence fragments that need different endings. &quot;Would it help if&quot;, &quot;Shall I send&quot; and &quot;Want me to send&quot; can&apos;t all be followed by the same words. Swap complete sentences or phrases with identical grammar instead.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to write spintax step by step</h2>
      <p className="text-[#475569] leading-relaxed mb-4">For a small campaign, spintax with lots of nested options is overkill. I&apos;d use a couple of simple variations and spend the saved time improving the offer.</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Write one good email without spintax.</strong> If the original is weak, variations will only multiply the weak copy.</li><li><strong className="text-[#1e293b]">Mark phrases that have natural equivalents.</strong> Greetings, transitions, offers and sign-offs are good candidates.</li><li><strong className="text-[#1e293b]">Add two or three alternatives per group.</strong> Start small so you can review every combination.</li><li><strong className="text-[#1e293b]">Substitute each alternative into the full sentence.</strong> Read every result aloud.</li><li><strong className="text-[#1e293b]">Leave facts, offers and legal details unchanged.</strong> Prices, promises, names and opt-out instructions should mean exactly the same thing in every message.</li><li><strong className="text-[#1e293b]">Preview and test.</strong> Send a few rendered messages to inboxes you control.</li></ol>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Example phrase bank you can copy</h3>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Greetings</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`{Hi|Hello} [First name],`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Transitions between research and your offer</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`{I'm writing because|The reason I'm reaching out is that|I wanted to get in touch because} our studio designs booking pages for independent clinics.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Interest-based closing questions</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`{Would you like me to send the notes?|Shall I email you the notes?|Can I send those notes over?}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Sign-offs</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`{Best,|Thanks,|Regards,}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4"><strong className="text-[#1e293b]">Subject lines</strong></p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {[Company]'s booking page|A note on [Company]'s booking page|Booking page idea for [Company]}`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A complete spintax cold email example</h2>
      <p className="text-[#475569] leading-relaxed mb-4">All details in this example are illustrative. Change the observation to match the actual recipient.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {Your online booking page|A note on your booking page}

{Hi|Hello} [First name],

{I was looking at|I came across} [Company]'s booking page for your
[City] clinic. On my phone, I had to scroll past the main banner
before I could see the appointment button.

{I'm with|I work at} [Agency], a web design studio.
{We help clinics simplify their booking pages.|Our team redesigns booking pages for clinics.}

{Would you like me to send a quick sketch?|Shall I send over a quick sketch?}

{Best,|Thanks,}
[Your name]
[Agency]
[Postal address]

Reply "unsubscribe" if you don't want further emails from me.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Count the groups: there are seven groups with two options each. Multiplying them gives 2 × 2 × 2 × 2 × 2 × 2 × 2 = 128 combinations. That&apos;s a lot of versions to read, which is why you should use fewer groups and review each group in isolation first.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">One rendered version of the example</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: A note on your booking page

Hello Maya,

I came across Northside Dental's booking page for your
Austin clinic. On my phone, I had to scroll past the main banner
before I could see the appointment button.

I work at Example Studio, a web design studio.
Our team redesigns booking pages for clinics.

Shall I send over a quick sketch?

Thanks,
Arjun
Example Studio
[Postal address]

Reply "unsubscribe" if you don't want further emails from me.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Northside Dental, Maya and Arjun are fictional names used only for this example.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Mistakes that break spintax</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Broken example</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What goes wrong</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Fixed example</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I &#123;saw / looking at&#125; your site.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Mismatched grammar</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">I &#123;saw / visited&#125; your site.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Here&apos;s a &#123;free audit / offer&#125;.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Unclear wording</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Here&apos;s &#123;a free audit / a complimentary audit&#125;.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">We can &#123;organize / organise&#125; your pages.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Mixed US and UK spelling</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Keep one regional spelling throughout.</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&#123;As we discussed / Following our call&#125;, here&apos;s my idea.</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Invents previous contact</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&#123;I wanted to share this / I&apos;m sharing this&#125; because...</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&#123;Hi / nothing / Hello&#125; Maya</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">An empty option leaves a blank greeting</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">&#123;Hi / Hello&#125; Maya</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">For readability, the slashes in this table stand for the vertical bars used in actual spintax.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also watch for nesting. Some editors support one spintax group inside another, and others output the braces as literal text. Unless you&apos;ve confirmed support, keep every group separate.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep the message honest and consistent</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Varying phrasing doesn&apos;t change the rules that apply to commercial email. <a href="https://support.google.com/a/answer/81126?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s email sender guidelines</a> say message headers and content should be accurate and not misleading. The <a href="https://ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s CAN-SPAM guide</a> also requires commercial messages to give recipients a clear way to opt out. Keep your sender identity and unsubscribe wording stable across all variations.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re sending a larger campaign, read our guide to <Link href="/blog/how-to-send-cold-emails-at-scale-without-getting-blacklisted" className="text-[#0058be] font-medium hover:underline">sending cold emails at scale</Link> and check <Link href="/blog/how-many-emails-per-day-cold-outreach" className="text-[#0058be] font-medium hover:underline">how many cold emails to send per day</Link>. Both decisions matter independently of wording.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Pre-send spintax checklist</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Every option in a group preserves the meaning.</li><li>Every option fits the surrounding grammar and punctuation.</li><li>No variation claims you did something you didn&apos;t do.</li><li>Tone and regional spelling stay consistent within each message.</li><li>The core offer is identical, so campaign results remain interpretable.</li><li>Previews contain no leftover braces, bars or empty merge fields.</li><li>Follow-ups still make sense whichever variation the first email used.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">You can check the technical side with our <Link href="/blog/cold-email-deliverability-checklist" className="text-[#0058be] font-medium hover:underline">cold email deliverability checklist</Link>. If you want to compare different offers rather than different phrasings, use separate campaigns or clearly separated versions and review your <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">cold email software</Link> options.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper supports spintax and personalization for campaigns sent from your agency&apos;s own inboxes, along with automated follow-ups and campaign analytics. <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Try LeadSnipper free for 14 days</a>, with no card required.</p>
    </BlogLayout>
  );
}
