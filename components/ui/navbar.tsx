"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

import LeadsnipperRounded from "@/asset/leadsnipper.svg";
import { OverflowSiteNav } from "@/components/ui/OverflowSiteNav";
import { TryNowLink } from "@/components/ui/TryNowLink";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex w-full justify-center px-4 py-4 transition-all duration-500"
      style={{ background: "transparent" }}
    >
      <div
        className={`relative z-10 flex w-full items-center justify-between rounded-3xl bg-white/80 px-4 py-3 backdrop-blur-md transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border border-[#c2c6d6]/40 shadow-lg"
            : "border border-[#c2c6d6]/20 shadow-md"
        }`}
        style={{ maxWidth: 1160 }}
      >
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <motion.div
            className="h-8 w-8"
            whileHover={{ rotate: 8 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={LeadsnipperRounded}
              alt="LeadSnipper logo"
              className="h-8 w-8"
            />
          </motion.div>
          <span className="font-heading text-[15px] font-bold text-[#131b2e]">
            Lead<span className="text-[#0058be]">Snipper</span>
          </span>
        </Link>

        <nav className="mx-4 hidden min-w-0 flex-1 items-center md:flex">
          <OverflowSiteNav variant="site" />
        </nav>

        <div className="hidden items-center md:flex">
          <TryNowLink />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <TryNowLink />
          <motion.button
            className="flex h-11 w-11 items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <Menu className="h-5 w-5 text-[#131b2e]" />
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 overflow-y-auto bg-white px-6 pt-6 md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="mb-8 flex items-center justify-between">
              <Link
                href="/"
                className="flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <Image
                  src={LeadsnipperRounded}
                  alt="LeadSnipper logo"
                  className="h-8 w-8"
                />
                <span className="font-heading text-[15px] font-bold text-[#131b2e]">
                  Lead<span className="text-[#0058be]">Snipper</span>
                </span>
              </Link>
              <motion.button
                onClick={() => setIsOpen(false)}
                whileTap={{ scale: 0.9 }}
              >
                <X className="h-6 w-6 text-[#131b2e]" />
              </motion.button>
            </div>

            <OverflowSiteNav
              variant="site"
              mobileOpen
              onNavigate={() => setIsOpen(false)}
            />

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="https://app.leadsnipper.com/signup?product=leadsnipper"
                className="btn-primary w-full rounded-full text-center"
                onClick={() => setIsOpen(false)}
              >
                Try LeadSnipper free →
              </Link>
              <Link
                href="https://cal.com/heyrehan/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full rounded-full text-center"
                onClick={() => setIsOpen(false)}
              >
                Book a call →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Navbar };
