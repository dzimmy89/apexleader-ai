"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

/** One prompt from a book, with a button that copies it. */
export function PromptCard({ text, label }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const pre = useRef<HTMLPreElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      // Clipboard blocked: select the text so the reader can copy it by hand.
      if (pre.current) window.getSelection()?.selectAllChildren(pre.current);
      setState("failed");
    }
  }

  return (
    <div className="panel">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-muted)] px-5 py-2">
        <span className="font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          {label ?? "Copy and change to fit"}
        </span>
        <button type="button" onClick={copy} className="btn btn-secondary btn-sm">
          {state === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          <span aria-live="polite">
            {state === "copied" ? "Copied" : state === "failed" ? "Selected, now copy it" : "Copy"}
          </span>
        </button>
      </div>
      <pre
        ref={pre}
        className="whitespace-pre-wrap break-words px-5 py-4 font-[family-name:var(--font-ui)] text-[length:var(--text-body)] leading-[1.6] text-[var(--color-text)]"
      >
        {text}
      </pre>
    </div>
  );
}
