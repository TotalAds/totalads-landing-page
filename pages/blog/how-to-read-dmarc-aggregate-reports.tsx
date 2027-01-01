import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("how-to-read-dmarc-aggregate-reports")!;

export default function PostHowToReadDmarcAggregateReports() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">To read a DMARC aggregate report, extract the XML file attached to the report email and review each <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">record</code> element: it shows the sending IP, how many messages came from it, what the receiver did, and whether SPF and DKIM passed DMARC alignment. I&apos;d start with the sources that send the most mail. Work out which ones belong to you, and fix legitimate senders that fail before strengthening your policy. Think of each report as a guest list: some visitors are your own tools, and others may be strangers using your name.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Many large mailbox providers send these daily. The first one looks intimidating, but you don&apos;t need to panic: the same handful of fields repeats throughout.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Enable aggregate reporting first</h2>
      <p className="text-[#475569] leading-relaxed mb-4">You only receive reports if your DMARC record includes a <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">rua</code> tag. Publish one TXT record like this:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`_dmarc.agency.example.  TXT  "v=DMARC1; p=none; rua=mailto:dmarc@agency.example"`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Use a dedicated mailbox or group so the attachments don&apos;t bury your normal email. A mailbox filter can label incoming reports automatically.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the report address is on a different domain, the receiving domain must authorize it. For example, if <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">agency.example</code> sends reports to <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">reports@monitor.example</code>, the monitor domain needs:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`agency.example._report._dmarc.monitor.example.  TXT  "v=DMARC1"`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">DMARC aggregate reporting is defined in <a href="https://www.rfc-editor.org/rfc/rfc9990.html" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">RFC 9990</a>. You may still receive reports that follow the older format described in RFC 7489. The core fields below are the same in both.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Open the attachment</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Reporting providers usually compress the XML. On macOS or Linux:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`mkdir -p dmarc && cd dmarc
# For a downloaded .gz file:
gunzip -k report.xml.gz
# For a downloaded .zip file:
unzip report.zip
# Pretty-print the XML if xmllint is installed:
xmllint --format report.xml | less`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only extract attachments from reports you expected, and don&apos;t open unexpected executable files. If you use an online parser, remember that reports reveal your sending infrastructure, so choose a service you trust.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">An example DMARC aggregate report</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The following report is a simplified, fictional example. The IP addresses come from ranges reserved for documentation.</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`<?xml version="1.0" encoding="UTF-8"?>
<feedback>
  <report_metadata>
    <org_name>receiver.example</org_name>
    <report_id>example-001</report_id>
    <date_range>
      <begin>1798761600</begin>
      <end>1798847999</end>
    </date_range>
  </report_metadata>
  <policy_published>
    <domain>agency.example</domain>
    <adkim>r</adkim>
    <aspf>r</aspf>
    <p>none</p>
  </policy_published>
  <record>
    <row>
      <source_ip>192.0.2.10</source_ip>
      <count>40</count>
      <policy_evaluated>
        <disposition>none</disposition>
        <dkim>pass</dkim>
        <spf>pass</spf>
      </policy_evaluated>
    </row>
    <identifiers>
      <header_from>agency.example</header_from>
    </identifiers>
    <auth_results>
      <dkim>
        <domain>agency.example</domain>
        <result>pass</result>
        <selector>selector1</selector>
      </dkim>
      <spf>
        <domain>agency.example</domain>
        <result>pass</result>
      </spf>
    </auth_results>
  </record>
</feedback>`}</code></pre>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">What each field means</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Field</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Meaning</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">org_name</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The organization that generated the report</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">begin</code> and <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">end</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Reporting period, usually written as Unix timestamps</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">policy_published</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">The DMARC policy the receiver found for your domain</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">source_ip</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">IP address that delivered the messages to the receiver</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">count</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Number of messages grouped into this record</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">disposition</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Action taken: none, quarantine or reject</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">policy_evaluated</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">DKIM and SPF results <strong className="text-[#1e293b]">after</strong> DMARC alignment checks</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">header_from</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Domain in the visible From address</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]"><code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">auth_results</code></td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Raw authentication results for the domains that were checked</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">The distinction between the two result sections causes most confusion. Under <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">auth_results</code>, SPF might say <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">pass</code> because the message passed for a vendor&apos;s bounce domain. Under <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">policy_evaluated</code>, SPF would say <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">fail</code> if that bounce domain doesn&apos;t align with <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">header_from</code>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">DMARC passes if <strong className="text-[#1e293b]">either</strong> aligned DKIM or aligned SPF passes. Both don&apos;t need to pass. Still, aligned DKIM is especially useful because ordinary forwarding often breaks SPF while leaving a DKIM signature intact.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">A practical review process</h2>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Group records by source IP.</strong> Add up the counts so a small report from one provider doesn&apos;t distract you from a large one.</li><li><strong className="text-[#1e293b]">Identify each IP.</strong> Run a reverse DNS lookup with <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">dig -x 192.0.2.10 +short</code>, and compare the hostname with your known email provider. Use provider documentation if the reverse name is unclear.</li><li><strong className="text-[#1e293b]">Label the source.</strong> Mark it as your mailbox provider, another approved tool, a forwarder, or unknown.</li><li><strong className="text-[#1e293b]">Calculate the aligned pass rate.</strong> Count messages where <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">policy_evaluated</code> shows a DKIM pass or an SPF pass, then divide by all messages in the report.</li><li><strong className="text-[#1e293b]">Fix and recheck.</strong> After changing DNS or a sender&apos;s settings, compare reports from subsequent days.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">A reverse lookup is only a clue. Confirm ownership against your own list of services before authorizing anything.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">How to interpret common patterns</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Aligned SPF</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Aligned DKIM</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What it usually means</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Action</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Pass</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Pass</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Legitimate, correctly configured sender</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">No change needed</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fail</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Pass</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Forwarding or a vendor bounce domain</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Confirm DKIM is yours; usually safe</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Pass</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fail</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">DKIM missing, broken or modified in transit</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Enable or repair DKIM for that sender</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fail</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Fail</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Misconfigured sender or spoofing</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Investigate before enforcing</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose your invoicing platform appears with failing results. Open that platform&apos;s domain settings and add its DKIM records for your domain. Alternatively, let it send from a subdomain dedicated to invoices. Avoid adding every unknown IP to your SPF record just to make a failure disappear.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If an unknown source sends a handful of messages and you can&apos;t tie it to any system, it may be spoofing. Keep watching it. Enforcement is designed to deal with that traffic.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">When to move from none to enforcement</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t tighten your DMARC policy on the strength of a single day&apos;s report. I&apos;d look across several reports first so you catch tools that only send occasionally, like an invoicing or support system.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Move forward when all known legitimate sources pass DMARC across a representative period. Include infrequent mail such as monthly invoices, payroll notices and event registrations.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Change <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">p=none</code> to <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">p=quarantine</code> and continue reading reports.</li><li>If legitimate mail starts failing, correct the sender or temporarily return to monitoring.</li><li>Change to <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">p=reject</code> when quarantine shows no unexpected legitimate failures.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">In 2026, DMARC was republished as <a href="https://www.rfc-editor.org/rfc/rfc9989.html" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">RFC 9989</a>, which removed older tags such as <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">pct</code>. A basic record with <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">v</code>, <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">p</code> and <code className="px-1 py-0.5 rounded bg-[#f1f5f9] text-[#0f172a] text-sm">rua</code> remains the simplest choice.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Build a simple tracking sheet</h2>
      <p className="text-[#475569] leading-relaxed mb-4">If you don&apos;t want to process XML every day, copy the grouped results into a spreadsheet. Use columns for the reporting date, receiver, source IP, identified service, message count, aligned SPF, aligned DKIM, disposition and action owner. Add a short note whenever you change a sender&apos;s settings.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This record helps when a colleague asks why a particular service suddenly failed. It also prevents two people from making conflicting DNS edits. For a small agency, reviewing the sheet once a week is usually easier than opening every attachment as it arrives, provided someone checks sooner after a major email migration.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep a weekly habit</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Aggregate reports don&apos;t tell you whether a message reached the inbox or the spam folder. They only describe authentication and the policy applied. Pair them with your other sending checks, and revisit the reports whenever someone connects a new tool to your domain.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you find a problem with a specific provider, use the setup guide for that provider, such as <Link href="/blog/google-workspace-spf-dkim-dmarc-setup" className="text-[#0058be] font-medium hover:underline">Google Workspace SPF, DKIM and DMARC</Link>, or review the basics in our <Link href="/blog/spf-dkim-dmarc-cold-email-guide" className="text-[#0058be] font-medium hover:underline">cold email authentication guide</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper includes SPF, DKIM, DMARC and MX checks for the inboxes you connect for cold email. You can check your sending domain with the <Link href="/tools/email-deliverability-checker" className="text-[#0058be] font-medium hover:underline">email deliverability checker</Link>.</p>
    </BlogLayout>
  );
}
