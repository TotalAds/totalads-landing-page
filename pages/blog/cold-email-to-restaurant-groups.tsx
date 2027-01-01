import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-to-restaurant-groups")!;

export default function PostColdEmailToRestaurantGroups() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Send a cold email to restaurant groups through the head office: the owner, founder, marketing director or operations director. Avoid the reservation and delivery inboxes at individual branches. Your best opening is usually something public that differs across locations, like an outdated menu, a confusing booking link or a private dining page that&apos;s hard to find.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Restaurants and hotels run on service hours. A manager who&apos;s dealing with a dinner rush won&apos;t read a proposal, and the person answering the branch phone probably can&apos;t hire an agency anyway.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Head office or individual venue?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">This depends on how the group is organised. Some groups run every restaurant under one brand. Others own several unrelated concepts, with a central finance team and separate managers at each venue.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Hospitality business</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Likely decision-maker</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Useful angle</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Independent restaurant with a few branches</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Owner or founder</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Menus, direct reservations, local listings</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Multi-brand restaurant group</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Marketing director</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Brand consistency, new openings, events</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Boutique hotel group</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Commercial or ecommerce director</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Direct bookings, room and package pages</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Franchised food business</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Franchise owner or approved marketing lead</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Local campaigns within brand rules</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Franchises need extra care. A franchisee may not be allowed to change the website or run ads outside an approved system. Ask about that before proposing a redesign.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Browse like a guest</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Here&apos;s a hypothetical example. A Delhi social media agency wants to pitch restaurant groups in Dubai. It opens the website of a group with four restaurants and checks each menu. Two menus are web pages, one is a large PDF, and one link returns an error.</p>
      <p className="text-[#475569] leading-relaxed mb-4">That&apos;s a perfectly good email. It&apos;s specific, easy to verify and annoying for real customers.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Other things you can check without contacting the business:</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Whether each location page shows current opening hours and a working reservation link.</li><li>Whether private dining, catering or corporate event enquiries have their own page.</li><li>Whether a hotel explains the benefits of booking directly versus through another site.</li><li>Whether the same business information appears on the website and the public Google listing.</li><li>Whether photos of a newly opened location are actually from that location.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t make a fake reservation to test their confirmation emails. Cancel it or not, you&apos;ve still taken a table someone else could have used.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Cold email to restaurant groups: templates</h2>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For the founder or marketing director</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Menus on {{group}}'s website

Hi {{first_name}},

I was looking through {{group}}'s restaurants and tried to open the menu for {{venue}}. On my phone, the {{venue}} menu link didn't load, while the other locations opened fine.

We maintain websites for restaurant groups, with menus each team can update by location. I can send you a screenshot and a quick example of how that menu could look as a regular web page.

Should I send it?

{{sender_name}}
{{agency}}
{{postal_address}}
If you don't want further emails, reply "stop".`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Check the link again right before sending. A broken menu is the kind of thing someone may fix the same afternoon.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For private events</h3>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Private dining enquiries at {{venue}}

Hi {{first_name}},

{{venue}} looks like it hosts private dinners, but I had to search the main {{group}} site to find how to enquire. I found the details near the bottom of the about page.

Our team creates event and private dining pages for hospitality groups. I'd put capacity, sample menus and an enquiry form on one page for each venue that offers it.

Is anyone on your team looking after private events marketing?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">For a hotel commercial director</h3>
      <p className="text-[#475569] leading-relaxed mb-4">A hotel email should be a little different, because the booking decision often involves packages, dates and room types.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: {{hotel}} weekday packages

Hi {{first_name}},

I noticed {{hotel}} offers a weekday package that includes breakfast and late checkout. The package is listed on the offers page, but I couldn't find it from the room pages.

We work on direct-booking pages for independent hotels. I'd suggest linking the package from the room types it applies to, with the conditions written in plain language.

Would you like a mockup of that section?

{{sender_name}}
{{agency}}
{{postal_address}}`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When to send, given service hours</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d send during the recipient&apos;s local morning on a weekday, preferably early in the week. Avoid Friday and Saturday evenings. That&apos;s my preference, not a proven rule, and it changes with the country. In the UAE, for instance, check the working week and public holidays rather than assuming every business follows the same calendar.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also consider Ramadan for prospects in Muslim-majority markets, and major tourist seasons for hotels. A beach resort going into its busiest months may postpone website work. A city hotel may be quieter at a different time.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you&apos;re writing from India to hospitality businesses in Dubai or Abu Dhabi, the guide to <Link href="/blog/cold-email-uae-clients-from-india" className="text-[#0058be] font-medium hover:underline">cold emailing UAE clients</Link> covers local timing and context in more detail.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Reviews, food photos and allergen information</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Hospitality marketing touches a few areas where careless copy can cause real problems.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you offer review management, don&apos;t propose discounts in exchange for reviews. Check Google&apos;s guidance on <a href="https://support.google.com/business/answer/3474122?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">getting reviews</a>, and suggest asking all customers in the same neutral way.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you offer menu updates or content, leave allergen and dietary details under the restaurant&apos;s control. In the UK, government guidance explains <a href="https://www.gov.uk/government/publications/allergen-guidance-for-food-businesses" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">allergen labelling and information rules</a>. A simple line in your proposal can say that the restaurant approves all menu, price and allergen changes before publishing.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You don&apos;t have to squeeze these details into the first email. Keep them for the reply, when the prospect asks how you&apos;d work together.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Following up without pestering</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Hospitality owners may reply weeks later, especially after a new opening. Keep your follow-up short and add one new detail.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Hi &#123;&#123;first_name&#125;&#125;, I checked the &#123;&#123;venue&#125;&#125; menu again and it&apos;s working now, so ignore that part of my last note. One other thing: the &#123;&#123;second_venue&#125;&#125; location page still shows holiday hours from December. Happy to help if you need a hand keeping the location pages consistent.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Updating your follow-up based on a fresh check is better than sending a stale automated message. If you can&apos;t recheck every site manually, write follow-ups that don&apos;t depend on a detail expiring.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What I&apos;d skip</h2>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d skip mass emails to every restaurant in a city. The branch addresses are often monitored by staff who are serving customers, and complaints from those addresses won&apos;t help your sender reputation. If you&apos;re worried about complaints, read about <Link href="/blog/email-spam-complaint-rate" className="text-[#0058be] font-medium hover:underline">email spam complaint rates</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d also skip pitching a full rebrand in the first message. It&apos;s expensive, personal and hard to judge from an email. A single menu, location or event page is a smaller decision.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Final checks</h2>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>The recipient works at group level or owns the business.</li><li>You haven&apos;t used reservation, order or guest complaint addresses.</li><li>Every menu, booking link and opening-time detail was checked recently.</li><li>Franchise restrictions are treated as an open question.</li><li>The send time falls outside the venue&apos;s main service period.</li><li>Your footer identifies your business and offers an opt-out.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">For campaigns spread across restaurant and hotel groups in different countries, LeadSnipper can schedule emails in each recipient&apos;s timezone and keep replies together in a unified inbox. See the <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">pricing plans</Link> if you want to test it with one group of prospects.</p>
    </BlogLayout>
  );
}
