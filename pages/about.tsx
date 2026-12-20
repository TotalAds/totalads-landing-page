"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Code2,
  Linkedin,
  Mail,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import FounderPic from "@/asset/founder_pic.png";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";
import SEO from "@/components/SEO";
import { Navbar } from "@/components/ui/navbar";

const whatWeBuild = [
  {
    icon: <Mail className="w-5 h-5" />,
    color: "#0058be",
    title: "Cold email software",
    desc: "LeadSnipper is cold email for agencies and recruiters selling to clients abroad. Verify the list, limit every mailbox, and pause when bounces climb.",
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    color: "#0058be",
    title: "Client workspaces",
    desc: "Keep each client's mailboxes, lists and campaigns separate. Email only, with no white-label.",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    color: "#b75b00",
    title: "List verification",
    desc: "Reoon checks run before launch. Invalid and risky addresses stay out of a live campaign. Bring your own Reoon key.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    color: "#10b981",
    title: "Mailbox limits",
    desc: "Daily caps, delays and sender rotation so one inbox does not carry a client's whole campaign.",
  },
  {
    icon: <Wrench className="w-5 h-5" />,
    color: "#0058be",
    title: "Setup support",
    desc: "Google Workspace setup, inbox connection troubleshooting, and Microsoft account block support when the technical work is slowing you down.",
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    color: "#131b2e",
    title: "Campaign reports",
    desc: "Analytics and PDF reports on eligible plans, so a client update is not a pile of screenshots.",
  },
];

const principles = [
  {
    icon: <Building2 className="w-5 h-5" />,
    color: "#0058be",
    title: "Protect the client domain",
    desc: "Agencies and recruiters sell the client's work. The sending domain has to survive a bad list.",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    color: "#b75b00",
    title: "Verify before send",
    desc: "Invalid and risky addresses stay out of a live campaign. Reoon checks run with your own Reoon key.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    color: "#10b981",
    title: "Limit every mailbox",
    desc: "Daily caps, delays and rotation keep one inbox from carrying a client's whole campaign.",
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    color: "#8b5cf6",
    title: "Pause when bounces climb",
    desc: "A campaign stops when bounce or complaint limits are reached, and stays paused until you acknowledge it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SEO pageKey="about" />
      <Navbar />

      {/* Hero */}
      <section className="hero-bg dot-grid pt-32 pb-20">
        <div className="max-w-[800px] mx-auto px-5 sm:px-6 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag justify-center mb-6">About Us</span>
            <h1 className="font-heading font-extrabold text-[#131b2e] mt-6">
              <span className="block text-3xl md:text-display-lg leading-[1.1] tracking-tight">
                Cold email for agencies
              </span>
              <span className="block font-display italic text-[#0058be] text-3xl md:text-display-hero mt-2">
                and recruiters.
              </span>
            </h1>
            <p className="text-body-lg text-[#424754] mt-6 max-w-2xl mx-auto leading-relaxed">
              LeadSnipper helps agencies and recruiters selling to clients abroad
              verify the list, limit every mailbox, and pause when bounces climb.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── About the Founder ─── */}
      <section className="py-24 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="section-tag mb-8">The Founder</span>

            <div className="grid md:grid-cols-5 gap-10 mt-8 items-start">
              {/* Left — Founder card */}
              <div className="md:col-span-2">
                <div className="glass-card rounded-2xl border border-[#c2c6d6]/15 p-6 text-center">
                  <div className="w-28 h-28 rounded-full mx-auto mb-5 overflow-hidden ring-4 ring-[#0058be]/10">
                    <Image
                      src={FounderPic}
                      alt="Rehan Qureshi — Founder of LeadSnipper"
                      width={112}
                      height={112}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#131b2e]">
                    Rehan Qureshi
                  </h3>
                  <p className="text-xs text-[#727785] mt-1">
                    Founder &amp; CEO
                  </p>
                  <p className="text-xs text-[#727785] mt-0.5">
                    Software Developer · 5+ yrs in Startups
                  </p>

                  <div className="flex items-center justify-center gap-3 mt-5">
                    <a
                      href="https://www.linkedin.com/in/mrqdev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg border border-[#c2c6d6]/30 flex items-center justify-center text-[#727785] hover:text-[#0058be] hover:border-[#0058be]/30 hover:bg-[#0058be]/[0.04] transition-all"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href="mailto:rehan@leadsnipper.com"
                      className="w-9 h-9 rounded-lg border border-[#c2c6d6]/30 flex items-center justify-center text-[#727785] hover:text-[#0058be] hover:border-[#0058be]/30 hover:bg-[#0058be]/[0.04] transition-all"
                      aria-label="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right — Story */}
              <div className="md:col-span-3 space-y-5 text-body-md text-[#424754] leading-relaxed">
                <p>
                  I&apos;ve spent the last 5 years as a software developer,
                  building products and internal tools for startup teams.
                </p>
                <p>
                  Agencies and recruiters selling to clients abroad kept
                  hitting the same wall: a cold campaign is easy to start, and
                  a client domain is easy to burn.
                </p>
                <p>
                  One unverified list, one mailbox sending too fast, or one
                  bounce spike can take a client&apos;s outreach offline. The
                  tool should stop that before it sends.
                </p>
                <p className="font-medium text-[#131b2e]">
                  That&apos;s why I started LeadSnipper.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── About LeadSnipper ─── */}
      <section className="py-24 section-blue border-t border-[#c2c6d6]/20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="section-tag justify-center mb-6">The Company</span>

            <div className="glass-card rounded-3xl border border-[#0058be]/10 p-8 md:p-12 mt-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0058be]/[0.03] via-transparent to-[#8b5cf6]/[0.02] pointer-events-none" />
              <div className="relative space-y-6 text-body-md text-[#424754] leading-relaxed">
                <h2 className="font-heading font-bold text-headline-md text-[#131b2e]">
                  Cold email for agencies and recruiters{" "}
                  <span className="font-display italic text-[#0058be]">
                    selling to clients abroad.
                  </span>
                </h2>
                <p>
                  LeadSnipper is cold email software for agencies and recruiters
                  selling to clients abroad. Send from mailboxes you control —
                  Google Workspace, Microsoft 365, Zoho or SMTP, plus Managed AWS
                  SES — then verify every list, limit every mailbox, and pause a
                  campaign when bounces or complaints climb.
                </p>
                <p>
                  If setup is the blocker, we help with Google Workspace,
                  inbox connections, Microsoft account blocks, and Managed AWS
                  SES. The product stays email only.
                </p>
                <p className="rounded-xl border border-[#c2c6d6]/30 bg-white/60 px-4 py-3 text-sm text-[#424754]">
                  <span className="font-medium text-[#131b2e]">Not Leads-Sniper.</span>{" "}
                  LeadSnipper (one word) is not affiliated with Leads-Sniper /
                  Leads Sniper, a Google Maps scraping product. We build cold
                  email deliverability software at leadsnipper.com.
                </p>
                <p className="font-medium text-[#131b2e]">
                  One bad list should not burn a client&apos;s domain. That is
                  the job.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── What We Build ─── */}
      <section className="py-24 section-warm border-t border-[#c2c6d6]/20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-tag justify-center mb-6">
              What We Build
            </span>
                <h2 className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6">
              What we build for{" "}
              <span className="font-display italic text-[#0058be]">
                client outbound.
              </span>
            </h2>
            <p className="text-body-md text-[#727785] mt-4 max-w-xl mx-auto">
              Software for agencies and recruiters, plus setup help when
              domains, inboxes or DNS are in the way.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whatWeBuild.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-[#c2c6d6]/15"
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ color: item.color, background: `${item.color}10` }}
                >
                  {item.icon}
                </span>
                <h3 className="font-heading font-bold text-[15px] text-[#131b2e] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#727785] leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Our Principles ─── */}
      <section className="py-24 section-mesh border-t border-[#c2c6d6]/20">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="section-tag justify-center mb-6">
              How We Think
            </span>
            <h2 className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6">
              Principles, not platitudes.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {principles.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-[#c2c6d6]/15"
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ color: v.color, background: `${v.color}10` }}
                >
                  {v.icon}
                </span>
                <h3 className="font-heading font-bold text-[15px] text-[#131b2e] mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-[#727785] leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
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
              <h2 className="font-heading font-bold text-headline-md text-[#131b2e] mb-3">
                Want to chat?{" "}
                <span className="font-display italic text-[#0058be]">
                  I&apos;m always up for it.
                </span>
              </h2>
              <p className="text-sm text-[#727785] mb-6 max-w-lg mx-auto">
                Talk through a client campaign, mailbox limits, or setup —
                grab time on my calendar.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://cal.com/heyrehan/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary rounded-full text-sm inline-flex items-center justify-center gap-2"
                >
                  Book 30-min call
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="btn-ghost rounded-full text-sm"
                >
                  Send a message →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </>
  );
}
