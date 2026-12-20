import { Shield, Unplug, Wrench } from "lucide-react";
import React from "react";

import { SectionLabel } from "@/components/home/SectionLabel";
import { WALKTHROUGH_URL } from "@/lib/homeLinks";

const services = [
  {
    icon: Wrench,
    title: "Google Workspace Setup",
    body: "Domains, MX, SPF, DKIM, DMARC, and mailboxes configured.",
  },
  {
    icon: Unplug,
    title: "Inbox Connection Troubleshooting",
    body: "OAuth scopes, SMTP/IMAP ports, and DNS fixes.",
  },
  {
    icon: Shield,
    title: "Microsoft Account Block Support",
    body: "Appeals, remediation, and fast reconnection.",
  },
];

export function HomeSetup() {
  return (
    <section id="setup" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
        <SectionLabel>Setup support</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-heading text-[clamp(30px,4vw,42px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#131b2e]">
          Stuck on setup?{" "}
          <span className="font-display italic text-[#0058be]">
            Hand it to us.
          </span>
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-[#c2c6d6]/50 bg-[#f2f3ff] p-5"
            >
              <span className="mb-3.5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#d9e2ff] text-[#0058be]">
                <service.icon className="h-4.5 w-4.5" />
              </span>
              <h3 className="font-heading text-base font-bold text-[#131b2e]">
                {service.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#424754]">{service.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#c2c6d6]/60 bg-[#f2f3ff] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <span className="inline-flex w-fit rounded-md bg-[#d9e2ff] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-[#0058be]">
              Managed AWS SES
            </span>
            <p className="text-sm font-medium text-[#131b2e]">
              Dedicated IPs and 100k–500k+ monthly sends on a flat retainer.
            </p>
          </div>
          <a
            href={WALKTHROUGH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost min-h-11 shrink-0 !px-4 !py-2 !text-sm"
          >
            Talk About Your Setup
          </a>
        </div>
      </div>
    </section>
  );
}
