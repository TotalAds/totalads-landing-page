import { motion } from "framer-motion";
import React, { useState } from "react";

import { FAQItem, homepageFaqs } from "@/lib/faqs";

interface FAQSectionProps {
  /** Questions to show. Defaults to the homepage FAQ. Keep in sync with the page's FAQPage JSON-LD. */
  faqs?: FAQItem[];
  heading?: React.ReactNode;
  intro?: string;
}

export default function FAQSection({ faqs = homepageFaqs, heading, intro }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-24 px-4 sm:px-6 lg:px-8 section-warm border-t border-[#c2c6d6]/20"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="section-tag justify-center mb-6">FAQ</span>
          <h2 className="font-heading font-bold text-headline-lg text-[#131b2e] mt-6 mb-4">
            {heading ?? (
              <>
                Got questions?{" "}
                <span className="font-display italic text-[#0058be]">Real answers.</span>
              </>
            )}
          </h2>
          <p className="text-body-md text-[#727785]">
            {intro ?? "No fluff. Here's what teams actually ask before switching."}
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div
                key={faq.question}
                className={`glass-card rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isOpen
                    ? "border-[#0058be]/20 shadow-md"
                    : "border-[#c2c6d6]/20 hover:border-[#0058be]/15"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full p-6 flex items-center justify-between hover:bg-[#f2f3ff]/50 transition"
                  >
                    <span className="font-heading text-[15px] font-semibold text-[#131b2e] text-left pr-4">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-[#0058be] text-xl flex-shrink-0 w-7 h-7 rounded-full border border-[#0058be]/20 flex items-center justify-center transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                {/* Answers stay in the server-rendered HTML (hidden when collapsed) so
                    crawlers and answer engines can read every answer. */}
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="border-t border-[#c2c6d6]/20 px-6 py-5"
                >
                  <p className="text-sm text-[#424754] leading-relaxed faq-answer">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
