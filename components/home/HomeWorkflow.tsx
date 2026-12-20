import { FileCheck, Mail, Monitor, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import React from "react";

import { SectionLabel } from "@/components/home/SectionLabel";
import { TRIAL_URL } from "@/lib/homeLinks";

const steps = [
  { n: "01", title: "Connect your inboxes", icon: Mail },
  { n: "02", title: "Import and verify CSV", icon: FileCheck },
  { n: "03", title: "Build sequence and limits", icon: SlidersHorizontal },
  { n: "04", title: "Monitor and export reports", icon: Monitor },
];

export function HomeWorkflow() {
  return (
    <section id="workflow" className="bg-[#f2f3ff] py-16 sm:py-20">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
        <SectionLabel>Workflow</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-heading text-[clamp(30px,4vw,42px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#131b2e]">
          From lead list to{" "}
          <span className="font-display italic text-[#0058be]">
            campaign report.
          </span>
        </h2>

        <ol className="relative mt-10 mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          <div className="pointer-events-none absolute top-8 right-12 left-12 hidden h-0.5 bg-[#c2c6d6]/50 lg:block" />
          {steps.map((step) => (
            <li
              key={step.n}
              className="relative z-10 flex items-center gap-3.5 rounded-2xl border border-[#c2c6d6]/60 bg-white p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d9e2ff] text-[#0058be]">
                <step.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#0058be]">
                  {step.n}
                </p>
                <p className="font-heading text-sm font-bold text-[#131b2e]">
                  {step.title}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <Link href={TRIAL_URL} className="btn-primary min-h-12 w-full sm:w-auto">
          Start Your 14-Day Trial
        </Link>
      </div>
    </section>
  );
}
