import { Briefcase, Building2 } from "lucide-react";
import React from "react";

import { SectionLabel } from "@/components/home/SectionLabel";

export function HomeAudience() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
        <SectionLabel>Who it&apos;s for</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-heading text-[clamp(30px,4vw,42px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#131b2e]">
          Built for agencies and recruiters that sell to{" "}
          <span className="font-display italic text-[#0058be]">
            clients abroad.
          </span>
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="flex flex-col justify-between rounded-2xl border border-[#c2c6d6]/60 bg-[#f2f3ff] p-6">
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#d9e2ff] text-[#0058be]">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#131b2e]">
                    Agencies
                  </h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#727785]">
                  Workspaces
                </span>
              </div>
              <ul className="mb-5 flex flex-wrap gap-2">
                {["Client A", "Client B", "Client C"].map((client) => (
                  <li
                    key={client}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#c2c6d6]/50 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#131b2e]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0058be]" />
                    {client}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm leading-relaxed text-[#424754]">
              Separate client mailboxes, lists, and permissions. CSV, Google
              Sheets, and API sync on supported plans.
            </p>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-[#c2c6d6]/60 bg-[#f2f3ff] p-6">
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#d9e2ff] text-[#0058be]">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#131b2e]">
                    Recruiters
                  </h3>
                </div>
                <span className="rounded-full bg-[#d9e2ff] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0058be]">
                  clients, not candidates
                </span>
              </div>
              <ul className="mb-5 flex flex-wrap gap-2">
                {["{{role}}", "{{company}}", "Follow-ups"].map((chip) => (
                  <li
                    key={chip}
                    className="rounded-lg border border-[#c2c6d6]/50 bg-white px-3 py-1.5 font-mono text-xs text-[#131b2e]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm leading-relaxed text-[#424754]">
              Upload open roles as a CSV and automate client outreach, so your
              time goes to replies.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
