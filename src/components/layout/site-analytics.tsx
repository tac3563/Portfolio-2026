"use client";

import { Analytics } from "@vercel/analytics/next";
import { excludeOwnVisits } from "@/lib/exclude-own-visits";

// A client wrapper, because a function can't be passed from the Server Component layout.
export function SiteAnalytics() {
  return <Analytics beforeSend={excludeOwnVisits} />;
}
