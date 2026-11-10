import React from "react";

import { PAGE_UPDATED } from "@/lib/pageFreshness";

interface LastUpdatedProps {
  iso?: string;
  label?: string;
  className?: string;
}

/** Visible "Last updated" date — engines weight a visible date, not schema alone. */
export default function LastUpdated({
  iso = PAGE_UPDATED.iso,
  label = PAGE_UPDATED.label,
  className = "",
}: LastUpdatedProps) {
  return (
    <p className={`text-xs text-[#727785] ${className}`.trim()}>
      Last updated <time dateTime={iso}>{label}</time>
    </p>
  );
}
