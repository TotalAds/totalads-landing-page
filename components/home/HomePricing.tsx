"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import React from "react";

import { SectionLabel } from "@/components/home/SectionLabel";
import { useUserRegion } from "@/hooks/useUserRegion";
import {
  displayPlanPrice,
  displayPlanSecondaryPrice,
  type DisplayCurrency,
} from "@/lib/currency";
import { TRIAL_URL } from "@/lib/homeLinks";
import { APPSUMO_DEAL_URL } from "@/lib/launchLinks";

const plans = [
  {
    id: "starter" as const,
    name: "Starter",
    description: "For your first overseas outreach campaign.",
    limits: ["10 sending mailboxes", "10,000 emails / month"],
    cta: "Get Started",
    href: TRIAL_URL,
    highlighted: false,
  },
  {
    id: "growth" as const,
    name: "Growth",
    description: "For teams splitting sends across inboxes.",
    limits: ["50 sending mailboxes", "100,000 emails / month"],
    cta: "Choose Growth",
    href: TRIAL_URL,
    highlighted: true,
  },
  {
    id: "scale" as const,
    name: "Scale",
    description: "For client campaigns with Sheets sync and PDF reports.",
    limits: ["Unlimited sending mailboxes", "500,000 emails / month"],
    cta: "Talk to Sales",
    href: "/contact",
    highlighted: false,
  },
];

export function HomePricing() {
  const { isIndia } = useUserRegion();
  const currency: DisplayCurrency = isIndia ? "INR" : "USD";

  return (
    <section id="pricing" className="scroll-mt-24 bg-[#f2f3ff] py-16 sm:py-[88px]">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
        <SectionLabel>Pricing</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-heading text-[clamp(30px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#131b2e]">
          Start small. Scale{" "}
          <span className="font-display italic text-[#0058be]">
            when you need to.
          </span>
        </h2>
        <p className="mt-4 text-base leading-[1.6] text-[#424754]">
          Try LeadSnipper free for 14 days. No credit card required.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl bg-white p-7 shadow-sm ${
                plan.highlighted
                  ? "border-2 border-[#2f6feb]"
                  : "border border-[#c2c6d6]/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-xl font-bold text-[#131b2e]">
                    {plan.name}
                  </h3>
                  {plan.highlighted ? (
                    <span className="rounded-full bg-[#d9e2ff] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0058be]">
                      For agencies
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm text-[#424754]">{plan.description}</p>
                <p className="mt-6">
                  <span className="font-heading text-4xl font-bold text-[#131b2e]">
                    {displayPlanPrice(plan.id, currency)}
                  </span>
                  <span className="text-sm text-[#727785]"> /month</span>
                </p>
                <p className="mt-1 text-xs text-[#727785]">
                  {currency === "INR" ? "USD" : "INR"}{" "}
                  {displayPlanSecondaryPrice(plan.id, currency)}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[#131b2e]">
                  {plan.limits.map((limit) => (
                    <li key={limit} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-[#0058be]" />
                      {limit}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={plan.href}
                className={`mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-[10px] text-sm font-semibold ${
                  plan.highlighted
                    ? "bg-[#0058be] text-white hover:bg-[#2170e4]"
                    : "border border-[#c2c6d6] bg-white text-[#131b2e] hover:bg-[#f2f3ff]"
                }`}
              >
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#c2c6d6]/50 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h3 className="font-heading text-lg font-bold text-[#131b2e]">
              Prefer lifetime access?
            </h3>
            <p className="mt-1 text-sm text-[#424754]">
              Available through AppSumo, with limits based on the tier.
            </p>
          </div>
          <a
            href={APPSUMO_DEAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost min-h-12 shrink-0"
          >
            Explore Lifetime Plans
          </a>
        </div>
      </div>
    </section>
  );
}
