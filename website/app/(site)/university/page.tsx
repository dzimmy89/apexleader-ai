import type { Metadata } from "next";
import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { TrackedLink } from "@/components/TrackedLink";
import { CourseCover } from "@/components/learn/CourseCover";
import { URLS } from "@/content/site";
import { BRAND } from "@/lib/brand";
import { courseLevel, getCourse, getStages, FREE_STAGE_IDS } from "@/lib/learn/catalog";
import { getPaths } from "@/lib/learn/paths";

export const metadata: Metadata = {
  title: "University",
  alternates: { canonical: "/university" },
  description: `The ${BRAND.name} course library: practical courses on using AI and building with AI in your business. Coaching clients get every stage.`,
};

const LEVEL: Record<string, string> = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };

function hours(n: number): string {
  return `${n} ${n === 1 ? "hour" : "hours"}`;
}

// Static on purpose (CI checks it): progress lives on /account
// and each course page.
export default function UniversityPage() {
  const stages = getStages();
  const courseCount = stages.reduce((n, s) => n + s.courseIds.length, 0);
  const firstCourseId = stages[0]?.courseIds[0] ?? "";
  const freeNote = stages.some((s) => FREE_STAGE_IDS.has(s.id)) ? "Stages marked free open with your email." : "";

  return (
    <section className="px-6 pb-[var(--space-section)] pt-14 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <header className="max-w-4xl">
          <h1 className="text-[length:var(--text-display)] leading-[1.04] text-[var(--color-text)]">
            {courseCount} short courses. Start with <span className="serif-em">the problem you have.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[length:var(--text-lead)] leading-[1.55] text-[var(--color-text-muted)]">
            {`${stages.length} ${stages.length === 1 ? "stage" : "stages"}, each lesson with an exercise and each module with a quiz. ${freeNote} Coaching clients get every stage for the length of their coaching.`}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TrackedLink href={`/university/${firstCourseId}`} location="university_start" className="btn btn-primary">
              Start with Stage 1
            </TrackedLink>
            <Link href="/login?next=/university" className="btn btn-secondary">
              Sign in
            </Link>
          </div>
          <p className="mt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
            Sign in to open the courses and save your progress. Coaching clients: use the email you paid with.
          </p>
        </header>

        <section aria-labelledby="paths-heading" className="mt-16">
          <h2 id="paths-heading" className="font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] font-semibold tracking-normal text-[var(--color-text)]">
            Not sure where to start? Pick the problem you have.
          </h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {getPaths().map((p) => (
              <li key={p.id} className="flex">
                <Link
                  href={`/university/paths/${p.id}`}
                  className="sheet group flex w-full flex-col rounded-[14px] p-5 transition-transform hover:-translate-y-0.5"
                >
                  <span className="serif-em text-[1.625rem] leading-[1.12] text-[var(--color-text)]">{p.title}</span>
                  <span className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[var(--color-text-muted)]">{p.for}</span>
                  <span className="mt-auto pt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-caption)] text-[var(--color-text-faint)] group-hover:text-[var(--color-accent)]">
                    {p.steps.length} lessons, in order →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
            Hit a word you don&apos;t know?{" "}
            <Link href="/university/glossary" className="underline underline-offset-2 hover:text-[var(--color-accent)]">
              The glossary explains each one in plain English.
            </Link>
          </p>
        </section>

        <div className="mt-20 space-y-20">
          {stages.map((stage) => {
            const free = FREE_STAGE_IDS.has(stage.id);
            const headingId = `stage-${stage.id}`;
            return (
              <section key={stage.id} aria-labelledby={headingId}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-[var(--color-border)] pb-4">
                  <h2 id={headingId} className="text-[length:var(--text-h3)] leading-[1.15] text-[var(--color-text)] md:text-[2.125rem]">
                    {stage.title}
                  </h2>
                  <p
                    className={`font-[family-name:var(--font-ui)] text-[length:var(--text-small)] ${
                      free ? "font-semibold text-[var(--color-success)]" : "text-[var(--color-text-muted)]"
                    }`}
                  >
                    Stage {stage.number} · {LEVEL[stage.level]} · {free ? "Free with sign-in" : "Lessons open · quizzes with coaching"}
                  </p>
                </div>
                <p className="mt-4 max-w-2xl font-[family-name:var(--font-ui)] text-[length:var(--text-ui)] leading-[1.55] text-[var(--color-text-muted)]">
                  {stage.blurb}
                </p>
                <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
                  {stage.courseIds.map((id) => {
                    const course = getCourse(id)!;
                    return (
                      <li key={id}>
                        <Link href={`/university/${id}`} className="group block">
                          <CourseCover id={id} title={course.title} label={`Stage ${stage.number}`} />
                          <p className="mt-3 font-[family-name:var(--font-ui)] text-[length:var(--text-caption)] leading-snug text-[var(--color-text-muted)]">
                            {course.lessonCount} lessons · about {hours(course.estimatedHours)}
                            {courseLevel(course) === "advanced" ? " · advanced, optional" : ""}
                            {free ? " · free" : ""}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}

          <div className="parchment-card rounded-[18px] !border-transparent p-6 shadow-[var(--shadow-sheet)] md:p-10">
              <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
                <div className="max-w-2xl">
                  <h2 className="text-[length:var(--text-h2)] leading-[1.08] text-on-parchment">
                    Every stage, in a plan built for <span className="serif-em">your business.</span>
                  </h2>
                  <p className="mt-4 text-[length:var(--text-lead)] leading-[1.55] text-muted-on-parchment">
                    Coaching clients get a week-by-week syllabus through these courses, shaped around what they want AI to do in their
                    business, plus a live session with {BRAND.coachFirstName} each week.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <CTAButton variant="coaching" href={URLS.coachingDiscovery} location="university_coaching">
                    Book a free call
                  </CTAButton>
                  <Link href="/coaching" className="btn btn-secondary">
                    See private coaching
                  </Link>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
