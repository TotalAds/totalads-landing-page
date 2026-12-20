"use client";

import {
  Gauge,
  PauseCircle,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

import { DEMO_VIDEO_SRC, TRIAL_URL, WALKTHROUGH_URL } from "@/lib/homeLinks";

const providers = ["Google Workspace", "Microsoft 365", "Zoho", "Custom SMTP"];

const mailboxes = [
  { name: "Inbox A", sent: 38, cap: 40 },
  { name: "Inbox B", sent: 32, cap: 40 },
  { name: "Inbox C", sent: 29, cap: 40 },
];

const safeguards = [
  { icon: ShieldCheck, label: "Verify every lead first" },
  { icon: Gauge, label: "Limit and pace mailboxes" },
  { icon: PauseCircle, label: "Pause on bounce spikes" },
];

export function HomeHero() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <section className="border-b border-[#c2c6d6]/30 bg-white pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="font-heading text-[clamp(34px,5.2vw,48px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#131b2e]">
              One bad list can burn a client&apos;s domain. We stop it{" "}
              <span className="font-display italic text-[#0058be]">
                before it sends.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-[1.55] text-[#424754]">
              For agencies and recruiters selling to clients abroad. Verify the
              list. Limit every mailbox. Pause the campaign when bounces climb.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={TRIAL_URL}
                className="btn-primary min-h-12 w-full whitespace-nowrap sm:w-auto"
              >
                Start Free 14-Day Trial
              </Link>
              <a
                href={WALKTHROUGH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost min-h-12 w-full whitespace-nowrap sm:w-auto"
              >
                Book an Agency Walkthrough
              </a>
            </div>
            <p className="mt-4 text-sm text-[#727785]">No credit card required.</p>
          </div>

          <aside className="rounded-2xl border border-[#c2c6d6]/60 bg-white p-5 shadow-sm sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#c2c6d6]/40 pb-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#0058be]" />
                <span className="truncate font-heading text-sm font-bold text-[#131b2e]">
                  US SaaS founders · Client A
                </span>
              </div>
              <span className="rounded-full bg-[#eaedff] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0058be]">
                Example
              </span>
            </div>

            {showDemo ? (
              <div className="relative mb-4 aspect-video overflow-hidden rounded-xl bg-[#0e1424]">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={DEMO_VIDEO_SRC}
                  title="LeadSnipper product demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {mailboxes.map((box) => (
                    <div
                      key={box.name}
                      className="rounded-xl border border-[#c2c6d6]/40 bg-[#f2f3ff] p-3"
                    >
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-heading font-bold text-[#131b2e]">
                          {box.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#727785]">
                          {box.sent}/{box.cap}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#e2e7ff]">
                        <div
                          className="h-full rounded-full bg-[#0058be]"
                          style={{ width: `${(box.sent / box.cap) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-[#c2c6d6]/40 bg-[#f2f3ff] p-3.5">
                  <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#727785]">
                      Bounce meter
                    </span>
                    <span className="font-mono">
                      <span className="font-semibold text-[#ba1a1a]">3.4%</span>
                      <span className="text-[#727785]"> / limit 3%</span>
                    </span>
                  </div>
                  <div className="relative h-2.5 overflow-hidden rounded-full bg-[#e2e7ff]">
                    <div
                      className="h-full rounded-full bg-[#ba1a1a]"
                      style={{ width: "85%" }}
                    />
                    <span
                      className="absolute top-0 bottom-0 w-0.5 bg-[#131b2e]"
                      style={{ left: "75%" }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#ba1a1a]/20 bg-[#ffdad6]/70 px-3.5 py-2.5">
                  <PauseCircle className="h-4.5 w-4.5 shrink-0 text-[#ba1a1a]" />
                  <p className="font-heading text-xs font-bold text-[#93000a] sm:text-sm">
                    Paused automatically — bounce rate exceeded 3%
                  </p>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowDemo((value) => !value)}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-[#c2c6d6]/60 bg-white text-sm font-semibold text-[#0058be] hover:bg-[#f2f3ff]"
            >
              <PlayCircle className="h-4 w-4" />
              {showDemo ? "Show campaign example" : "Watch the product demo"}
            </button>
          </aside>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#c2c6d6]/40 pt-8">
          <ul className="flex flex-wrap gap-2">
            {providers.map((provider) => (
              <li
                key={provider}
                className="rounded-full border border-[#c2c6d6]/50 bg-[#f2f3ff] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#131b2e]"
              >
                {provider}
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {safeguards.map((item) => (
              <li
                key={item.label}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#c2c6d6]/40 bg-[#f2f3ff] px-3.5 py-2"
              >
                <item.icon className="h-4 w-4 shrink-0 text-[#0058be]" />
                <span className="font-heading text-xs font-semibold text-[#131b2e] sm:whitespace-nowrap">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
