import Link from "next/link";
import { FileDown } from "lucide-react";

/**
 * The ask under a lesson: its diagrams and takeaways as a printable cheat
 * sheet. Readers go straight to it; everyone else meets the email form there.
 */
export function CheatSheetLink({
  href,
  lessonNumber,
  figures,
  open,
}: {
  href: string;
  lessonNumber: number;
  figures: number;
  open: boolean;
}) {
  return (
    <div className="parchment-card my-10 flex flex-wrap items-center gap-x-6 gap-y-4 p-5 md:p-6">
      <FileDown size={28} aria-hidden="true" className="shrink-0 text-[var(--color-accent-ink)]" />
      <div className="min-w-0 flex-1 basis-60">
        <p className="section-eyebrow">Lesson {lessonNumber} cheat sheet · PDF · free</p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-[1.25rem] font-bold leading-[1.2] text-on-parchment">
          Keep all {figures} diagrams and the takeaways as a printable PDF
        </p>
      </div>
      <Link href={href} className="btn btn-primary">
        {open ? "Open the cheat sheet" : "Get the cheat sheet"}
      </Link>
    </div>
  );
}
