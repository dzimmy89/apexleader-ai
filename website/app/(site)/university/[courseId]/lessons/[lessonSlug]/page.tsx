import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound, permanentRedirect } from "next/navigation";
import { CheatSheetLink } from "@/components/learn/CheatSheetLink";
import { FreeLessonMarker } from "@/components/learn/FreeLessonMarker";
import { ExerciseGate, FunnelBeacon, GateBar } from "@/components/learn/ExerciseGate";
import { LessonBody } from "@/components/learn/LessonBody";
import { LessonStrip } from "@/components/learn/LessonStrip";
import { MarkComplete } from "@/components/learn/MarkComplete";
import { PaidStep } from "@/components/learn/PaidStep";
import { PieceLayout } from "@/components/learn/PieceLayout";
import { RelatedLessons, relatedLessons } from "@/components/learn/RelatedLessons";
import { BeforeThisLesson, LessonWords, OnPaths, WorksWellWith } from "@/components/learn/LessonLinks";
import { findLesson, getCourse, lessonByLegacySlug, lessonKey, lessonLevel, LEVEL_LABEL } from "@/lib/learn/catalog";
import { termsInLesson } from "@/lib/learn/glossary";
import { lessonUpdated } from "@/lib/learn/lesson-dates";
import { lessonLinks, lessonPairs } from "@/lib/learn/links";
import { pathsWithLesson } from "@/lib/learn/paths";
import { factsChecked, lessonBody, lessonSections } from "@/lib/learn/blocks";
import { cheatSheetFigureCount, cheatSheetHref } from "@/lib/learn/cheatsheet";
import { readPiece } from "@/lib/learn/content";
import { exerciseOffer, lessonDescription, lessonPromise, splitAfterFirstSection } from "@/lib/learn/landing";
import { BRAND } from "@/lib/brand";
import { breadcrumbNode, JsonLd, lessonNode, organizationNode } from "@/lib/seo/json-ld";
import { lessonHeading, lessonTitle } from "@/lib/seo/search-titles";
import { canPlayClips, courseLock, exerciseLock, getViewer } from "@/lib/learn/gate";
import { getProgress, recordVisit } from "@/lib/learn/progress";
import { FREE_LESSON_COOKIE, lessonReadLock } from "@/lib/learn/lesson-meter";
import { withSignedLearnVideos, withoutLearnVideoSlots } from "@/lib/learn/video-urls";

interface PageProps {
  params: Promise<{ courseId: string; lessonSlug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { courseId, lessonSlug } = await params;
  const course = getCourse(courseId);
  const found = course ? findLesson(course, lessonSlug) : null;
  if (!course || !found) return { title: "Lesson" };
  const raw = readPiece(course.id, "lessons", found.lesson.slug);
  const description = lessonDescription(raw ? lessonBody(raw).body : "", `Lesson ${found.lesson.number} of ${course.title}.`);
  const heading = lessonHeading(course, found.lesson);
  const path = `/university/${course.id}/lessons/${found.lesson.slug}`;
  // The link card X shows when David sends this lesson: title, the key idea, and the image beside this file.
  return {
    title: { absolute: lessonTitle(course, found.lesson) },
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", title: heading, description, url: path, siteName: BRAND.name },
    twitter: { card: "summary_large_image", title: heading, description },
  };
}

export default async function LessonPage({ params }: PageProps) {
  const { courseId, lessonSlug } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();
  const found = findLesson(course, lessonSlug);
  if (!found) {
    const legacy = lessonByLegacySlug(course, lessonSlug);
    permanentRedirect(legacy ? `/university/${course.id}/lessons/${legacy.slug}` : `/university/${course.id}`);
  }
  const { lesson, prev, next } = found;
  const raw = readPiece(course.id, "lessons", lesson.slug);
  if (!raw) notFound();
  const { body } = lessonBody(raw);
  const heading = lessonHeading(course, lesson);
  const checked = factsChecked(raw);
  const level = lessonLevel(course, lesson);
  const needs = lessonLinks(raw, "needs");
  const pairs = lessonPairs(course.id, lesson);
  const onPaths = pathsWithLesson(course.id, lesson.number);
  const words = termsInLesson(body);
  const figureCount = cheatSheetFigureCount(body);

  // Every lesson is open to read. The course lock decides quizzes, progress
  // and coached notes; the exercise lock decides the exercise and the clips.
  const viewer = await getViewer();
  const lock = courseLock(course, viewer);
  const exLock = exerciseLock(course, viewer);
  const isClient = !!viewer.access?.isCoachingClient;
  const href = `/university/${course.id}/lessons/${lesson.slug}`;
  const progress = viewer.email ? await getProgress(viewer.email).catch(() => null) : null;
  const done = lock === "open" && !!progress?.lessons[lessonKey(course.id, lesson.slug)];
  if (lock === "open" && viewer.email) {
    await recordVisit(viewer.email, href, `${course.title}: ${lesson.title}`).catch(() => undefined);
  }

  // Clips play once the exercises are open; the text is there for everyone.
  const shown = canPlayClips(course, viewer) ? await withSignedLearnVideos(body) : withoutLearnVideoSlots(body);
  // Visitors from outside (no course access) get the page as a landing page:
  // a promise under the title, an early ask after the first section, and a
  // pinned bar on phones. Everyone with access sees the lesson as before.
  const outsider = lock !== "open";
  // One free lesson, then an email (lib/learn/lesson-meter).
  const thisKey = lessonKey(course.id, lesson.slug);
  const freeLesson = (await cookies()).get(FREE_LESSON_COOKIE)?.value;
  const readLocked = lessonReadLock(viewer, thisKey, freeLesson ? decodeURIComponent(freeLesson) : null) === "email";
  const gated = !readLocked && exLock === "gate" && !!lesson.exercise;
  const { head, rest } = gated || readLocked ? splitAfterFirstSection(shown) : { head: shown, rest: "" };
  const exerciseRaw = lesson.exercise ? readPiece(course.id, "exercises", lesson.exercise) : null;
  const offer = exerciseRaw
    ? exerciseOffer(exerciseRaw, `Exercise ${lesson.number}`)
    : { title: `Exercise ${lesson.number}`, result: null };
  const exerciseHref = lesson.exercise ? `/university/${course.id}/exercises/${lesson.exercise}` : href;
  const gateProps = {
    courseId: course.id,
    lessonSlug: lesson.slug,
    exerciseHref,
    exerciseMinutes: lesson.exerciseMinutes,
    lessonNumber: lesson.number,
    offerTitle: offer.title,
    offerResult: offer.result,
    signInHref: `/login?next=${encodeURIComponent(href)}`,
  };

  const moduleOf = course.modules.find((m) => m.lessons.some((l) => l.slug === lesson.slug))!;
  const lastInModule = moduleOf.lessons.at(-1)?.slug === lesson.slug;
  const nextLink = lesson.exercise
    ? { href: `/university/${course.id}/exercises/${lesson.exercise}`, label: `Exercise ${lesson.number}` }
    : lastInModule && moduleOf.quiz
      ? { href: `/university/${course.id}/quizzes/${moduleOf.quiz}`, label: `Module ${moduleOf.number} quiz` }
      : next
        ? { href: `/university/${course.id}/lessons/${next.slug}`, label: next.title }
        : null;

  return (
    <PieceLayout
      course={course}
      current={{ kind: "lesson", slug: lesson.slug }}
      progress={progress}
      lock={lock}
      exercisesOpen={exLock === "open"}
      sections={lessonSections(body)}
      eyebrow={`Module ${moduleOf.number} · Lesson ${lesson.number}${level === "core" ? "" : ` · ${LEVEL_LABEL[level]}`}`}
      title={heading}
      minutes={lesson.minutes}
      prev={prev ? { href: `/university/${course.id}/lessons/${prev.slug}`, label: prev.title } : null}
      next={nextLink}
      // Once the lesson is complete, moving on is the main thing to do.
      nextIsPrimary={done}
      above={outsider ? <LessonStrip course={course} lessonNumber={lesson.number} /> : null}
      promise={outsider ? lessonPromise(body, lesson.minutes) : null}
      hideBreadcrumbOnPhone={outsider}
    >
      <JsonLd
        data={[
          lessonNode({
            course,
            path: href,
            name: heading,
            description: lessonDescription(body, `Lesson ${lesson.number} of ${course.title}.`),
            minutes: lesson.minutes,
            updated: lessonUpdated(course.id, lesson.slug),
          }),
          organizationNode(),
          breadcrumbNode([
            { name: "University", path: "/university" },
            { name: course.title, path: `/university/${course.id}` },
            { name: heading, path: href },
          ]),
        ]}
      />
      <FunnelBeacon step="lesson_view" courseId={course.id} lessonSlug={lesson.slug} />
      {!viewer.email && !viewer.reader && !freeLesson ? <FreeLessonMarker lesson={thisKey} /> : null}
      {level === "advanced" ? (
        <p className="mb-6 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          This one is optional. Skip it until the core lessons feel easy.
        </p>
      ) : null}
      <BeforeThisLesson items={needs} />
      <LessonWords terms={words} />
      <LessonBody body={head} />
      {readLocked ? <ExerciseGate variant="read" {...gateProps} /> : null}
      {gated && rest ? (
        <>
          <ExerciseGate variant="early" {...gateProps} />
          <LessonBody body={rest} />
        </>
      ) : null}
      {checked && !readLocked ? (
        <p className="mt-10 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          Tools, plans and prices in this lesson were checked in {checked}. They change often, so see the{" "}
          <Link href="/ai-tool-prices" className="underline underline-offset-2 hover:text-[var(--color-accent)]">
            current AI tool prices
          </Link>{" "}
          and confirm on the maker&apos;s own page before you buy.
        </p>
      ) : null}
      {figureCount && !readLocked ? (
        <CheatSheetLink
          href={cheatSheetHref(course.id, lesson.slug)}
          lessonNumber={lesson.number}
          figures={figureCount}
          open={exLock === "open"}
        />
      ) : null}
      {lock === "open" && viewer.email ? (
        <div className="mt-12">
          <MarkComplete courseId={course.id} slug={lesson.slug} kind="lesson" initiallyDone={done} />
        </div>
      ) : null}
      {gated ? (
        <ExerciseGate
          variant="full"
          {...gateProps}
          perks={[
            `Every exercise in ${course.title}, open as you go`,
            "New lessons on this topic by email, unsubscribe anytime",
            "Texts only if you tick the box",
          ]}
        />
      ) : null}
      {gated ? <GateBar label={`Exercise ${lesson.number} · ${lesson.exerciseMinutes ? `${lesson.exerciseMinutes} min · ` : ""}free`} /> : null}
      <OnPaths items={onPaths} />
      <WorksWellWith items={pairs} />
      {isClient ? null : (
        <>
          <PaidStep courseTitle={course.title} />
          <RelatedLessons items={relatedLessons(course, lesson)} />
        </>
      )}
    </PieceLayout>
  );
}
