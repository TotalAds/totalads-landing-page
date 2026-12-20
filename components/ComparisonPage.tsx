import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  XCircle,
  Zap,
} from "lucide-react";
import Link from "next/link";
import React from "react";

import LastUpdated from "@/components/LastUpdated";
import SEO from "@/components/SEO";
import SpeakableAnswer from "@/components/SpeakableAnswer";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/navbar";
import { generateFaqPageSchema } from "@/lib/faqs";
import {
  generateComparisonSchema,
  competitorData,
  leadsnipperProduct,
} from "@/lib/schemas";
import { PAGE_UPDATED } from "@/lib/pageFreshness";
import { ORGANIZATION_ID, pageConfigs } from "@/lib/seo";

interface ComparisonPoint {
  feature: string;
  competitor: string;
  leadsnipper: string;
}

interface ComparisonPageProps {
  pageKey:
    | "instantlyAlternative"
    | "smartleadAlternative"
    | "apolloAlternative"
    | "lemlistAlternative"
    | "mailshakeAlternative";
  competitor: "Instantly" | "Smartlead" | "Apollo" | "Lemlist" | "Mailshake";
  eyebrow: string;
  headline: string;
  subheadline: string;
  competitorSummary: string;
  /** Short price label for the hero card, e.g. "From $39/mo". */
  competitorPrice?: string;
  /** Above-the-fold link to the matching /blog/*-alternatives list page. */
  alternativesLink?: { href: string; label: string };
  competitorBestFor: string[];
  competitorLimits: string[];
  comparisonRows: ComparisonPoint[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

const leadsnipperWins = [
  "Mailbox-level daily limits, sending delays, sender rotation and ESP matching",
  "Verify leads with Reoon before any campaign fires (bring your own Reoon key)",
  "Bounce and complaint monitoring with automatic campaign pause",
  "Published plans from $19 (₹999) a month, plus a 14-day trial",
];

/** Matching list-intent posts (/blog/*-alternatives) and how many tools each compares. */
const alternativesPosts: Partial<Record<ComparisonPageProps["competitor"], number>> = {
  Instantly: 8,
  Smartlead: 8,
  Lemlist: 8,
  Mailshake: 5,
};

export default function ComparisonPage({
  pageKey,
  competitor,
  eyebrow,
  headline,
  subheadline,
  competitorSummary,
  competitorPrice,
  alternativesLink,
  competitorBestFor,
  competitorLimits,
  comparisonRows,
  faqs,
}: ComparisonPageProps) {
  const pageConfig = pageConfigs[pageKey];
  const canonical = pageConfig.canonical;

  // Build comparison ItemList schema if we have competitor data
  const comparisonSchema = competitorData[competitor]
    ? generateComparisonSchema(
        competitor,
        leadsnipperProduct,
        competitorData[competitor].product
      )
    : null;

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageConfig.title,
    description: pageConfig.description,
    url: canonical,
    dateModified: PAGE_UPDATED.iso,
    isPartOf: { "@id": "https://leadsnipper.com/#website" },
    publisher: { "@id": ORGANIZATION_ID },
  };

  const additionalStructuredData = [
    webPageSchema,
    generateFaqPageSchema(faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://leadsnipper.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: `${competitor} vs LeadSnipper`,
          item: canonical,
        },
      ],
    },
    ...(comparisonSchema ? [comparisonSchema] : []),
  ];

  return (
    <>
      <SEO
        pageKey={pageKey}
        structuredDataTypes={["organization", "product", "softwareApplication"]}
        additionalStructuredData={additionalStructuredData}
        skipTitleTemplate={pageConfig.title.includes("LeadSnipper")}
      />
      <Navbar />

      {/* ─── Hero ─── */}
      <section className="hero-bg dot-grid pt-32 pb-20">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-16">
          {/* Breadcrumb */}
          <nav className="mb-8 text-xs text-[#727785]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0058be] transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#131b2e]">{competitor} vs LeadSnipper</span>
          </nav>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-tag mb-6">{eyebrow}</span>
              <h1 className="font-heading font-extrabold text-[#131b2e] mt-6 text-3xl md:text-display-lg leading-[1.08] tracking-tight">
                {headline}
              </h1>
              <SpeakableAnswer>
                {competitor} and LeadSnipper both send cold email. LeadSnipper is built for
                agencies and recruiters selling to clients abroad: verify every list, limit
                every mailbox, and pause a campaign when bounces or complaints climb.
                Plans are $19, $49 and $119 a month (₹999, ₹2,499 and ₹5,999). {subheadline}
              </SpeakableAnswer>
              <LastUpdated className="mt-4" />
              {alternativesLink && (
                <p className="mt-4 text-sm">
                  <Link
                    href={alternativesLink.href}
                    className="font-heading font-semibold text-[#0058be] hover:underline"
                  >
                    {alternativesLink.label} →
                  </Link>
                </p>
              )}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="https://app.leadsnipper.com/signup?product=leadsnipper"
                  className="btn-primary rounded-full inline-flex items-center justify-center gap-2"
                >
                  Start 14-day trial
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/savings-calculator?tool=${competitor.toLowerCase()}`}
                  className="btn-ghost rounded-full inline-flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Calculate your savings
                </Link>
              </div>
            </motion.div>

            {/* Hero card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card rounded-2xl border border-[#c2c6d6]/15 p-6"
            >
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="rounded-xl bg-[#f2f3ff] p-4 border border-[#c2c6d6]/20">
                  <p className="text-xs font-heading font-semibold text-[#727785] mb-2">{competitor}</p>
                  <p className="text-2xl font-heading font-extrabold text-[#131b2e]">
                    {competitorPrice ?? "Compare"}
                  </p>
                  <p className="text-xs text-[#727785] mt-1.5 leading-relaxed">
                    Check plan limits, add-ons and per-client costs on the vendor&apos;s pricing page.
                  </p>
                </div>
                <div
                  className="rounded-xl p-4 border border-[#0058be]/15"
                  style={{ background: "linear-gradient(135deg, #eff6ff, #f0fdf4)" }}
                >
                  <p className="text-xs font-heading font-semibold text-[#0058be] mb-2">LeadSnipper</p>
                  <p className="text-2xl font-heading font-extrabold text-[#131b2e]">From $19/mo</p>
                  <p className="text-xs text-[#424754] mt-1.5 leading-relaxed">
                    For agencies and recruiters. Verify the list, cap every mailbox,
                    auto-pause on bounce spikes. No white-label.
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-[#c2c6d6]/20 bg-white/70 p-4">
                <p className="font-heading font-semibold text-[13px] text-[#131b2e] mb-2">
                  Why agencies and recruiters compare both
                </p>
                <p className="text-xs text-[#727785] leading-relaxed">{competitorSummary}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Where each works ─── */}
      <section className="py-20 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Competitor best for */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl border border-[#c2c6d6]/15 p-7"
            >
              <span className="font-mono text-[10px] text-[#727785] uppercase tracking-widest">
                {competitor}
              </span>
              <h2 id="where-competitor-works" className="font-heading font-bold text-xl text-[#131b2e] mt-3 mb-5">
                When does {competitor} work best?
              </h2>
              <p className="text-sm text-[#424754] leading-relaxed mb-4">
                {competitor} works best for the teams listed below. Each point names the
                job {competitor} is hired for, so the comparison stays concrete.
              </p>
              <ul className="space-y-3">
                {competitorBestFor.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-[#424754] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* LeadSnipper wins */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl border border-[#0058be]/15 p-7 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0058be]/[0.03] to-transparent pointer-events-none" />
              <div className="relative">
                <span className="font-mono text-[10px] text-[#0058be] uppercase tracking-widest">
                  LeadSnipper
                </span>
                <h2 id="why-leadsnipper" className="font-heading font-bold text-xl text-[#131b2e] mt-3 mb-5">
                  Why do agencies and recruiters choose LeadSnipper instead?
                </h2>
                <p className="text-sm text-[#424754] leading-relaxed mb-4">
                  Agencies and recruiters selling to clients abroad choose LeadSnipper
                  when they send email only and want verification, mailbox caps and
                  auto-pause inside the sending flow.
                </p>
                <ul className="space-y-3">
                  {leadsnipperWins.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-[#424754] leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-[#0058be] shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Feature comparison table ─── */}
      <section className="py-20 section-blue border-t border-[#c2c6d6]/20">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="section-tag mb-6">Feature Comparison</span>
            <h2 id="feature-comparison" className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6">
              How do {competitor} and LeadSnipper compare{" "}
              <span className="font-display italic text-[#0058be]">
                feature by feature?
              </span>
            </h2>
            <p className="text-body-md text-[#727785] mt-4 max-w-2xl">
              The biggest difference isn&apos;t the editor or templates. It&apos;s who controls
              the sending layer, verification, and reputation signals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl border border-[#c2c6d6]/15 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[600px]">
                <thead>
                  <tr className="bg-[#f2f3ff] border-b border-[#c2c6d6]/20">
                    <th className="text-left px-5 py-4 font-heading font-semibold text-[#727785] text-xs uppercase tracking-wider w-1/3">
                      Feature
                    </th>
                    <th className="text-left px-5 py-4 font-heading font-semibold text-[#727785] text-xs uppercase tracking-wider w-1/3">
                      {competitor}
                    </th>
                    <th className="text-left px-5 py-4 font-heading font-bold text-[#0058be] text-xs uppercase tracking-wider w-1/3">
                      LeadSnipper
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={`border-b border-[#c2c6d6]/10 ${i % 2 === 0 ? "" : "bg-[#f2f3ff]/30"}`}
                    >
                      <td className="px-5 py-4 font-heading font-semibold text-[#131b2e] text-[13px]">
                        {row.feature}
                      </td>
                      <td className="px-5 py-4 text-[#727785] text-[13px]">
                        {row.competitor}
                      </td>
                      <td className="px-5 py-4 text-[13px] font-heading font-semibold text-[#0058be]">
                        {row.leadsnipper}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Competitor limits ─── */}
      <section className="py-20 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6 lg:px-16">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
            >
              <span className="section-tag mb-6">Trade-offs</span>
              <h2 id="trade-offs" className="font-heading font-bold text-headline-md text-[#131b2e] mt-6">
                What should you check before switching?
              </h2>
              <p className="text-body-md text-[#727785] mt-4 leading-relaxed">
                A comparison page should help you make a clean decision. If you
                only need a quick starter tool, {competitor} may be enough. If
                you are an agency or recruiter selling to clients abroad and you
                send email only, LeadSnipper is built for that workflow: verified
                leads, mailbox caps, and a separate workspace per client.
              </p>
              <Link
                href={`/savings-calculator?tool=${competitor.toLowerCase()}`}
                className="inline-flex items-center gap-2 mt-6 text-sm font-heading font-semibold text-[#0058be] hover:text-[#2170e4] transition-colors"
              >
                <Zap className="w-4 h-4" />
                See how much you save vs {competitor} →
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              {competitorLimits.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl border border-red-100 bg-red-50/60 p-4"
                >
                  <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-red-800 leading-relaxed">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-20 section-mesh border-t border-[#c2c6d6]/20">
        <div className="max-w-[700px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-tag justify-center mb-6">FAQ</span>
            <h2 id="faq" className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6">
              What do buyers ask about {competitor} vs LeadSnipper?
            </h2>
            <p className="text-body-md text-[#727785] mt-4 leading-relaxed">
              Buyers ask about price, channels, client workspaces and safeguards. Each
              answer below names {competitor} and LeadSnipper explicitly.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.article
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl border border-[#c2c6d6]/15 p-6"
              >
                <h3 className="font-heading font-bold text-[15px] text-[#131b2e] mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#727785] leading-relaxed">{faq.answer}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Blog alternatives cross-link ─── */}
      {alternativesPosts[competitor] && (
        <section className="py-12 border-t border-[#c2c6d6]/20">
          <div className="max-w-[700px] mx-auto px-5 sm:px-6 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl border border-[#0058be]/10 bg-gradient-to-br from-[#0058be]/[0.02] to-[#10b981]/[0.01] p-8"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[#0058be]/10 flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-[#0058be]" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-[17px] text-[#131b2e] mb-2">
                    Want a deeper comparison?
                  </h3>
                  <p className="text-sm text-[#727785] leading-relaxed mb-3">
                    Read our guide comparing {alternativesPosts[competitor]} {competitor} alternatives — including pricing, features, and which one fits your use case.
                  </p>
                  <Link
                    href={`/blog/${competitor.toLowerCase()}-alternatives`}
                    className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-[#0058be] hover:text-[#2170e4] transition-colors"
                  >
                    Compare more {competitor} alternatives →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── Final CTA ─── */}
      <section className="py-16 border-t border-[#c2c6d6]/20">
        <div className="max-w-[800px] mx-auto px-5 sm:px-6 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl border border-[#0058be]/15 p-10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#0058be]/[0.03] via-transparent to-transparent pointer-events-none" />
            <div className="relative">
              <span className="font-mono text-[10px] text-[#0058be] uppercase tracking-widest">
                {pageConfig.title}
              </span>
              <h2 className="font-heading font-bold text-headline-md text-[#131b2e] mt-4 mb-3">
                Send your next client campaign{" "}
                <span className="font-display italic text-[#0058be]">with a safety net.</span>
              </h2>
              <p className="text-sm text-[#727785] mb-6 max-w-lg mx-auto">
                For agencies and recruiters selling to clients abroad. Verify the
                list, limit every mailbox, and pause when bounces climb. Start a
                14-day trial with 1,000 emails, 2 mailboxes and 1 custom domain.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="https://app.leadsnipper.com/signup?product=leadsnipper"
                  className="btn-primary rounded-full inline-flex items-center justify-center gap-2"
                >
                  Start 14-day trial
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={
                    alternativesPosts[competitor]
                      ? `/blog/${competitor.toLowerCase()}-alternatives`
                      : "/blog/best-cold-email-software-2026-comparison"
                  }
                  className="btn-ghost rounded-full"
                >
                  {alternativesPosts[competitor]
                    ? `See ${alternativesPosts[competitor]} ${competitor} alternatives${competitor === "Mailshake" ? "" : " for agencies"} →`
                    : "Read full comparison →"}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Cross-links to other alternatives ─── */}
      <section className="py-12 border-t border-[#c2c6d6]/20">
        <div className="max-w-[800px] mx-auto px-5 sm:px-6 lg:px-16 text-center">
          <p className="text-xs font-mono text-[#727785] mb-4 uppercase tracking-widest">
            Compare other tools
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { href: "/vs/instantly", label: "Instantly vs LeadSnipper" },
              { href: "/vs/smartlead", label: "Smartlead vs LeadSnipper" },
              { href: "/vs/apollo", label: "Apollo vs LeadSnipper" },
              { href: "/vs/lemlist", label: "Lemlist vs LeadSnipper" },
              { href: "/vs/mailshake", label: "Mailshake vs LeadSnipper" },
              { href: "/blog/instantly-alternatives", label: "Instantly alternatives for agencies" },
              { href: "/blog/smartlead-alternatives", label: "Smartlead alternatives for agencies" },
              { href: "/blog/lemlist-alternatives", label: "Lemlist alternatives for agencies" },
            ]
              .filter((link) => link.href !== canonical.replace("https://leadsnipper.com", ""))
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-heading font-semibold text-[#0058be] hover:underline"
                >
                  {link.label}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </>
  );
}
