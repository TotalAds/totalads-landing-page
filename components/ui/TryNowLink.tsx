import Link from "next/link";
import React from "react";

const TRIAL_URL = "https://app.leadsnipper.com/signup?product=leadsnipper";

export function TryNowLink() {
  return (
    <Link href={TRIAL_URL} className="btn-primary !min-h-11 !px-3 !py-2 !text-sm rounded-full sm:!px-4">
      Try now
    </Link>
  );
}
