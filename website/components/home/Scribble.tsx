/**
 * A hand-drawn orange underline under a word or two. Decorative only.
 */
export function Scribble({ children }: { children: React.ReactNode }) {
  return (
    <span className="scribble">
      {children}
      <svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M3 15 C 60 6, 130 4, 200 9 S 280 14, 297 7" />
      </svg>
    </span>
  );
}
