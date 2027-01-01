import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-logistics-companies")!;

export default function PostColdEmailToLogisticsCompanies() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">When writing a cold email to logistics companies, first identify what kind of logistics business it is, then pitch one specific lane, warehouse service or operational problem. A freight broker needs shippers. A third-party logistics warehouse needs brands that require storage and fulfilment. Their daily headaches overlap less than the word &quot;logistics&quot; suggests.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Logistics inboxes also receive a lot of urgent operational mail: delayed trucks, customs documents, missed pickups. Your subject line should never pretend to be one of those. &quot;Updated delivery schedule&quot; might get opened, but it&apos;ll annoy the person who opens it, and a misleading subject can break email marketing rules.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Separate the types before you write anything</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Business type</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What it sells</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Who to contact</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Freight forwarder</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Moving goods internationally, often by air or sea</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Commercial director or regional sales manager</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Freight broker</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Matching shippers with carriers</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Head of sales or business development</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">3PL and fulfilment warehouse</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Storage, picking, packing and shipping</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Director of business development or general manager</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Trucking carrier</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Transport capacity on certain routes</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner, fleet manager or recruiting manager</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Last-mile delivery company</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Local delivery for retailers and consumers</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Commercial manager or operations head</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">A single company may do several of these. Read its services page and decide which part matches your offer.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Imagine a Kochi web agency that builds websites for B2B companies. It finds a New Jersey fulfilment warehouse serving ecommerce brands. The warehouse site lists storage, returns and kitting, but doesn&apos;t say which ecommerce platforms it connects to. That&apos;s a reasonable point for an email.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Now imagine the same agency writing to a trucking company that wants more drivers. The warehouse pitch would make no sense there.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Find the lane, the cargo or the customer</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Logistics companies are often specialised, even when their homepage says &quot;end-to-end solutions.&quot; Look at service pages, location pages and news posts for clues.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Trade lanes, such as India to the UAE or Asia to the US West Coast.</li><li>Cargo types, such as temperature-controlled food, pharmaceuticals or oversized equipment.</li><li>Warehouse locations near ports, airports or major cities.</li><li>Customer types, such as subscription brands or industrial distributors.</li><li>Certifications or handling capabilities stated by the company.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Pick one and write about it. If you can&apos;t find any specialisation, don&apos;t invent one. Use a simpler observation about the website or the way customers request a quote.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to logistics companies: templates for agencies</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For a fulfilment warehouse</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Integration details on your fulfilment page

Hi {{first_name}},

I was reading about {{company}}'s {{city}} warehouse. The page covers storage, pick and pack, and returns. I couldn't find which online store platforms your team connects with.

We build service pages for 3PL companies. A short integrations section, with a link to your quote form, would help ecommerce brands check whether they fit before calling you.

Can I send over a draft of that section?

{{sender_name}}
{{agency}}
{{postal_address}}
Reply "stop" and I'll remove your address.`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For a freight forwarder</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {{origin}} to {{destination}} shipments

Hi {{first_name}},

Saw that {{company}} handles {{cargo_type}} freight from {{origin}} to {{destination}}. Your page for that route explains the service but doesn't list the documents a first-time shipper should prepare.

I write content for logistics companies. I'd suggest a short guide covering the commercial invoice, packing list and the customs paperwork your team usually asks for, reviewed by your operations staff.

Would a sample outline help?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Have the prospect&apos;s team review any customs content before it&apos;s published. You shouldn&apos;t present yourself as the authority on a route&apos;s import rules.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For a carrier hiring drivers</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Driver applications at {{company}}

Hi {{first_name}},

I opened the driver jobs page for {{company}} on my phone. The application asks for quite a lot before showing routes or home-time details.

We make careers pages for transport companies. Putting the route type, schedule and licence requirements above a shorter first form could make it easier for drivers to decide.

Is driver recruitment something you're working on this quarter?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Check that a US company is who it says it is</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re contacting US freight brokers or carriers, the FMCSA provides <a href="https://www.fmcsa.dot.gov/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">company registration and safety information</a> that can help you confirm the type of operation. This is optional research. I&apos;d use it when a website is vague or when two companies have similar names.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t mention accident records or safety data in a sales email to shame a company. Even if the information is public, it&apos;s a poor start to a business relationship.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Dealing with urgent replies and shared inboxes</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Logistics teams often share mailboxes between shifts. If someone replies from a different address than the one you emailed, read the message before deciding what to do. It may be a colleague who was forwarded your note.</p>
      <p className="text-[#475569] leading-relaxed mb-4">And if the reply is &quot;please call dispatch,&quot; don&apos;t assume dispatch wants a sales pitch. Clarify politely or ask for the commercial contact.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A few situations to handle separately:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>An out-of-office reply that names a colleague for urgent shipments. Don&apos;t forward your sales pitch to that colleague as if it were urgent.</li><li>A reply saying the company isn&apos;t taking new customers in a region. Remove that company or record the region restriction.</li><li>A request to speak next quarter, when contracts may renew. Note the date and the reason.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">There&apos;s more on sorting replies in this guide to <Link href="/blog/cold-email-unified-inbox-reply-handling" className="text-[#0058be] font-medium hover:underline">handling cold email replies</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep subject lines honest</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The FTC&apos;s <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">CAN-SPAM compliance guide</a> says subject lines must accurately reflect the message, and the law applies to commercial email generally, including B2B. That&apos;s especially relevant here because fake shipment subjects are tempting.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use a subject that describes your actual topic: &quot;Driver applications at &#123;&#123;company&#125;&#125;&quot; or &quot;Your &#123;&#123;city&#125;&#125; fulfilment page.&quot; For more examples, see <Link href="/blog/cold-email-subject-lines" className="text-[#0058be] font-medium hover:underline">cold email subject lines</Link>.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Timing and follow-ups</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Logistics doesn&apos;t stop on Friday evening everywhere, but that doesn&apos;t mean you should email at all hours. Send during normal office hours in the recipient&apos;s location. Warehouse and transport teams may be under pressure during peak retail seasons, so a proposal to change systems is better sent before or after those peaks.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For a follow-up, add a small related idea instead of repeating the first email.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Hi &#123;&#123;first_name&#125;&#125;, another thing I noticed: your returns service is listed only in the footer. If returns are a big part of what brands ask you about, it might deserve its own section on the fulfilment page. I can include that in the draft too.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Two follow-ups are enough for me in this industry. If the company has long contracts with its current agency, ask whether there&apos;s a sensible time to reconnect.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Before you launch</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Each prospect is tagged as a forwarder, broker, 3PL, carrier or last-mile company.</li><li>The email refers to a real lane, facility or service.</li><li>No subject line resembles a shipment alert or invoice.</li><li>The recipient is responsible for commercial work, operations or hiring, as appropriate.</li><li>You haven&apos;t claimed expertise in customs or transport regulations.</li><li>Shared mailboxes and duplicate contacts are removed.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re running separate campaigns for several logistics segments, LeadSnipper can keep them in client workspaces and collect replies in one unified inbox. See <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">LeadSnipper pricing</Link> for the available plans.</p>
    </BlogLayout>
  );
}
