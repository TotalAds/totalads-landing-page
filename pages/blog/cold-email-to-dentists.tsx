import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-dentists")!;

export default function PostColdEmailToDentists() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To send a cold email to dentists, contact the practice owner or the practice manager about a specific part of the new-patient experience, such as online booking or the page for one treatment. Skip the general front desk address unless you have no other option. That inbox is usually full of patient messages, insurance questions and supplier mail.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Dental practices also have a trust problem that a web shop selling to another web shop doesn&apos;t. You&apos;re asking a healthcare business to let an outsider touch its public reputation. Your email has to sound like someone who understands that.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Owner, practice manager or dental group?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Say a Pune web agency wants to redesign booking pages for clinics in Texas. Before writing anything, it should work out who owns each clinic.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Practice</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Likely contact</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What they care about</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Single-location independent clinic</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Dentist-owner</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Filling appointment slots, making the phone less busy</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Clinic with several associate dentists</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Practice manager</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Day-to-day workflow, fitting a tool into existing software</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Dental service organisation (DSO)</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Regional marketing or operations lead</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Keeping many locations consistent</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">A DSO can take much longer to buy, and your contact may need approval from head office. If you&apos;re a small agency, I&apos;d start with independent clinics and small groups. You&apos;ll get a clearer answer either way.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Practice managers deserve more credit than they get. The dentist may own the business, but the manager is the one who&apos;ll sit through the implementation. If you write only to the dentist, don&apos;t be surprised when they forward you to the manager.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check the new-patient journey yourself</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s what I&apos;d check first on a dental clinic&apos;s website:</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Find the new-patient page and see whether it explains insurance, payment or first-visit steps.</li><li>Press the main booking button. Note whether it opens a booking system, calls the clinic or shows an error.</li><li>Look up one treatment the clinic advertises, such as Invisalign or dental implants, and read that page.</li><li>Compare the address and opening hours on the website with the clinic&apos;s public business listing.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t submit a fake appointment request. It wastes the staff&apos;s time and makes a bad first impression if you later admit you did it. Stopping at the public pages tells you enough.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also, look at whether the clinic is accepting new patients. Some practices say they&apos;re full or aren&apos;t taking new patients. Pitching patient acquisition to those clinics is a waste. You could offer something else, but I&apos;d usually just remove them.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to dentists: two templates</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template for an independent clinic owner</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: New patient booking at {{practice}}

Hi Dr {{last_name}},

I tried the "Book an appointment" button on {{practice}}'s website from my phone. It opens your contact page, and the actual booking link is further down the page.

I run a small web team that fixes booking and new-patient pages for independent dental practices. I can send you a one-page mockup showing a shorter route to your existing booking system.

Want me to send it over?

{{sender_name}}
{{agency}}
{{postal_address}}
If this isn't relevant, reply "stop" and I won't write again.`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Use &quot;Dr&quot; only when you&apos;re writing to the dentist. If the practice manager is Sam Rivera, just write &quot;Hi Sam.&quot;</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Template for a dental group marketing lead</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Implant pages across your clinics

Hi {{first_name}},

I compared the dental implant pages for {{practice}}'s {{location_one}} and {{location_two}} locations. The first page lists the consultation steps, while the second goes straight to a general contact form.

We update location and treatment pages for multi-site practices, using one approved template so each clinic can still show its own hours and team.

Is aligning these pages something your team handles in-house?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">That last question is deliberately easy. Even if they do everything in-house, you might learn who does it. If you&apos;re unsure about the closing line, these <Link href="/blog/cold-email-cta" className="text-[#0058be] font-medium hover:underline">cold email CTA examples</Link> give you other ways to ask.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Be careful with reviews and patient data</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Review requests are a common agency offer, and it&apos;s easy to pitch them badly. Don&apos;t suggest rewards for positive reviews or filtering out unhappy patients. Google&apos;s <a href="https://support.google.com/business/answer/3474122?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Business Profile review guidance</a> explains how to ask customers for reviews and points to its rules against offering incentives.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d never quote a patient&apos;s review in a cold email to embarrass a clinic. &quot;I saw a patient complained about your receptionist&quot; is a quick way to get deleted.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the conversation turns into actual work, ask early whether you&apos;ll handle any patient information. In the US, the Department of Health and Human Services describes when vendors become <a href="https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">HIPAA business associates</a>. You don&apos;t need to claim HIPAA compliance in the first email. If you make that claim, you should be ready to back it up.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For an Indian agency writing to a US clinic, it&apos;ll come up anyway. Prepare a short answer about where your team works, what access you need and what you won&apos;t touch.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When should dental office email outreach arrive?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Dental staff are treating patients during clinic hours. I&apos;d send during the practice&apos;s local weekday morning or early afternoon and leave it at that. There&apos;s no magic hour here. The owner might read email after the last appointment.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Check the clinic&apos;s closing days, especially around public holidays. And if a clinic has a Saturday schedule, that doesn&apos;t mean the owner wants sales emails on Saturday.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">What if the front desk replies?</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Treat that reply as a real conversation. If they say &quot;please send this to our manager at this address,&quot; thank them and write to the manager, mentioning who referred you. If they say the practice doesn&apos;t accept vendor emails, remove the practice from your list.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t argue with the front desk. They&apos;re protecting the team&apos;s time, which is part of their job.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A follow-up can be very short:</p>
      <p className="text-[#475569] leading-relaxed mb-4">Hi Dr &#123;&#123;last_name&#125;&#125;, following up on the booking button I mentioned. I can still send the mockup if it&apos;d help. If someone else looks after the website, could you point me to them?</p>
      <p className="text-[#475569] leading-relaxed mb-4">Keep your <Link href="/blog/cold-email-follow-up-sequence" className="text-[#0058be] font-medium hover:underline">follow-up sequence</Link> to a couple of notes spaced across a few weeks. Dental practices don&apos;t change vendors every week, so pushing harder rarely helps.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Before this campaign goes out</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Separate independent clinics from DSOs.</li><li>Remove clinics that aren&apos;t accepting new patients if you&apos;re selling acquisition.</li><li>Confirm each title, especially Dr versus practice manager.</li><li>Test every button you plan to mention once more on the day you send.</li><li>Keep patient details out of your prospect notes.</li><li>Add your postal address and opt-out line.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re sending from India to clinics across several US states, LeadSnipper can schedule each email in the recipient&apos;s timezone from your own Google Workspace or Microsoft 365 inbox. See the <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing and trial details</Link> if you want to run a small dental campaign first.</p>
    </BlogLayout>
  );
}
