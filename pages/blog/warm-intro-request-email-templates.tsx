import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("warm-intro-request-email-templates")!;

export default function PostWarmIntroRequestEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A warm intro request email asks a mutual contact to introduce you to a specific person. Explain why you want to meet that person, what they might get from the conversation and include a short note your contact can forward. Give your contact an easy way out, because they&apos;re putting their own reputation behind the introduction.</p>
      <p className="text-[#475569] leading-relaxed mb-4">The mutual contact is the person you&apos;re really writing to. Make their job easy.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When to ask for a warm introduction</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Ask someone who knows you well enough to vouch for you. A former colleague, a current client or a friend you&apos;ve worked with can do that. Someone you met once at a conference probably can&apos;t, and asking them puts them in an uncomfortable spot.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then think about the reason. Good reasons are specific: you want advice on entering a market, you share a supplier, or you believe you can solve a problem the other person has mentioned publicly. &quot;I&apos;d like to pick their brain&quot; is weak.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose you run an agency in Indore and want to speak with the head of marketing at a UK retailer. A former colleague now works with that retailer. Before writing, ask yourself whether your colleague actually knows the marketing head or just works in the same building.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Warm intro request email templates</h2>
      <p className="text-[#475569] leading-relaxed mb-4">All names and situations below are fictional.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Asking a former colleague</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Would you be open to introducing me to [Name]?

Hi Vikram,

I saw that you're working with [Company] these days. I hope the new role is going well.

Would you happen to know [Name], their head of marketing? We're helping UK retailers improve product pages for mobile shoppers, and I noticed [Company] recently launched a new online collection.

If you know them well and think a conversation would be useful, would you mind introducing us? I've added a short blurb below. Completely fine if you'd rather not.

Thanks,
[Your name]

---
[Your name] runs [Agency], a web design team in Indore. They're interested in how [Company] approaches mobile product pages and have a few observations to share about the new collection. No worries if you're busy.
---`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t exaggerate in the blurb. Your contact has to send it under their name.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A forwardable introduction email blurb</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Sometimes the whole email can be just a few lines plus the blurb:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Intro to [Name]?

Hi Anita,

Do you know [Name] at [Company]? I'd value her advice on hiring a support lead in Dubai. If you're comfortable connecting us, feel free to forward the note below.

---
Hi [Name],

[Your name] is the founder of [Company], which is opening its first customer support team in Dubai. She read your article on training multilingual support staff and would like to ask two or three questions about how you structured hiring. She's happy to keep it to email if that's easier than a call.
---`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Writing &quot;feel free to forward&quot; saves your contact from composing anything. Keep the forwarded part under about 80 words.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Asking a client for an introduction to another team</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Speaking with your customer success team

Hi Ben,

During yesterday's review, you mentioned that the customer success team is dealing with the same onboarding issue from a different angle.

Would it make sense to include their lead, [Name], in our next discussion? If so, could you introduce me, or add her to the existing email thread?

I don't want to go around you, so I'll wait to hear what you prefer.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Within an existing account, check with your main contact first. Going directly to their colleague can make your contact feel bypassed.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Asking for an introduction to a potential partner</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Do you know anyone at [Organization]?

Hi Farah,

We're planning a workshop for small exporters in India who sell to the UAE. I remember you mentioned knowing people at [Organization], which supports exporters.

Is there someone there you think would be interested in co-hosting or sharing the event with their members? If you have one person in mind, I'd be grateful for an introduction.

If not, no problem at all.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Use this less specific version only when you genuinely don&apos;t know the right person. Asking your contact to search their entire network is a bigger favor.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Following up after the introduction is made</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Introduction: [Your name] and [Name]

Hi [Name],

Thanks, [Mutual contact], for connecting us. Moving [Mutual contact] to bcc so we don't fill their inbox.

Hi [Name], good to meet you. As [Mutual contact] mentioned, I work on mobile product pages for retailers. I had a quick question about the size filter on your new collection: is that something your team reviews internally?

If it's easier, I'm also happy to send over the notes I made.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Reply promptly, thank the connector and take over the conversation. Only move the connector to bcc if it&apos;s appropriate; for a sensitive conversation, leaving everyone as they are may be simpler.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Use a double opt-in introduction</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A double opt-in introduction means the mutual contact checks with the other person before sharing contact details or connecting you. You can make this easy by telling your contact that you&apos;re happy for them to ask first.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This matters for privacy as well as manners. The UK&apos;s <a href="https://www.ico.org.uk/for-the-public/what-is-personal-information/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">ICO explains that personal data</a> includes information relating to an identifiable person, such as names and email addresses. Don&apos;t pressure a contact to give you someone&apos;s address.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s how the steps usually go:</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Step</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Who writes</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What happens</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">1</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ask the mutual contact and include a forwardable blurb</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">2</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Mutual contact</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Checks whether the other person wants the introduction</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">3</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Mutual contact</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Connects both of you if the answer is yes</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">4</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Thank them and continue the conversation</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What if your contact doesn&apos;t reply?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Wait a week or so. If you still need the introduction, one gentle reminder is enough.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Hi Vikram,

Just checking if you saw my note about [Name]. If it's not convenient, please don't worry about it.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If they decline or stay silent, don&apos;t keep pushing. You can still send the other person a regular cold email, but don&apos;t imply that your mutual contact recommended you. And don&apos;t write &quot;Vikram told me to contact you&quot; if he didn&apos;t.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Warm intro or cold email?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d ask for an introduction when the relationship is real and the person is hard to reach otherwise. For a large list of prospects, asking your network to introduce you to each one would burn through your goodwill quickly.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Situation</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Better approach</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A close contact knows the person well</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Request a warm intro</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You share only a loose connection</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Send a thoughtful cold email</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">You need to reach many similar companies</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Run a targeted cold email campaign</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your contact declined</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Cold email without mentioning them</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">If you do go direct, our comparison of <Link href="/blog/cold-email-vs-linkedin-outreach-agencies" className="text-[#0058be] font-medium hover:underline">cold email and LinkedIn outreach</Link> can help you choose a channel.</p>
      <p className="text-[#475569] leading-relaxed mb-4">When your agency runs direct outreach alongside introductions, keep introduced contacts out of automated sequences and handle them personally. <Link href="/" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> gives you a unified inbox for campaign replies, so it&apos;s easier to see who has already responded. Take a look at our <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing</Link> if you&apos;re considering it for your team.</p>
    </BlogLayout>
  );
}
