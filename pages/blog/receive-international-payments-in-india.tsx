import Link from "next/link";
import React from "react";

import BlogLayout from "@/components/BlogLayout";
import { getBlogPost } from "@/lib/blog";

const post = getBlogPost("receive-international-payments-in-india")!;

export default function PostReceiveInternationalPaymentsInIndia() {
  return (
    <BlogLayout post={post}>
      <p className="text-lg text-[#475569] leading-relaxed mb-8">You can receive international payments in India through services such as Wise, Payoneer and PayPal, or by asking the client to send a SWIFT wire directly to your Indian bank. Set up and verify your chosen method before you send the first invoice. Then compare options by the final amount in rupees, because the advertised fee doesn&apos;t always include every charge.</p>
      <p className="text-[#475569] leading-relaxed mb-4">This article covers the practical process. It isn&apos;t tax or legal advice.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Four ways to receive international payments in India</h2>
      <div className="overflow-x-auto mb-8"><table className="w-full text-sm border border-[#e2e8f0] rounded-xl"><thead className="bg-[#f8fafc]"><tr><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">Method</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">How the client pays</th><th className="text-left p-3 font-semibold text-[#1e293b] border-b border-[#e2e8f0]">What to check</th></tr></thead><tbody><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Wise</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Client sends to account details Wise provides</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Whether your account type is eligible, current fees, transaction limits</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Payoneer</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Client or marketplace pays into a receiving account</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Receiving, conversion and withdrawal fees for your account</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">PayPal</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Client pays a PayPal invoice or payment request</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Receiving fee, currency conversion, withdrawal to your bank</td></tr><tr><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Direct SWIFT wire</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Client&apos;s bank sends an international transfer to your Indian bank</td><td className="p-3 align-top text-[#475569] border-b border-[#f1f5f9]">Your bank&apos;s charges, intermediary bank deductions, required details</td></tr></tbody></table></div>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Wise</h3>
      <p className="text-[#475569] leading-relaxed mb-4">According to <a href="https://wise.com/help/articles/71lNXW0Ls3gEFhUH8PtodV/receiving-payments-for-indian-businesses" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Wise&apos;s help page for Indian businesses</a>, a Wise Business account can provide account details in currencies including USD, GBP, EUR, AUD and CAD. Wise notes that these aren&apos;t a bank account, even though clients can pay into them much like one.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Wise says it automatically converts received money into INR and sends it to your verified Indian bank account. It also says Indian businesses receive a transfer e-FIRC by email. The page lists limits per transaction, so check those if you&apos;re billing a large project.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Payoneer</h3>
      <p className="text-[#475569] leading-relaxed mb-4">Payoneer&apos;s India page describes receiving accounts for payments from clients and marketplaces, followed by local withdrawal. It also offers a SWIFT receiving account for clients who need to send a wire.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If you already get marketplace payouts through Payoneer, using it for direct clients too may keep things in one place. If you don&apos;t, compare the costs before opening another account.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">PayPal</h3>
      <p className="text-[#475569] leading-relaxed mb-4">PayPal is familiar to many small overseas clients, which can make a first payment easier for them. Its <a href="https://www.paypal.com/in/business/paypal-business-fees" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">India merchant fee page</a> lists a percentage fee plus a fixed fee for receiving international commercial payments. Rates on that page can change, and the page currently shows an older update date, so confirm the latest charges in your own account.</p>
      <p className="text-[#475569] leading-relaxed mb-4">On a small invoice, a fixed fee takes a bigger share. On a large one, a percentage fee matters more.</p>
      <h3 className="text-xl font-semibold text-[#1e293b] mt-8 mb-3">Direct SWIFT wire</h3>
      <p className="text-[#475569] leading-relaxed mb-4">With a direct wire, the client asks their bank to send money to yours. Larger companies sometimes prefer this because their finance team already pays suppliers by wire.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Ask your bank for its inward remittance instructions. Don&apos;t guess. You&apos;ll typically need the account holder&apos;s name, account number, bank name and address, and the bank&apos;s SWIFT/BIC code. Your bank may also ask you for the purpose of the payment and a copy of the invoice.</p>
      <p className="text-[#475569] leading-relaxed mb-4">A wire can pass through intermediary banks, and charges may be deducted along the way. If the amount that arrives is less than your invoice, ask your bank for the remittance details.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Compare the final rupee amount</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Suppose a hypothetical US client owes you $800 for a design project. Before you recommend a payment method, work through this for each option:</p>
      <ol className="list-decimal pl-6 space-y-2 text-[#475569] leading-relaxed mb-6"><li>Find the fee charged when the payment is received.</li><li>Check the exchange rate used and any conversion margin.</li><li>Add fees for withdrawing or transferring to your Indian bank.</li><li>Note any fee the client pays on their side.</li><li>Check how long the money should take and what document you&apos;ll receive.</li></ol>
      <p className="text-[#475569] leading-relaxed mb-4">Write the estimated rupee amount in a single column. If you can, use your first small payment as a real test and compare the estimate with what actually landed.</p>
      <p className="text-[#475569] leading-relaxed mb-4">I&apos;d offer one main method and keep a backup. Sending a client four different sets of payment details makes a simple invoice look confusing.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Which method would I choose?</h2>
      <p className="text-[#475569] leading-relaxed mb-4">For a client who pays through a freelance marketplace, I&apos;d use whatever payout option the marketplace supports and compare the withdrawal costs. For a direct client paying every month, I&apos;d set up a receiving account in that client&apos;s currency. If a large company&apos;s finance department insists on a bank wire, I&apos;d give them your bank&apos;s official remittance instructions.</p>
      <p className="text-[#475569] leading-relaxed mb-4">You don&apos;t have to open accounts with every provider. Each extra account means another verification process and another place to download statements from.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Put clear payment details on every invoice</h2>
      <pre className="bg-[#0f172a] text-[#e2e8f0] text-sm rounded-xl p-4 overflow-x-auto mb-6"><code>{`Invoice number: INV-2027-014
Invoice date: [date]
Due date: [date]

From: [your name or business name, address]
Bill to: [client legal name, address]

Service: [description and delivery period]
Amount: USD [amount]
Currency: USD

Payment method: [provider or bank]
Payment details: [details]
Payment reference: INV-2027-014

Bank charges: [agree in advance who bears transfer charges]`}</code></pre>
      <p className="text-[#475569] leading-relaxed mb-4">Add any other fields your accountant or the applicable rules require. The invoice number in the reference helps you match a credit to the right client later.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">Keep a record of every incoming payment</h2>
      <p className="text-[#475569] leading-relaxed mb-4">Save the invoice, the client&apos;s payment confirmation, your bank statement entry and any remittance advice or certificate from the bank or provider. If your bank or provider asks for the purpose of the payment, describe the service accurately.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Don&apos;t assume every provider issues the same document. Ask before you choose, especially if your accountant needs a particular record.</p>
      <p className="text-[#475569] leading-relaxed mb-4">For official information, start with the <a href="https://www.rbi.org.in/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-medium hover:underline">Reserve Bank of India</a> for foreign exchange matters, and consult the official GST portal and Income Tax Department websites for tax questions. A chartered accountant can explain how the rules apply to you.</p>
      <h2 className="text-2xl font-bold text-[#1e293b] mt-10 mb-4">If a payment is late or held</h2>
      <p className="text-[#475569] leading-relaxed mb-4">First ask the client whether the payment has actually been sent, and request the transfer confirmation. Check that the amount, currency and account details match your invoice.</p>
      <p className="text-[#475569] leading-relaxed mb-4">If the provider asks for more information, respond with the invoice and contract or scope of work. Don&apos;t ask the client to send a second full payment until you know the first one has failed or been returned.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Also protect your payment details when they change. If you ever switch methods, tell the client by email and confirm it on a call or another channel you already use. Ask clients to do the same if they receive an unexpected message about changing bank details.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Agree on payment terms before starting work, and connect them to your quote. If you&apos;re still deciding what to charge, see <Link href="/blog/price-agency-services-in-usd-from-india" className="text-[#0058be] font-medium hover:underline">pricing your services in USD</Link>. Freelancers selling directly to American buyers can also read <Link href="/blog/how-to-get-us-clients-from-india-cold-email" className="text-[#0058be] font-medium hover:underline">how to approach US clients from India</Link>.</p>
      <p className="text-[#475569] leading-relaxed mb-4">Once payments are set up, you can put your energy back into finding the next client. LeadSnipper helps Indian freelancers and agencies run cold email from their own inboxes. Plans are billed in rupees, and you can <Link href="/pricing" className="text-[#0058be] font-medium hover:underline">compare them here</Link>.</p>
    </BlogLayout>
  );
}
