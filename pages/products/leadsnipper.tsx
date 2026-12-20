"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Building2,
  CheckCircle2,
  Flame,
  Globe,
  Inbox,
  Send,
  PenLine,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import React from "react";

import LastUpdated from "@/components/LastUpdated";
import SpeakableAnswer from "@/components/SpeakableAnswer";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import { productFaqs } from "@/lib/faqs";
import Footer from "@/components/sections/Footer";
import SEO from "@/components/SEO";
import { Navbar } from "@/components/ui/navbar";
import {
  displayPlanPrice,
  displayPlanSecondaryPrice,
  type DisplayCurrency,
} from "@/lib/currency";
import { useUserRegion } from "@/hooks/useUserRegion";

const features = [
  {
    icon: <Building2 className="w-5 h-5" />,
    color: "#0058be",
    title: "Client Workspaces",
    desc: "Keep each client in a separate workspace with its own mailboxes and domains. Send from your own Google Workspace, Microsoft 365, Zoho or SMTP mailboxes. No white-label.",
    badge: "Core",
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    color: "#2170e4",
    title: "Domain Health Dashboard",
    desc: "SPF, DKIM, DMARC, MX, and blocklist checks beside bounce, complaint, and provider signals. Results say when data is missing. This is not an inbox-placement score.",
    badge: "Core",
  },
  {
    icon: <Flame className="w-5 h-5" />,
    color: "#8b5cf6",
    title: "Deliverability Pacing",
    desc: "Daily caps and multi-day volume pacing tied to domain health — automatically pauses if bounce or complaint rates spike.",
    badge: "Deliverability",
  },
  {
    icon: <CheckCircle2 className="w-5 h-5" />,
    color: "#10b981",
    title: "Reoon Email Verification",
    desc: "Built into the upload flow. Catch-all detection, disposable domain flagging, syntax validation. No more bounce disasters on cold lists.",
    badge: "Deliverability",
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    color: "#b75b00",
    title: "Analytics & PDF Reports",
    desc: "Open rates, reply rates, bounce tracking, domain-level breakdown. Export professional PDF reports for clients or leadership — agency-ready.",
    badge: "Analytics",
  },
  {
    icon: <PenLine className="w-5 h-5" />,
    color: "#0058be",
    title: "AI Email Writer",
    desc: "Generate campaign drafts from your ICP and offer. A/B test subject lines. Adjust tone, length, and personalisation level.",
    badge: "AI",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    color: "#131b2e",
    title: "Multi-Domain Management",
    desc: "Manage multiple sending domains from one dashboard. Perfect for agencies running outreach across client accounts.",
    badge: "Scale",
  },
];

const outcomes = [
  {
    icon: <Send className="w-5 h-5" />,
    title: "Campaigns ready to scale",
    desc: "Build sequences, set sending caps, and keep every mailbox working toward the same campaign goal.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "A clear health signal",
    desc: "See authentication, bounces, complaints, and reputation signals before a small problem becomes a blocked domain.",
  },
  {
    icon: <Inbox className="w-5 h-5" />,
    title: "Replies you can act on",
    desc: "Track replies and campaign performance in one place, so the next decision is obvious instead of buried in a spreadsheet.",
  },
];

const reasons = [
  ["Your sending identity", "Connect your own Google Workspace, Microsoft 365, Zoho or SMTP mailboxes. Need Amazon SES? Add Managed AWS SES, or ask us for a custom SES connection on request."],
  ["Guardrails before damage", "Verification, daily caps, inbox rotation, and auto-pause work together to protect the domains your business depends on."],
  ["One operational view", "Campaign activity and domain health live alongside each other, so you can spot risk and adjust before you lose momentum."],
];

const Check = () => (
  <svg className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

type ProductPlan = {
  id: "starter" | "growth" | "scale";
  name: string;
  desc: string;
  mailboxesLabel: string;
  volumeLabel: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge: string | null;
};

const PRODUCT_PLANS: ProductPlan[] = [
  {
    id: "starter",
    name: "Starter",
    desc: "For a small agency or recruiting desk.",
    mailboxesLabel: "10 sending mailboxes",
    volumeLabel: "10,000 emails / month",
    features: [
      "10 sending mailboxes",
      "10,000 emails / month",
      "Custom domain sending",
      "3 custom domains",
      "Built-in AI email writer",
      "Use your Reoon account for verification",
      "Campaign analytics",
    ],
    cta: "Get Started",
    highlighted: false,
    badge: null,
  },
  {
    id: "growth",
    name: "Growth",
    desc: "For agencies and recruiters running several clients.",
    mailboxesLabel: "50 sending mailboxes",
    volumeLabel: "100,000 emails / month",
    features: [
      "50 sending mailboxes",
      "100,000 emails / month",
      "Everything in Starter",
      "10 custom domains",
      "Advanced analytics + PDF export",
      "Smart send-time scheduling",
      "Priority support",
    ],
    cta: "Get Started",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    id: "scale",
    name: "Scale",
    desc: "For high-volume client outbound.",
    mailboxesLabel: "Unlimited sending mailboxes",
    volumeLabel: "500,000 emails / month",
    features: [
      "Unlimited sending mailboxes",
      "500,000 emails / month",
      "Everything in Growth",
      "Unlimited custom domains",
      "Dedicated SES setup",
      "Dedicated CSM + onboarding",
      "SLA-backed deliverability",
      "Quarterly strategy review",
    ],
    cta: "Talk to Sales",
    highlighted: false,
    badge: null,
  },
];

function LeadSnipperPricing() {
  const { isIndia } = useUserRegion();
  const displayCurrency: DisplayCurrency = isIndia ? "INR" : "USD";

  return (
    <section className="py-24 section-mesh border-t border-[#c2c6d6]/20">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="section-tag justify-center mb-6">Pricing</span>
          <h2 className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6">
            Simple pricing.{" "}
            <span className="font-display italic text-[#0058be]">Built for deliverability.</span>
          </h2>
          <p className="text-body-md text-[#727785] max-w-xl mx-auto mt-4">
            Three plans. Mailbox-aware limits. Email only, with a separate workspace per client.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-3 gap-5"
        >
          {PRODUCT_PLANS.map((plan) => {
            const primary = displayPlanPrice(plan.id, displayCurrency);
            const secondary = displayPlanSecondaryPrice(plan.id, displayCurrency);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`relative glass-card rounded-2xl p-7 transition-all hover:-translate-y-1 hover:shadow-lg ${
                  plan.highlighted
                    ? "border-2 border-[#0058be] shadow-md"
                    : "border border-[#c2c6d6]/20"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0058be] text-white px-3 py-0.5 rounded-full text-[10px] font-mono font-medium whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}
                <h3 className="font-heading font-bold text-[15px] text-[#131b2e] mb-1 mt-1">
                  {plan.name}
                </h3>
                <p className="text-xs text-[#727785] mb-4">{plan.desc}</p>
                <div className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-bold text-2xl text-[#0058be]">
                      {primary}
                    </span>
                    <span className="text-sm text-[#727785]">/mo</span>
                  </div>
                  <div className="text-xs text-[#727785] mt-0.5">
                    {displayCurrency === "INR" ? "USD:" : "INR:"} {secondary}
                  </div>
                </div>
                <div className="text-[11px] font-mono text-[#424754] space-y-0.5 mb-4">
                  <div>{plan.mailboxesLabel}</div>
                  <div>{plan.volumeLabel}</div>
                </div>
                <Link
                  href={
                    plan.cta === "Talk to Sales"
                      ? "/contact"
                      : "https://app.leadsnipper.com/signup?product=leadsnipper"
                  }
                  className={`block w-full py-2.5 rounded-xl text-sm font-heading font-semibold text-center transition mb-5 ${
                    plan.highlighted
                      ? "btn-primary"
                      : "border border-[#0058be]/30 text-[#0058be] hover:bg-[#0058be]/[0.04]"
                  }`}
                >
                  {plan.cta}
                </Link>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-[#424754]">
                      <Check /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="text-center text-[10px] font-mono text-[#727785] max-w-2xl mx-auto mt-10 leading-relaxed">
          LeadSnipper sends through your connected mailboxes. Managed AWS SES is an optional
          ₹4,999/month add-on; a custom connection to your own SES account is set up on request.
        </p>

        <div className="flex justify-center mt-6 gap-6 flex-wrap">
          <Link
            href="/savings-calculator"
            className="text-sm font-heading font-semibold text-[#0058be] hover:text-[#2170e4] underline underline-offset-4 transition"
          >
            Calculate your savings vs Instantly / Smartlead →
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-heading font-semibold text-[#727785] hover:text-[#0058be] underline underline-offset-4 transition"
          >
            See full pricing comparison →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function LeadSnipperProduct() {
  return (
    <>
      <SEO pageKey="leadsnipper" structuredDataTypes={["organization", "softwareApplication", "product"]} />
      <Navbar />

      {/* Hero */}
      <section className="hero-bg dot-grid pt-32 pb-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge-live mb-6">LIVE</span>
            <h1 className="font-heading font-extrabold text-[#131b2e] mt-6">
              <span className="block text-3xl md:text-display-lg leading-[1.1] tracking-tight">
                Cold email that protects
              </span>
              <span className="block font-display italic text-[#0058be] text-3xl md:text-display-hero mt-2">
                the domains you own.
              </span>
            </h1>
            <div className="max-w-2xl mx-auto text-left">
              <SpeakableAnswer>
                LeadSnipper is cold email software for agencies and recruiters
                selling to clients abroad. Verify every list, limit every mailbox,
                and pause a campaign when bounces or complaints climb. LeadSnipper
                keeps each client in a separate workspace and starts at $19 (₹999)
                a month with a 14-day trial.
              </SpeakableAnswer>
              <LastUpdated className="mt-4 text-center" />
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Link
                href="https://app.leadsnipper.com/signup?product=leadsnipper"
                className="btn-primary btn-hero"
              >
                Start a 14-day trial
              </Link>
              <Link href="/pricing" className="btn-ghost btn-hero">
                See pricing →
              </Link>
            </div>
            <div className="mt-10 grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3 sm:text-center mx-auto">
              {outcomes.map((outcome) => (
                <div key={outcome.title} className="rounded-2xl border border-[#0058be]/10 bg-white/70 p-4 shadow-sm">
                  <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#0058be]/[0.08] text-[#0058be] sm:mb-3">{outcome.icon}</span>
                  <h2 className="font-heading text-sm font-bold text-[#131b2e]">{outcome.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#727785]">{outcome.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-[#f2f3ff]/30 border-t border-[#c2c6d6]/20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="section-tag justify-center mb-6">Features</span>
            <h2 className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6">
              Everything you need.{" "}
              <span className="font-display italic text-[#0058be]">Nothing you don&apos;t.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover p-6 rounded-2xl"
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ color: f.color, background: `${f.color}10` }}
                  >
                    {f.icon}
                  </span>
                  <span className="font-mono text-[10px] text-[#0058be] bg-[#0058be]/[0.06] px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {f.badge}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-[15px] text-[#131b2e] mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-[#727785] leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why LeadSnipper */}
      <section className="py-24 bg-[#faf8ff] border-t border-[#c2c6d6]/20">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-tag justify-center mb-6">Why LeadSnipper</span>
            <h2 className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6">
              More sends, with more{" "}
              <span className="font-display italic text-[#0058be]">control.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-body-md leading-relaxed text-[#727785]">
              Cold email works when your infrastructure, sending behavior, and list quality work together. LeadSnipper keeps those decisions in one place.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="grid overflow-hidden rounded-3xl border border-[#c2c6d6]/20 bg-white md:grid-cols-[.9fr_1.1fr]"
          >
            <div className="bg-[#131b2e] p-7 text-white md:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9eb6e0]">The sending loop</p>
              <div className="mt-7 space-y-3">
                {[
                  ["Verify", "Check list quality before the send"],
                  ["Launch", "Sequence with caps and timing rules"],
                  ["Protect", "Pause and adjust when risk rises"],
                  ["Learn", "Turn replies and health signals into the next move"],
                ].map(([step, label], index) => (
                  <div key={step} className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#9eb6e0]/30 font-mono text-xs text-[#9eb6e0]">0{index + 1}</span>
                    <div>
                      <p className="font-heading font-bold">{step}</p>
                      <p className="text-sm text-white/65">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-8 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/75">A better send is not a single setting. It is a repeatable system you can see, control, and improve.</p>
            </div>
            <div className="divide-y divide-[#c2c6d6]/25">
              {reasons.map(([title, description], index) => (
                <div key={title} className="p-6 md:p-7">
                  <span className="font-mono text-[11px] text-[#0058be]">0{index + 1}</span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#131b2e]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#727785]">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What's included / not for / sources */}
      <section className="py-20 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-6 lg:px-16">
          <h2 id="whats-included" className="font-heading font-bold text-headline-md text-[#131b2e] mb-4">
            What is included in LeadSnipper, and who is it not for?
          </h2>
          <p className="text-body-md text-[#424754] leading-relaxed mb-6">
            LeadSnipper includes every item below on paid plans from $19 (₹999) a month.
            LeadSnipper is not for teams that need LinkedIn, calling or SMS steps, a
            built-in contact database, or white-label client portals — LeadSnipper is
            email-only and brings no lead data.
          </p>
          <ul className="space-y-3 mb-8">
            {[
              "Google Workspace, Microsoft 365, Zoho and SMTP/IMAP mailbox connection",
              "Separate workspace per client, with its own mailboxes and domains",
              "Reoon verification before send (bring your own Reoon key)",
              "Per-mailbox daily caps, sender rotation and bounce/complaint auto-pause",
              "SPF, DKIM, DMARC, bounce and complaint monitoring in one dashboard",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm text-[#424754] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-sm text-[#424754] leading-relaxed">
            Deliverability thresholds on this page follow{" "}
            <a href="https://support.google.com/a/answer/14229414" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-semibold hover:underline">
              Google&apos;s email sender guidelines
            </a>{" "}
            and{" "}
            <a href="https://docs.aws.amazon.com/ses/latest/dg/monitor-sending-activity.html" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-semibold hover:underline">
              Amazon SES sending guidance
            </a>
            . Compare plans on{" "}
            <Link href="/pricing" className="text-[#0058be] font-semibold hover:underline">LeadSnipper pricing</Link>
            , estimate savings in the{" "}
            <Link href="/savings-calculator" className="text-[#0058be] font-semibold hover:underline">cost calculator</Link>
            , or read the{" "}
            <Link href="/blog/best-cold-email-software-2026-comparison" className="text-[#0058be] font-semibold hover:underline">cold email software comparison</Link>
            .
          </p>
        </div>
      </section>

      {/* Pricing — single product table */}
      <LeadSnipperPricing />

      {/* FAQ */}
      <FAQSection faqs={productFaqs} />

      {/* CTA */}
      <CTASection />

      <Footer />
    </>
  );
}
