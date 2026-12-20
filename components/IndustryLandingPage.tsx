import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import React from "react";

import LastUpdated from "@/components/LastUpdated";
import SEO from "@/components/SEO";
import SpeakableAnswer from "@/components/SpeakableAnswer";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/navbar";
import { generateFaqPageSchema } from "@/lib/faqs";
import { IndustryConfig } from "@/lib/industries";
import { ORGANIZATION_ID } from "@/lib/seo";

interface IndustryLandingPageProps {
  industry: IndustryConfig;
}

export default function IndustryLandingPage({
  industry,
}: IndustryLandingPageProps) {
  const buyerLabel =
    industry.slug === "recruiters"
      ? "recruiters"
      : industry.slug === "agencies"
        ? "agencies"
        : `agencies selling to ${industry.name} clients`;
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: industry.title,
    description: industry.description,
    url: industry.canonical,
    dateModified: industry.lastUpdated,
    isPartOf: { "@id": "https://leadsnipper.com/#website" },
    publisher: { "@id": ORGANIZATION_ID },
    about: { "@id": "https://leadsnipper.com/#software" },
  };

  const additionalStructuredData = [
    webPageSchema,
    generateFaqPageSchema(industry.faqs),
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
          name: "Cold Email by Industry",
          item: "https://leadsnipper.com/cold-email-software",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: industry.name,
          item: industry.canonical,
        },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={industry.title}
        description={industry.description}
        keywords={industry.keywords}
        canonical={industry.canonical}
        structuredDataTypes={["organization", "product", "softwareApplication"]}
        additionalStructuredData={additionalStructuredData}
      />
      <Navbar />

      <section className="hero-bg dot-grid pt-32 pb-20">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-16">
          <nav className="mb-8 text-xs text-[#727785]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0058be] transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/cold-email-software"
              className="hover:text-[#0058be] transition-colors"
            >
              Cold Email Software
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#131b2e]">{industry.name}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="section-tag mb-6">Cold Email for {industry.name}</span>
            <h1 className="font-heading font-extrabold text-[#131b2e] mt-6 text-3xl md:text-display-lg leading-[1.08] tracking-tight">
              {industry.headline}
            </h1>
            <SpeakableAnswer>{industry.subheadline}</SpeakableAnswer>
            <LastUpdated iso={industry.lastUpdated} className="mt-4" />
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="https://app.leadsnipper.com/signup?product=leadsnipper"
                className="btn-primary rounded-full inline-flex items-center justify-center gap-2"
              >
                Start free trial
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pricing" className="btn-ghost rounded-full inline-flex items-center justify-center">
                See pricing from $19/mo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-6 lg:px-16">
          <h2 id="challenges" className="font-heading font-bold text-headline-md text-[#131b2e] mb-4">
            What challenges do {buyerLabel} face with cold email?
          </h2>
          <p className="text-body-md text-[#424754] leading-relaxed mb-6">
            {buyerLabel.charAt(0).toUpperCase() + buyerLabel.slice(1)} face the challenges below when they send cold email
            without verification, mailbox caps and domain-health monitoring. LeadSnipper
            addresses each one inside the sending flow.
          </p>
          <ul className="space-y-3">
            {industry.challenges.map((challenge) => (
              <li
                key={challenge}
                className="flex gap-3 text-sm text-[#424754] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0058be] shrink-0 mt-0.5" />
                {challenge}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 section-blue border-t border-[#c2c6d6]/20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-6 lg:px-16">
          <h2 id="sample-sequence" className="font-heading font-bold text-headline-md text-[#131b2e] mb-4">
            What does a sample cold email sequence for {buyerLabel} look like?
          </h2>
          <p className="text-body-md text-[#424754] leading-relaxed mb-6">
            A sample sequence for {buyerLabel} opens with a specific observation, follows
            up once with proof, and stops instead of blasting.
          </p>
          <div className="space-y-4">
            {industry.sampleSequence.map((email, i) => (
              <div
                key={email.subject}
                className="glass-card rounded-2xl border border-[#c2c6d6]/15 p-6"
              >
                <p className="font-mono text-[10px] text-[#0058be] uppercase tracking-widest mb-2">
                  Email {i + 1}
                </p>
                <h3 className="font-heading font-bold text-[15px] text-[#131b2e] mb-2">
                  Subject: {email.subject}
                </h3>
                <p className="text-sm text-[#727785] leading-relaxed whitespace-pre-line">
                  {email.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-6 lg:px-16">
          <h2 id="deliverability-tips" className="font-heading font-bold text-headline-md text-[#131b2e] mb-4">
            How do {buyerLabel} protect deliverability?
          </h2>
          <p className="text-body-md text-[#424754] leading-relaxed mb-6">
            {buyerLabel.charAt(0).toUpperCase() + buyerLabel.slice(1)} protect deliverability by authenticating every domain
            with SPF, DKIM and DMARC, verifying leads with Reoon before send, and capping
            each mailbox — the tips below, backed by{" "}
            <a
              href="https://support.google.com/a/answer/14229414"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0058be] font-semibold hover:underline"
            >
              Google&apos;s email sender guidelines
            </a>{" "}
            and{" "}
            <a
              href="https://docs.aws.amazon.com/ses/latest/dg/monitor-sending-activity.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0058be] font-semibold hover:underline"
            >
              Amazon SES guidance
            </a>
            .
          </p>
          <ul className="space-y-3">
            {industry.deliverabilityTips.map((tip) => (
              <li
                key={tip}
                className="flex gap-3 text-sm text-[#424754] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 section-mesh border-t border-[#c2c6d6]/20">
        <div className="max-w-[700px] mx-auto px-5 sm:px-6 lg:px-16">
          <h2 id="faq" className="font-heading font-bold text-headline-md text-[#131b2e] mb-8 text-center">
            What do {buyerLabel} ask about cold email?
          </h2>
          <div className="space-y-4">
            {industry.faqs.map((faq) => (
              <article
                key={faq.question}
                className="glass-card rounded-2xl border border-[#c2c6d6]/15 p-6"
              >
                <h3 className="font-heading font-bold text-[15px] text-[#131b2e] mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#727785] leading-relaxed">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-6 lg:px-16">
          <h2 id="whats-included" className="font-heading font-bold text-headline-md text-[#131b2e] mb-4">
            What is included for {buyerLabel}, and what does it cost?
          </h2>
          <p className="text-body-md text-[#424754] leading-relaxed mb-6">
            LeadSnipper is cold email for agencies and recruiters selling to clients abroad.
            Plans start at $19 (₹999) a month with a 14-day trial. Every plan includes the
            workflow on this page. LeadSnipper is not for teams that need LinkedIn or calling
            steps, a built-in contact database, or white-label client portals.
          </p>
          <ul className="space-y-2 mb-6 text-sm text-[#424754]">
            <li>Starter: $19 (₹999) a month — 10 mailboxes, 3 custom domains, 10,000 emails/month</li>
            <li>Growth: $49 (₹2,499) a month — 50 mailboxes, 10 custom domains, 100,000 emails/month</li>
            <li>Scale: $119 (₹5,999) a month — unlimited mailboxes and domains, 500,000 emails/month</li>
          </ul>
          <ul className="space-y-3 mb-8">
            {[
              "Separate workspace per client, with its own mailboxes and domains",
              "Reoon verification before send (bring your own Reoon key)",
              "Per-mailbox daily caps, sender rotation and bounce/complaint auto-pause",
              "SPF, DKIM, DMARC and domain-health monitoring next to each campaign",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm text-[#424754] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <h3 className="font-heading font-bold text-lg text-[#131b2e] mb-4">
            What should {buyerLabel} read next?
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/cold-email-software" className="text-[#0058be] font-semibold hover:underline">
                Cold email software
              </Link>{" "}
              — mailbox caps, verification, sequences and auto-pause.
            </li>
            <li>
              <Link href="/pricing" className="text-[#0058be] font-semibold hover:underline">
                LeadSnipper pricing
              </Link>{" "}
              — three plans in USD and INR, from $19 (₹999) a month.
            </li>
            <li>
              <Link href="/email-deliverability" className="text-[#0058be] font-semibold hover:underline">
                Email deliverability tool
              </Link>{" "}
              — DNS, bounce and complaint signals in one dashboard.
            </li>
            <li>
              <Link href="/blog/best-cold-email-software-2026-comparison" className="text-[#0058be] font-semibold hover:underline">
                Best cold email software comparison
              </Link>{" "}
              — 9 tools compared on price, channels and client workspaces.
            </li>
          </ul>
        </div>
      </section>

      <section className="py-16 border-t border-[#c2c6d6]/20">
        <div className="max-w-[800px] mx-auto px-5 sm:px-6 lg:px-16 text-center">
          <div className="glass-card rounded-3xl border border-[#0058be]/15 p-10">
            <h2 className="font-heading font-bold text-headline-md text-[#131b2e] mb-3">
              {industry.ctaHeadline}
            </h2>
            <p className="text-sm text-[#727785] mb-6">
              {industry.ctaDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="https://app.leadsnipper.com/signup?product=leadsnipper"
                className="btn-primary rounded-full inline-flex items-center justify-center gap-2"
              >
                Start free trial
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/cold-email-software" className="btn-ghost rounded-full">
                Explore cold email software
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </>
  );
}
