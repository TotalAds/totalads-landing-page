import { ChevronDown } from "lucide-react";
import React from "react";

import { SectionLabel } from "@/components/home/SectionLabel";
import { homepageFaqs } from "@/lib/faqs";

export function HomeFaq() {
  return (
    <section id="faq" className="bg-white py-16 sm:py-[88px]">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-6">
        <SectionLabel>FAQ</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-heading text-[clamp(30px,4vw,44px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#131b2e]">
          Got questions?{" "}
          <span className="font-display italic text-[#0058be]">
            Real answers.
          </span>
        </h2>
        <div className="mt-10 max-w-3xl divide-y divide-[#c2c6d6]/50 border-y border-[#c2c6d6]/50">
          {homepageFaqs.map((faq, index) => (
            <details key={faq.question} className="group py-5" open={index === 0}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-bold text-[#131b2e] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[#727785] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-base leading-[1.6] text-[#424754]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
