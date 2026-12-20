import Image from "next/image";
import Link from "next/link";
import React from "react";

import Logo from "@/asset/leadsnipper_rec.svg";

const columns = [
  {
    title: "Products",
    links: [
      { label: "LeadSnipper", href: "/" },
      { label: "Pricing", href: "/pricing" },
      { label: "Cost Calculator", href: "/savings-calculator" },
    ],
  },
  {
    title: "Cold Email",
    links: [
      { label: "Cold Email Software", href: "/cold-email-software" },
      { label: "Email Deliverability", href: "/email-deliverability" },
      { label: "AI Email Generator", href: "/ai-cold-email-generator" },
    ],
  },
  {
    title: "Compare",
    links: [
      { label: "vs Instantly", href: "/vs/instantly" },
      { label: "vs Smartlead", href: "/vs/smartlead" },
      { label: "vs Apollo", href: "/vs/apollo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Deliverability Checker", href: "/tools/email-deliverability-checker" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Data Use Policy", href: "/legal/data-use" },
];

export function HomeFooter() {
  return (
    <footer className="overflow-hidden border-t border-[#c2c6d6]/30 bg-[#f2f3ff]">
      <div className="mx-auto flex max-w-[1040px] flex-col gap-12 px-5 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#0058be] to-[#2170e4]">
                <Image src={Logo} alt="LeadSnipper Logo" className="h-6 w-6" />
              </span>
              <span className="font-heading text-lg font-bold text-[#131b2e]">
                LeadSnipper
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#424754]">
              Cold email for agencies and recruiters selling to clients abroad.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="font-heading text-sm font-bold text-[#131b2e]">
                  {column.title}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#424754] hover:text-[#0058be]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#c2c6d6]/30 pt-8 text-xs text-[#727785] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-[#131b2e]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p>© {new Date().getFullYear()} LeadSnipper. Built in India.</p>
        </div>
      </div>
      <p className="pointer-events-none mx-auto max-w-[1040px] select-none px-5 pb-6 text-center font-heading text-[13vw] font-extrabold leading-[0.82] tracking-tighter text-[#131b2e]/[0.04] sm:text-[110px]">
        LEADSNIPPER
      </p>
    </footer>
  );
}
