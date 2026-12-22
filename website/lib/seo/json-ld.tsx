import { URLS } from "@/content/site";
import type { LearnCourse } from "@/lib/learn/catalog";
import { BRAND } from "@/lib/brand";
import { absoluteUrl, SITE_URL } from "@/lib/seo/site-url";

type JsonLdNode = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

/** Profiles that belong to the business (YouTube, LinkedIn, X). Add as they exist. */
export const SAME_AS: readonly string[] = [
  "https://www.youtube.com/@FromAItoBusiness",
  "https://x.com/fromAitobusines",
];

export function JsonLd({ data }: { data: JsonLdNode | JsonLdNode[] }) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function organizationNode(): JsonLdNode {
  return {
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: BRAND.name,
    legalName: BRAND.legalName,
    url: `${SITE_URL}/`,
    logo: absoluteUrl("/favicon.svg"),
    email: URLS.email,
    founder: { "@id": FOUNDER_ID },
    ...(SAME_AS.length ? { sameAs: [...SAME_AS] } : {}),
  };
}

export function founderNode(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: BRAND.coachName,
    jobTitle: "Founder",
    image: absoluteUrl("/images/david-zimmerman-studio.jpg"),
    url: absoluteUrl("/about"),
    worksFor: { "@id": ORGANIZATION_ID },
    sameAs: ["https://x.com/LiveWire_07"],
  };
}

export function courseNode(course: LearnCourse): JsonLdNode {
  const url = absoluteUrl(`/university/${course.id}`);
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: course.title,
    description: course.description,
    url,
    provider: { "@id": ORGANIZATION_ID },
    inLanguage: "en",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: `PT${Math.round(course.estimatedHours * 60)}M`,
    },
  };
}

export function lessonNode(lesson: {
  course: LearnCourse;
  path: string;
  name: string;
  description: string;
  minutes: number;
  /** "2026-12", the month its facts were checked, or null. */
  checked: string | null;
}): JsonLdNode {
  const { course, path, name, description, minutes, checked } = lesson;
  return {
    "@type": ["LearningResource", "Article"],
    "@id": `${absoluteUrl(path)}#lesson`,
    name,
    headline: name,
    description,
    url: absoluteUrl(path),
    learningResourceType: "Lesson",
    timeRequired: `PT${minutes}M`,
    inLanguage: "en",
    isPartOf: { "@type": "Course", "@id": `${absoluteUrl(`/university/${course.id}`)}#course`, name: course.title },
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    ...(checked ? { dateModified: checked } : {}),
  };
}

export function breadcrumbNode(trail: readonly { name: string; path: string }[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqNode(
  items: readonly { question: string; answer: string }[]
): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
