"use client";

import { useEffect } from "react";
import { trackEmailPageVisit } from "@/lib/sales-page/track-client";

/** Counts one visit to the email sign-up page per page load. */
export function EmailPageVisit() {
  useEffect(() => trackEmailPageVisit(), []);
  return null;
}
