import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTAButton } from "@/components/CTAButton";
import { Chip, PageHeader } from "@/components/system";
import { URLS } from "@/content/site";
import { LEVEL_LABEL, lessonLevel } from "@/lib/learn/catalog";
import { lessonHeading } from "@/lib/seo/search-titles";
import { getPath, getPaths, pathMinutes, pathSteps } from "@/lib/learn/paths";

interface PageProps {
  params: Promise<{ pathId: string }>;
}

export function generateStaticParams() {
  return getPaths().map((p) => ({ pathId: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pathId } = await params;
  const path = getPath(pathId);
  if (!path) return { title: "Path" };
  return { title: `${path.title}: a lesson path`, description: `${path.for} ${path.result}`, alternates: { canonical: `/university/paths/${path.id}` } };
}

function duration(minutes: number): string {
  const hours = Math.round(minutes / 30) / 2;
  return hours < 1 ? `${minutes} minutes` : `about ${hours} ${hours === 1 ? "hour" : "hours"}`;
}

export default async function PathPage({ params }: PageProps) {
  const { pathId } = await params;
  const path = getPath(pathId);
  if (!path) notFound();
  const steps = pathSteps(path);
  const others = getPaths().filter((p) => p.id !== path.id);
  return (
    <section className="px-6 pb-[var(--space-section)] pt-16 md:pt-24">
      <div className="mx-auto max-w-3xl">
        <PageHeader eyebrow={`Path · ${steps.length} lessons · ${duration(pathMinutes(path))} of reading`} title={path.title} intro={path.for} />
        <p className="mt-6 text-[length:var(--text-lead)] leading-[1.55] text-[var(--color-text)]">
          <span className="font-semibold">At the end: </span>
          {path.result}
        </p>
        <p className="mt-3 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          Read them in this order. Each lesson has one exercise. Do the exercise before you move on.
        </p>
        <ol className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border-strong)]">
          {steps.map((step, i) => {
            const level = lessonLevel(step.course, step.lesson);
            return (
              <li key={step.href}>
                <Link href={step.href} className="group flex gap-4 py-4">
                  <span className="mono-label w-6 shrink-0 pt-1 tabular-nums">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[1.125rem] font-medium leading-snug text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
                      {lessonHeading(step.course, step.lesson)}
                    </span>
                    <span className="mt-1 block leading-relaxed text-[var(--color-text-muted)]">{step.why}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-2 font-[family-name:var(--font-ui)] text-[length:var(--text-caption)] text-[var(--color-text-muted)]">
                      <span>
                        {step.course.title} · {step.lesson.minutes} min
                      </span>
                      {level !== "core" ? <Chip>{LEVEL_LABEL[level]}</Chip> : null}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          {steps[0] ? (
            <Link href={steps[0].href} className="btn btn-primary">
              Start with lesson 1
            </Link>
          ) : null}
          <CTAButton variant="coaching" href={URLS.coachingDiscovery} location={`path_${path.id}`}>
            Book a free call
          </CTAButton>
        </div>
        <p className="mt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          Want help doing this in your own business? See how{" "}
          <Link href="/coaching" className="underline underline-offset-2 hover:text-[var(--color-accent)]">
            AI coaching for small business owners
          </Link>{" "}
          works.
        </p>
        <div className="mt-14">
          <p className="section-eyebrow">Other paths</p>
          <ul className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border-strong)] font-[family-name:var(--font-ui)] text-[length:var(--text-small)]">
            {others.map((p) => (
              <li key={p.id}>
                <Link href={`/university/paths/${p.id}`} className="group flex min-h-[44px] flex-wrap items-baseline justify-between gap-x-6 py-3">
                  <span className="font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">{p.title}</span>
                  <span className="text-[var(--color-text-muted)]">{p.steps.length} lessons</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/university" className="flex min-h-[44px] items-center py-3 font-semibold text-[var(--color-text)] hover:text-[var(--color-accent)]">
                All courses
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
