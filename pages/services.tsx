import { motion } from "framer-motion";
import { Mail, Server, ShieldCheck, Wrench } from "lucide-react";
import Link from "next/link";
import React from "react";

import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";
import SEO from "@/components/SEO";
import { Navbar } from "@/components/ui/navbar";

const services = [
  {
    icon: <Mail className="w-5 h-5" />,
    color: "#0058be",
    title: "Campaign setup",
    href: "/services/lead-generation",
    desc: "Setup help for agencies and recruiters selling to clients abroad. Connect mailboxes, verify the list, set mailbox limits, and launch with a bounce pause.",
    results: ["Verify before send", "Cap every mailbox", "Pause when bounces climb"],
    deliverables: [
      "Mailbox and domain connection",
      "List verification with your Reoon key",
      "Daily caps and sending delays",
      "First campaign walkthrough",
    ],
  },
  {
    icon: <Server className="w-5 h-5" />,
    color: "#0058be",
    title: "Managed AWS SES",
    href: "/cold-email-infrastructure",
    desc: "Need Amazon SES? Add Managed AWS SES, or ask us to set up a custom SES connection on request. Connecting your own AWS SES account is not self-serve.",
    results: ["Managed SES add-on", "Custom connection on request"],
    deliverables: [
      "Managed AWS SES setup",
      "SPF, DKIM and DMARC checks",
      "Sending IP and domain review",
      "Handover into LeadSnipper",
    ],
  },
  {
    icon: <Wrench className="w-5 h-5" />,
    color: "#b75b00",
    title: "Inbox and Workspace setup",
    href: "/contact",
    desc: "Google Workspace setup, inbox connection troubleshooting, and Microsoft account block support when the technical work is slowing a client campaign down.",
    results: ["Workspace mailboxes", "Microsoft account blocks"],
    deliverables: [
      "Google Workspace mailbox setup",
      "Inbox connection troubleshooting",
      "Microsoft account block support",
      "DNS checks before the first send",
    ],
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    color: "#10b981",
    title: "Domain protection review",
    href: "/email-deliverability",
    desc: "Review SPF, DKIM, DMARC, bounce rates and complaint signals so a client domain is not burned by the next campaign.",
    results: ["Domain health checks", "Bounce pause review"],
    deliverables: [
      "SPF, DKIM and DMARC review",
      "Bounce and complaint limits",
      "Mailbox cap recommendations",
      "Campaign pause walkthrough",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Setup Help for Agencies and Recruiters | LeadSnipper"
        description="Setup help for agencies and recruiters selling to clients abroad: mailboxes, list verification, mailbox limits, bounce pauses, and Managed AWS SES."
        canonical="https://leadsnipper.com/services"
      />
      <Navbar />

      <section className="hero-bg dot-grid pt-32 pb-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag justify-center mb-6">Setup help</span>
            <h1 className="font-heading font-extrabold text-[#131b2e] mt-6">
              <span className="block text-3xl md:text-display-lg leading-[1.1] tracking-tight">
                Need a hand with setup?
              </span>
              <span className="block font-display italic text-[#0058be] text-3xl md:text-display-hero mt-2">
                Keep the client domain safe.
              </span>
            </h1>
            <p className="text-body-lg text-[#424754] mt-6 max-w-2xl mx-auto leading-relaxed">
              LeadSnipper is cold email for agencies and recruiters selling to
              clients abroad. If domains, inboxes or DNS are in the way, we help
              you verify the list, limit every mailbox, and pause when bounces
              climb.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Link href="/pricing" className="btn-ghost btn-hero">
                See pricing →
              </Link>
              <a
                href="https://cal.com/heyrehan/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber btn-hero"
              >
                Book a walkthrough →
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-16 space-y-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.03 }}
              viewport={{ once: true }}
              className="glass-card glass-card-hover rounded-2xl border border-[#c2c6d6]/15 p-8 md:p-10"
            >
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ color: service.color, background: `${service.color}10` }}
                    >
                      {service.icon}
                    </span>
                    <h2 className="font-heading font-bold text-xl text-[#131b2e]">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-body-md text-[#424754] leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.results.map((r) => (
                      <span key={r} className="result-badge">
                        {r}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#0058be] hover:underline"
                  >
                    Learn more →
                  </Link>
                </div>

                <div className="md:border-l md:border-[#c2c6d6]/20 md:pl-8">
                  <p className="font-mono text-[10px] text-[#727785] uppercase tracking-widest mb-3">
                    What you get
                  </p>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-[#131b2e]">
                        <svg
                          className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </>
  );
}
