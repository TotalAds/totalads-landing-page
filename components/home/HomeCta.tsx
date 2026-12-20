import Link from "next/link";
import React from "react";

import { TRIAL_URL, WALKTHROUGH_URL } from "@/lib/homeLinks";

export function HomeCta() {
  return (
    <section className="bg-[#f2f3ff] py-16 sm:py-[88px]">
      <div className="mx-auto max-w-[1040px] px-5 text-center sm:px-6">
        <h2 className="mx-auto max-w-2xl font-heading text-[clamp(30px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#131b2e]">
          Send your next client campaign with a{" "}
          <span className="font-display italic text-[#0058be]">safety net.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-[1.6] text-[#424754]">
          For agencies and recruiters selling to clients abroad. Verify the
          list, limit every mailbox, and pause when bounces climb.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link href={TRIAL_URL} className="btn-primary min-h-12">
            Start Free 14-Day Trial
          </Link>
          <a
            href={WALKTHROUGH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost min-h-12"
          >
            Book an Agency Walkthrough
          </a>
        </div>
        <p className="mt-4 text-sm text-[#727785]">No credit card required.</p>
      </div>
    </section>
  );
}
