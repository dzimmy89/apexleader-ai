import { cn } from "@/lib/utils";

/* Cover colours: paper-and-ink pairs that read in both themes. */
const COVERS = [
  { bg: "#1b1f2a", fg: "#f6f2ea" },
  { bg: "#e8622a", fg: "#1b1f2a" },
  { bg: "#cfe7e4", fg: "#123f3c" },
  { bg: "#f6e7c9", fg: "#1b1f2a" },
  { bg: "#2b3245", fg: "#f6f2ea" },
  { bg: "#e4dcf3", fg: "#2f2254" },
  { bg: "#dcd3c3", fg: "#1b1f2a" },
  { bg: "#dfe8cf", fg: "#2b3d12" },
] as const;

function coverFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return COVERS[h % COVERS.length];
}

/**
 * A course drawn as a small book: a coloured cover with a spine, the
 * title at the foot and a quiet label at the top.
 */
export function CourseCover({
  id,
  title,
  label,
  size = "md",
  className,
}: {
  id: string;
  title: string;
  label?: string;
  size?: "md" | "lg";
  className?: string;
}) {
  const c = coverFor(id);
  return (
    <div
      className={cn("course-cover", size === "lg" && "course-cover-lg", className)}
      style={{ background: c.bg, color: c.fg }}
    >
      {label ? <span className="course-cover-label">{label}</span> : <span />}
      <span className="course-cover-title">{title}</span>
    </div>
  );
}
