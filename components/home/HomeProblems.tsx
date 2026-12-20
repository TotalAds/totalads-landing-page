import { CheckCircle2, X } from "lucide-react";
import React from "react";

import { SectionLabel } from "@/components/home/SectionLabel";

const rows = [
  {
    breakTitle: "Dirty lists burn domains",
    breakBody: "Dead addresses trigger day-one bounces.",
    fixTitle: "Verify before launch",
    fixBody: "Reoon flags risky emails before sending.",
  },
  {
    breakTitle: "One mailbox does all the work",
    breakBody: "A single inbox carries the load and gets throttled.",
    fixTitle: "Limit and rotate each inbox",
    fixBody: "Set daily caps and delays per mailbox.",
  },
  {
    breakTitle: "You find out on Monday",
    breakBody: "Weekend spikes ruin reputation before you notice.",
    fixTitle: "Auto-pause until you acknowledge",
    fixBody: "Sending stops the moment limits are crossed.",
  },
  {
    breakTitle: "Client asks for an update",
    breakBody: "You stitch screenshots and spreadsheets together.",
    fixTitle: "Analytics and PDF reports",
    fixBody: "Shareable campaign reports on eligible plans.",
  },
];

export function HomeProblems() {
  return (
    <section id="problems" className="scroll-mt-24 bg-[#f2f3ff] py-16 sm:py-20">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
        <SectionLabel>The problem</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-heading text-[clamp(30px,4vw,42px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#131b2e]">
          More clients shouldn&apos;t mean more{" "}
          <span className="font-display italic text-[#0058be]">
            outbound chaos.
          </span>
        </h2>

        <div className="mt-10 space-y-3.5">
          {rows.map((row) => (
            <article
              key={row.breakTitle}
              className="grid overflow-hidden rounded-2xl border border-[#c2c6d6]/50 bg-white shadow-sm md:grid-cols-2"
            >
              <div className="flex items-start gap-3 border-b border-[#c2c6d6]/40 bg-[#ffdad6]/35 p-5 md:border-r md:border-b-0">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-[#ba1a1a]" />
                <div>
                  <h3 className="font-heading text-base font-bold text-[#131b2e]">
                    {row.breakTitle}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#424754]">{row.breakBody}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0058be]" />
                <div>
                  <h3 className="font-heading text-base font-bold text-[#131b2e]">
                    {row.fixTitle}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#424754]">{row.fixBody}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
