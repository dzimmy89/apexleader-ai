import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExerciseGate } from "@/components/learn/ExerciseGate";
import { LessonBody } from "@/components/learn/LessonBody";
import { PrintButton } from "@/components/learn/PrintButton";
import { BRAND } from "@/lib/brand";
import { findLesson, getCourse } from "@/lib/learn/catalog";
import { lessonBody } from "@/lib/learn/blocks";
import { cheatSheetBody, cheatSheetFigureCount, cheatSheetHref } from "@/lib/learn/cheatsheet";
import { readPiece } from "@/lib/learn/content";
import { exerciseLock, getViewer } from "@/lib/learn/gate";

interface PageProps {
  params: Promise<{ courseId: string; lessonSlug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { courseId, lessonSlug } = await params;
  const course = getCourse(courseId);
  const found = course ? findLesson(course, lessonSlug) : null;
  if (!course || !found) return { title: "Cheat sheet" };
  return { title: `Cheat sheet: ${found.lesson.title} | ${course.title}`, robots: { index: false } };
}

export default async function CheatSheetPage({ params }: PageProps) {
  const { courseId, lessonSlug } = await params;
  const course = getCourse(courseId);
  const found = course ? findLesson(course, lessonSlug) : null;
  if (!course || !found) notFound();
  const { lesson } = found;
  const raw = readPiece(course.id, "lessons", lesson.slug);
  if (!raw) notFound();
  const { body } = lessonBody(raw);
  const figures = cheatSheetFigureCount(body);
  if (!figures) notFound();

  const lessonHref = `/university/${course.id}/lessons/${lesson.slug}`;
  const href = cheatSheetHref(course.id, lesson.slug);
  // The same rule as the exercise: anyone who left an email at a gate, or who the course is open to.
  const open = exerciseLock(course, await getViewer()) === "open";

  if (!open) {
    return (
      <div className="mx-auto max-w-3xl px-4 md:px-6 py-12 md:py-16">
        <p className="section-eyebrow">
          {course.title} · Lesson {lesson.number} cheat sheet
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] leading-[1.1]">{lesson.title}</h1>
        <p className="mt-4 text-[var(--color-text-muted)]">
          Every diagram from this lesson, plus the key idea and the takeaways, on a printable page you can save as a PDF.
        </p>
        <ExerciseGate
          variant="full"
          kind="cheatsheet"
          courseId={course.id}
          lessonSlug={lesson.slug}
          exerciseHref={href}
          lessonNumber={lesson.number}
          offerTitle={`The Lesson ${lesson.number} cheat sheet`}
          offerResult={`${figures} diagrams and the takeaways from "${lesson.title}", ready to print or keep as a PDF.`}
          perks={[
            `Every exercise in ${course.title} opens too`,
            "New lessons on this topic by email, unsubscribe anytime",
            "Texts only if you tick the box",
          ]}
          signInHref={`/login?next=${encodeURIComponent(href)}`}
        />
        <p className="text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          <Link href={lessonHref} className="underline underline-offset-2">
            Back to the lesson
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="cheat-sheet mx-auto max-w-3xl px-4 md:px-6 py-10 md:py-14">
      <div className="cs-head flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-5">
        <div className="min-w-0">
          <p className="section-eyebrow">
            {BRAND.name} · {course.title} · Lesson {lesson.number} cheat sheet
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-[length:var(--text-h2)] leading-[1.1]">{lesson.title}</h1>
        </div>
        <div className="cs-actions flex flex-wrap gap-3">
          <PrintButton />
          <Link href={lessonHref} className="btn btn-secondary">
            Back to the lesson
          </Link>
        </div>
      </div>
      <p className="cs-actions mt-3 text-[length:var(--text-small)] text-[var(--color-text-muted)]">
        In the print window, choose Save as PDF, and turn on background graphics so the diagrams keep their colours.
      </p>
      <div className="mt-6">
        <LessonBody body={cheatSheetBody(body)} />
      </div>
      <p className="cs-foot mt-10 border-t border-[var(--color-border)] pt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
        {BRAND.name} University · {course.title}, Lesson {lesson.number} · {BRAND.domain}
        {lessonHref}
      </p>
    </div>
  );
}
