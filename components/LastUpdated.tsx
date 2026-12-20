import React from "react";

import { PAGE_UPDATED } from "@/lib/pageFreshness";

interface LastUpdatedProps {
  iso?: string;
  label?: string;
  className?: string;
}

function formatIsoLabel(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Visible "Last updated" date — engines weight a visible date, not schema alone. */
export default function LastUpdated({
  iso = PAGE_UPDATED.iso,
  label,
  className = "",
}: LastUpdatedProps) {
  const displayLabel =
    label ?? (iso === PAGE_UPDATED.iso ? PAGE_UPDATED.label : formatIsoLabel(iso));
  return (
    <p className={`text-xs text-[#727785] ${className}`.trim()}>
      Last updated <time dateTime={iso}>{displayLabel}</time>
    </p>
  );
}
