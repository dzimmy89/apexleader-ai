"use client";

import { useEffect } from "react";
import { FREE_LESSON_COOKIE, FREE_LESSON_MAX_AGE_S } from "@/lib/learn/lesson-meter";

/** Remembers the first lesson this browser read for free (see lib/learn/lesson-meter). */
export function FreeLessonMarker({ lesson }: { lesson: string }) {
  useEffect(() => {
    if (document.cookie.split("; ").some((c) => c.startsWith(`${FREE_LESSON_COOKIE}=`))) return;
    document.cookie = `${FREE_LESSON_COOKIE}=${encodeURIComponent(lesson)}; Max-Age=${FREE_LESSON_MAX_AGE_S}; Path=/; SameSite=Lax`;
  }, [lesson]);
  return null;
}
