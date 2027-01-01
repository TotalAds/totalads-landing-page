import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("reverse-dns-ptr-record-custom-smtp")!;

export default function PostReverseDnsPtrRecordCustomSmtp() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">Your SPF, DKIM and DMARC checks all pass, yet Gmail still delays your email with an error about your IP address. Strange, right? The missing piece may be reverse DNS. A reverse DNS PTR record maps your mail server&apos;s public IP address to a hostname, and that hostname must resolve back to the same IP. Ask your hosting provider to set this record if you run a custom SMTP server that delivers mail directly. Then verify both directions yourself. I wouldn&apos;t assume it&apos;s fixed just because the support ticket says resolved.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Reverse DNS in plain English</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Forward DNS answers: &quot;What IP address belongs to mail.agency.example?&quot; Reverse DNS answers: &quot;What hostname belongs to 192.0.2.25?&quot;</p>
      <p className="text-[#475569] leading-relaxed mb-4">When the two answers agree, the setup is called forward-confirmed reverse DNS.</p>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Lookup</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Example query</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Example answer</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Reverse</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">PTR for 192.0.2.25</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">mail.agency.example</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Forward</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">A for mail.agency.example</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">192.0.2.25</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">IPv6 reverse</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">PTR for 2001:db8::25</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">mail.agency.example</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">IPv6 forward</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">AAAA for mail.agency.example</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">2001:db8::25</td></tr></tbody></table></div>
      <p className="text-[#475569] leading-relaxed mb-4">All addresses in these examples are reserved documentation addresses. Replace them with your server&apos;s actual public IP.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Do you need to set this up yourself?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">It depends on which server connects to the recipient&apos;s mail server.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you send directly through Google Workspace, Microsoft 365 or Zoho, your email provider manages its own sending servers. I&apos;d only investigate this yourself if the bounce points to a server you or your hosting provider runs.</p>
      <ul className="list-disc pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li><strong className="text-[#1e293b]">Google Workspace, Microsoft 365 or Zoho:</strong> The provider manages PTR for its outgoing servers.</li><li><strong className="text-[#1e293b]">An application submitting to an SMTP relay:</strong> The relay delivers the final message, so the relay&apos;s outgoing IP needs the PTR record.</li><li><strong className="text-[#1e293b]">Your own Postfix or other mail server delivering directly:</strong> You and your hosting provider are responsible.</li></ul>
      <p className="text-[#475569] leading-relaxed mb-4">Connecting a campaign tool to &quot;custom SMTP&quot; doesn&apos;t automatically mean you operate the final delivery server. Check the server hostname and the Received headers on a message delivered to your test inbox.</p>
      <p className="text-[#475569] leading-relaxed mb-4"><a href="https://support.google.com/a/answer/81126" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Google&apos;s sender guidelines</a> require valid forward and reverse DNS for sending IPs. Gmail&apos;s documented 4.7.23 error means the sending IP lacks a PTR record or its forward DNS doesn&apos;t match.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 1: Check the current configuration</h2>
      <p className="text-[#475569] leading-relaxed mb-4">On macOS or Linux, run:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`dig +short -x 192.0.2.25
dig +short A mail.agency.example
dig +short AAAA mail.agency.example`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">On Windows PowerShell:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Resolve-DnsName 192.0.2.25 -Type PTR
Resolve-DnsName mail.agency.example -Type A`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Under the hood, an IPv4 reverse query reverses the octets and adds in-addr.arpa. For 192.0.2.25, the query name is 25.2.0.192.in-addr.arpa. IPv6 reverse lookups use ip6.arpa. You don&apos;t need to build those names manually if you use dig -x.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Write down the results before making changes. If your server sends over both IPv4 and IPv6, check both addresses. A server can have correct IPv4 DNS and still fail when it delivers over IPv6.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 2: Create the forward DNS record</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Choose a stable hostname for the mail server, such as mail.agency.example. At your domain&apos;s DNS host, add:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`mail.agency.example.   A      192.0.2.25
mail.agency.example.   AAAA   2001:db8::25`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Only publish an AAAA record if the server actually uses that IPv6 address. On Cloudflare, keep mail-related records set to <strong className="text-[#1e293b]">DNS only</strong>, because the web proxy doesn&apos;t handle SMTP delivery.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use a static public IP. A changing address will quickly make your DNS inconsistent.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 3: Request or set the PTR record</h2>
      <p className="text-[#475569] leading-relaxed mb-4">The organization controlling the IP address controls reverse DNS. Look in your cloud or hosting control panel for a setting named reverse DNS, PTR or rDNS. Some providers let you edit it directly; others require a support ticket.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you need to contact support, use this template:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Subject: Set reverse DNS for 192.0.2.25

Hello,
Please set the PTR record for our mail server IP 192.0.2.25
to mail.agency.example.
The forward A record for mail.agency.example already points
to this IP address.
Please confirm when the change is complete.

Thank you,
[Name]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Prefer one clear PTR hostname per sending IP to keep troubleshooting simple.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 4: Match your SMTP greeting</h2>
      <p className="text-[#475569] leading-relaxed mb-4">When a mail server connects, it introduces itself with an EHLO or HELO command. <a href="https://www.rfc-editor.org/rfc/rfc5321.html" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">RFC 5321</a> specifies that the client should provide a fully qualified domain name, or an address literal in limited cases.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Use the same hostname in that greeting. For Postfix, a basic configuration includes:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`myhostname = mail.agency.example
smtp_helo_name = $myhostname`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Check the active values and reload Postfix after editing:</p>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`postconf myhostname smtp_helo_name
sudo postfix check
sudo systemctl reload postfix`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">If the server also receives mail, confirm that its other hostname-dependent settings still work before reloading.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Step 5: Send a real test</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Send a message to an inbox you control at an external provider and open the full headers. Find the Received line added by that receiving provider. It often records the connecting IP and reverse hostname.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also check SPF, DKIM and DMARC in the same message. PTR identifies the server; it doesn&apos;t replace authentication of the sender&apos;s domain.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Troubleshoot common results</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Result</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Likely cause</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Fix</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">No PTR answer</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Hosting provider hasn&apos;t set reverse DNS</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Set PTR in the hosting panel or open a ticket</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Generic hosting hostname</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Default PTR remains</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Replace it with your mail hostname</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">PTR and A record disagree</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Forward record points to an old IP</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Correct the forward or reverse record</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Old value still appears</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">DNS cache or previous TTL</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Query authoritative servers and wait for cached data to expire</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">IPv4 works, IPv6 fails</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Missing IPv6 PTR or AAAA</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Configure both directions for IPv6 or disable direct IPv6 delivery</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Connection on port 25 fails</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Host blocks outbound SMTP</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Ask the host about access or use an authorized relay</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Plan PTR changes during a server migration</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Set up the new server&apos;s forward and reverse DNS before moving outgoing traffic to it. Add the new IP to your SPF record while retaining the old IP during the transition, and send tests from the new server. Once mail is flowing correctly and queued messages on the old server have been delivered, remove the old IP from SPF. Ask the hosting provider whether releasing an address also removes its PTR record.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Remember these limits</h2>
      <p className="text-[#475569] leading-relaxed mb-4">A correct PTR record doesn&apos;t establish a good reputation or guarantee inbox placement. Use a dedicated, properly secured server, prevent unauthorized relaying, and monitor the IP after any migration.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t rely on the old SPF ptr mechanism as a substitute; RFC 7208 discourages using it. Your normal SPF record can authorize a custom server with an ip4 or ip6 mechanism.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Before changing servers or handing this task to a colleague, save these details together: public IPs, PTR hostnames, forward records, EHLO name and hosting support contact. That small inventory makes migrations much easier.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For related checks, read our <Link href="/blog/spf-dkim-dmarc-cold-email-guide" className="text-[#0058be] font-medium hover:underline">SPF, DKIM and DMARC guide</Link> and <Link href="/blog/cold-email-deliverability-checklist" className="text-[#0058be] font-medium hover:underline">cold email deliverability checklist</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">LeadSnipper supports custom SMTP/IMAP inboxes alongside hosted mailbox providers and checks SPF, DKIM, DMARC and MX records. Review your domain with the <Link href="/tools/email-deliverability-checker" className="text-[#0058be] font-medium hover:underline">email deliverability checker</Link>, or learn more about <Link href="/cold-email-infrastructure" className="text-[#0058be] font-medium hover:underline">cold email infrastructure</Link>.</p>
    </BlogLayout>
  );
}
