import React from "react";

interface SpeakableAnswerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 40–80 word direct answer placed immediately under the H1.
 * Server-rendered plain HTML so no-JS readers (e.g. ChatGPT Deep Research)
 * lift it verbatim. Keep the subject named explicitly — no pronoun leads.
 */
export default function SpeakableAnswer({ children, className = "" }: SpeakableAnswerProps) {
  return (
    <div
      className={`mt-5 rounded-2xl border border-[#0058be]/15 bg-white/70 p-5 ${className}`.trim()}
    >
      <p data-speakable className="text-body-md text-[#131b2e] leading-relaxed">
        {children}
      </p>
    </div>
  );
}
