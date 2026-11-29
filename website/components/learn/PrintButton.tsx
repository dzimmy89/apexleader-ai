"use client";

import { Download } from "lucide-react";

/** Opens the browser's print dialog, where "Save as PDF" makes the file. */
export function PrintButton({ label = "Download PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary">
      <Download size={18} aria-hidden="true" />
      {label}
    </button>
  );
}
