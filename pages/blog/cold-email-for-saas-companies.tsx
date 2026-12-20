import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("cold-email-for-saas-companies")!;

export default function ColdEmailForSaas() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">
        If you sell agency or recruiting services to SaaS companies abroad,
        their outbound is different from other clients. Long sales cycles,
        crowded inboxes, and the risk of burning a client&apos;s primary domain
        make the campaign setup critical. Here&apos;s how agencies and
        recruiters run SaaS client outreach safely.
      </p>

      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Why SaaS Client Cold Email Is Different</h2>
      <p className="text-[#475569] leading-relaxed mb-4">
        SaaS companies often have one main domain handling transactional email,
        support, and product notifications. Sending client outreach from that
        domain risks damaging deliverability for the whole product. Always use
        separate outreach domains for each client.
      </p>

      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Infrastructure Setup for SaaS Clients</h2>
      <p className="text-[#475569] leading-relaxed mb-4">
        Use{" "}
        <Link href="/cold-email-infrastructure" className="text-[#0058be] font-medium hover:underline">
          cold email infrastructure you own
        </Link>
        : dedicated outreach domains and mailboxes, kept separate from the
        client&apos;s product and transactional email. Connect them to{" "}
        <Link href="/cold-email-software" className="text-[#0058be] font-medium hover:underline">
          LeadSnipper&apos;s cold email software
        </Link>{" "}
        for verification before send, daily caps, auto-pause, and a separate
        workspace per client.
      </p>

      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Sample SaaS Client Sequence</h2>
      <div className="bg-[#f8fafc] border border-[#c2c6d6]/20 rounded-xl p-5 mb-6">
        <p className="text-sm text-[#424754] font-medium mb-2">Email 1 — Subject: Quick question about {"{{company}}"}&apos;s outbound</p>
        <p className="text-sm text-[#727785] leading-relaxed">
          Hi {"{{first_name}}"}, I noticed {"{{company}}"} is scaling its sales team.
          We help agencies selling to SaaS companies verify lists and cap
          mailboxes before campaigns launch. Would a 15-min call be useful?
        </p>
      </div>

      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Deliverability Tips for SaaS Client Lists</h2>
      <ul className="space-y-2 mb-8 text-[#475569]">
        <li>• Give each SaaS client a separate workspace and its own sending domains</li>
        <li>• Verify every lead — SaaS lists from Apollo/LinkedIn decay fast</li>
        <li>• Ramp new domains slowly; LeadSnipper has no warm-up pool, so keep daily caps low</li>
        <li>• Keep daily volume under 50 per domain until reputation is established</li>
        <li>• Pause the campaign if bounce or complaint rates climb</li>
      </ul>

      <p className="text-[#475569] leading-relaxed mb-8">
        For industry-specific guidance, see our{" "}
        <Link href="/cold-email-for/saas" className="text-[#0058be] font-medium hover:underline">
          cold email for agencies selling to SaaS clients
        </Link>{" "}
        page with sample sequences and deliverability tips.
      </p>
    </BlogLayout>
  );
}
