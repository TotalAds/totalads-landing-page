import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("podcast-guest-pitch-email-templates")!;

export default function PostPodcastGuestPitchEmailTemplates() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">A podcast guest pitch email should propose a specific episode topic for that show&apos;s listeners and explain why you&apos;re able to talk about it. Mention an episode or theme you actually listened to, add a short bio and make it easy for the host to say yes. Don&apos;t send a general introduction asking to share your story.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Hosts plan episodes. The more your email looks like a finished episode idea, the less work they have to do.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Do a little homework before pitching</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Listen to at least one recent episode and scan the titles of several others. You&apos;re checking whether the show interviews outside guests, who the audience is and whether your topic has already been covered.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Then find the booking instructions. Many podcasts link to a guest form in their show notes. If there&apos;s a form, use it instead of emailing the host separately.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose you run a web development agency in Pune and want to appear on a podcast for independent restaurant owners in the US. &quot;How my agency grew&quot; is about you. &quot;What a restaurant website should do when someone opens the menu on their phone&quot; is about the listeners. Pitch the second one.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Podcast guest pitch email templates</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The names and shows here are made up. Use only your own real experience and credentials.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Pitching a show for the first time</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Episode idea: fixing restaurant menus on mobile

Hi Chris,

I listened to your episode with Maria Lopez about reducing takeaway costs. You both talked about how much restaurants pay delivery apps, which connects to something I see on restaurant websites.

I'd like to propose an episode called "Getting more direct orders from your restaurant's own website." I could cover:
- Why customers struggle to read menus on their phones
- Which ordering features a small restaurant actually needs
- How to test the ordering process without hiring a developer

I run [Agency], where we build websites for independent restaurants. Here's a short video of me talking about this topic: [URL]

Would this suit your listeners?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">A speaker reel is useful if you have one. If you don&apos;t, leave that line out rather than linking to a sales page.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">How to pitch yourself as a podcast guest with no experience</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: First-time guest pitch: hiring your first overseas developer

Hi Amanda,

I listen to your podcast for founders who are hiring their first remote team members. I manage a remote development team in Kochi, and I've trained developers who work with clients in the UK.

I haven't been on a podcast before, but this is a topic I deal with every week. I could walk listeners through a practical trial task for assessing a developer and the handover notes we use at the end of each day.

Would you be open to a more detailed outline? I can also record a two-minute audio sample if that helps.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Being honest about having no podcast experience is better than bluffing.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Pitching through a mutual contact</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: [Mutual contact] suggested I contact you

Hi David,

[Mutual contact] mentioned that you're looking for guests who can discuss e-commerce returns and suggested I reach out.

I work with online stores in the UAE on their returns and exchange pages. One episode idea is "What to put on a returns page so customers ask fewer questions." I'd bring anonymized examples of confusing wording and show how I'd rewrite them.

Would this fit an upcoming episode?

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Ask the mutual contact before using their name. They shouldn&apos;t hear about it from the host first.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">A timely episode pitch</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Ramadan shopping: preparing online stores

Hi Noura,

With Ramadan approaching, your listeners who run online stores might find an episode on preparing their websites useful.

I could discuss delivery cut-off messages, customer support hours and what to check on mobile before traffic picks up. We'd need to record by [date] for the episode to go out in time, so I understand if your schedule is already full.

Here's a related article I wrote: [URL]

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Check the actual dates for the year you&apos;re pitching. Add the timing to your own calendar too.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Pitching a client or colleague as a guest</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Guest suggestion: [Name] on accessible clinic websites

Hi Rebecca,

I work with [Name], a designer who audits healthcare websites for accessibility. Given your recent episodes on patient communication, I think she'd be a good guest for [Podcast].

A possible episode is "Helping older patients book appointments online." She'd explain how she tests booking forms and which fixes clinics can make first.

[Name]'s bio and previous talk: [URL]. I've copied her here so she can answer directly if you're interested.

[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Get the person&apos;s approval before you copy them in.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What should a podcast pitch include?</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Part</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to write</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Subject</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The proposed episode topic</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Connection</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A specific reason you&apos;re contacting this show</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Episode idea</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A few things listeners will learn</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Credibility</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A sentence about your relevant experience</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Proof</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">One link to audio, video or writing, if available</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ask</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A simple question about whether the topic fits</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Around 150 words will usually do. Hosts don&apos;t need your full career history.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Why podcast pitches get ignored</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The obvious one is sending the same email everywhere and forgetting to change the show&apos;s name. Double-check the podcast title, host name and episode reference before every send.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Another is pitching what amounts to a sales presentation. If every topic ends with your product, the host will expect to spend the recording managing you.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Some pitches also make it obvious the sender hasn&apos;t listened. Complimenting a solo show on its great interviews won&apos;t help.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If a show sells sponsored appearances, keep that arrangement separate from an editorial pitch and be transparent about it. For US audiences, the <a href="https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">FTC&apos;s endorsement guidance</a> explains when connections between advertisers and endorsers should be disclosed.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Following up and preparing for the recording</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Podcast teams often book weeks ahead. Wait seven to ten days, then send one short follow-up:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Re: Episode idea: fixing restaurant menus on mobile

Hi Chris,

I wanted to check if the restaurant ordering topic would be useful for your show. If you've already covered something similar, I could also talk about how restaurants handle online reservations.

Thanks,
[Your name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If they book you, ask about recording software, time zone, episode length and anything they want you to avoid. Test your microphone and headphones beforehand. If you&apos;re recording from India with a host in the US, put both time zones in your calendar entry.</p>
      <p className="text-[#475569] leading-relaxed mb-4">After the episode is published, thank the host and share it. You can use that recording as a sample in future pitches.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re using podcasts to build credibility for a new agency, read our guide on <Link href="/blog/get-clients-for-new-agency-without-case-studies" className="text-[#0058be] font-medium hover:underline">getting clients without case studies</Link>. The advice on <Link href="/blog/cold-email-subject-lines" className="text-[#0058be] font-medium hover:underline">cold email subject lines</Link> also applies when you&apos;re naming the episode in your subject.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d write podcast pitches one by one. When your agency also runs broader client outreach, <Link href="/" className="text-[#0058be] font-medium hover:underline">LeadSnipper</Link> can manage those campaigns from your existing mailboxes, with buyer-timezone scheduling and a unified inbox. There&apos;s a <a href="https://app.leadsnipper.com/signup?product=leadsnipper" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">14-day free trial</a> if you&apos;d like to see how it works.</p>
    </BlogLayout>
  );
}
