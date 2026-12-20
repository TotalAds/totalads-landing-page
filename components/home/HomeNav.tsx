"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

import LeadsnipperRounded from "@/asset/leadsnipper.svg";
import { TRIAL_URL } from "@/lib/homeLinks";

const links = [
  { href: "#problems", label: "Problems" },
  { href: "#setup", label: "Setup help" },
  { href: "#pricing", label: "Pricing" },
];

export function HomeNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4">
      <div className="w-full max-w-5xl">
        <div className="rounded-full border border-[#c2c6d6]/40 bg-white/90 px-4 py-2.5 shadow-md backdrop-blur-md sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex min-h-11 items-center gap-2">
              <Image
                src={LeadsnipperRounded}
                alt="LeadSnipper logo"
                className="h-8 w-8"
              />
              <span className="font-heading text-[15px] font-bold text-[#131b2e]">
                Lead<span className="text-[#0058be]">Snipper</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Homepage">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#424754] transition-colors hover:text-[#131b2e]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href={TRIAL_URL}
                className="btn-primary !min-h-11 !px-4 !py-2 !text-sm"
              >
                Try now
              </Link>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#131b2e] md:hidden"
                aria-expanded={open}
                aria-controls="home-mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {open ? (
          <nav
            id="home-mobile-nav"
            className="mt-2 flex flex-col gap-1 rounded-2xl border border-[#c2c6d6]/40 bg-white p-2 shadow-md md:hidden"
            aria-label="Homepage mobile"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="min-h-11 rounded-xl px-3 py-2.5 text-sm font-medium text-[#424754] hover:bg-[#f2f3ff]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </div>
  );
}
