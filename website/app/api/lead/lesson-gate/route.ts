import { NextRequest, NextResponse } from "next/server";
import { isValidEmail } from "@/lib/html";
import { clientIpFromHeaders, isLeadRateLimited } from "@/lib/lead-rate-limit";
import { captureLead } from "@/lib/crm/leads";
import { sendDueFlowStepsNow } from "@/lib/crm/run-flow-sends";
import { sendLeadAlert } from "@/lib/crm/lead-alert";
import { getDb, leadDocId } from "@/lib/firebase-admin";
import { ATTRIBUTION_COOKIE, parseAttribution } from "@/lib/attribution-cookie";
import { LESSON_EMAIL_CONSENT_VERSION, SMS_CONSENT_VERSION } from "@/lib/consent";
import { countFunnelStep } from "@/lib/funnel/events";
import { findLesson, getCourse } from "@/lib/learn/catalog";
import { applyReaderCookie, createReaderSession } from "@/lib/learn/reader";
import { normalizePhone } from "@/lib/phone";
import { MOBILE_REQUIRED } from "@/lib/learn/gate-policy";
import { FREE_LESSON_COOKIE, parseFreeLesson } from "@/lib/learn/lesson-meter";

/**
 * The exercise form, the same form asking for a lesson's cheat sheet, or the
 * one-free-lesson meter's "keep reading" ask.
 */
const SOURCES = new Set(["lesson_gate", "lesson_cheatsheet", "lesson_read_gate"]);

async function existingLead(email: string): Promise<{ exists: boolean; phone: string | null }> {
  try {
    const snap = await getDb().collection("leads").doc(leadDocId(email)).get();
    return { exists: snap.exists, phone: snap.exists ? (snap.data()?.phone as string) || null : null };
  } catch {
    return { exists: true, phone: null };
  }
}

/**
 * POST from the exercise form on a lesson, in two steps:
 * - { step: "email", email, emailConsent, courseId, lessonSlug, website } saves
 *   the lead with the lesson and first-touch attribution. With the mobile
 *   optional (MOBILE_REQUIRED false) it also sets the reader cookie.
 * - { step: "mobile", email, phone, emailConsent, smsConsent, ... } adds the
 *   mobile and text consent and sets the reader cookie that opens exercises.
 * A body without `step` is the one-step form and is treated as "mobile".
 */
export async function POST(request: NextRequest) {
  const ip = clientIpFromHeaders(request.headers);
  if (isLeadRateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Try again in a few minutes." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (String(body.website || "").trim()) return NextResponse.json({ ok: true });

  const step = body.step === "email" ? "email" : "mobile";
  const SOURCE = SOURCES.has(String(body.source)) ? String(body.source) : "lesson_gate";
  const email = String(body.email || "").trim().toLowerCase();
  if (!isValidEmail(email)) return NextResponse.json({ error: "Enter a valid email" }, { status: 400 });
  if (body.emailConsent !== true) {
    return NextResponse.json({ error: "Tick the email box so we can send you the exercise" }, { status: 400 });
  }
  const phoneGiven = String(body.phone || "").trim() !== "";
  const phone = step === "mobile" ? normalizePhone(body.phone) : null;
  // Mobile is optional (MOBILE_REQUIRED), but one typed in must be valid.
  if (step === "mobile" && !phone && (MOBILE_REQUIRED || phoneGiven)) {
    return NextResponse.json({ error: "Enter a mobile number with its area code" }, { status: 400 });
  }
  const smsConsent = step === "mobile" && body.smsConsent === true;

  const course = getCourse(String(body.courseId || ""));
  const found = course ? findLesson(course, String(body.lessonSlug || "")) : null;
  if (!course || !found) return NextResponse.json({ error: "Unknown lesson" }, { status: 400 });

  const nowIso = new Date().toISOString();
  const attribution = parseAttribution(request.cookies.get(ATTRIBUTION_COOKIE)?.value);
  const lessonPath = `/university/${course.id}/lessons/${found.lesson.slug}`;
  // The series follows the lesson that brought them in: at the "keep reading"
  // ask that is the free lesson they read first (usually the one linked on X).
  let series = { courseId: course.id, lessonSlug: found.lesson.slug, title: found.lesson.title };
  if (SOURCE === "lesson_read_gate") {
    const free = parseFreeLesson(request.cookies.get(FREE_LESSON_COOKIE)?.value);
    const freeCourse = free ? getCourse(free.courseId) : null;
    const freeFound = freeCourse && free ? findLesson(freeCourse, free.lessonSlug) : null;
    if (freeCourse && freeFound) {
      series = { courseId: freeCourse.id, lessonSlug: freeFound.lesson.slug, title: freeFound.lesson.title };
    }
  }
  const before = await existingLead(email);

  let captured: Awaited<ReturnType<typeof captureLead>>;
  try {
    captured = await captureLead({
      email,
      source: SOURCE,
      // Same magnet for the cheat sheet, so the lead gets the lesson's series; `source` tells them apart.
      leadMagnet: `lesson:${series.courseId}/${series.lessonSlug}`,
      ...(phone
        ? {
            phone,
            smsConsent: {
              given: smsConsent,
              textVersion: SMS_CONSENT_VERSION,
              formSource: SOURCE,
              requestedAt: nowIso,
            },
          }
        : {}),
      lesson: { ...series, at: nowIso },
      utm: attribution.utm,
      referrer: attribution.referrer,
      landingPath: attribution.landingPath || lessonPath,
      ip,
      userAgent: request.headers.get("user-agent") || undefined,
      consentTextVersion: LESSON_EMAIL_CONSENT_VERSION,
    });
  } catch (e) {
    console.error("[lead/lesson-gate] capture failed", e);
    return NextResponse.json({ error: "We could not save that. Try again." }, { status: 500 });
  }

  // An already-confirmed lead coming in through a new topic starts that
  // topic's series here; its first email goes now.
  await sendDueFlowStepsNow(captured.flowDocId);

  const ctx = { courseId: course.id, lessonSlug: found.lesson.slug, attribution };
  const alert = {
    email,
    phone,
    smsConsent,
    courseTitle: course.title,
    lessonTitle: found.lesson.title,
    lessonPath,
    attribution,
  };
  if (step === "email") {
    await countFunnelStep("email_given", ctx);
    if (!before.exists) await sendLeadAlert({ ...alert, step: "email" });
    const emailResponse = NextResponse.json({ ok: true, step: "email" });
    // With the mobile optional, the email alone opens lessons and exercises.
    if (!MOBILE_REQUIRED) {
      try {
        applyReaderCookie(emailResponse, await createReaderSession(email));
      } catch (e) {
        console.error("[lead/lesson-gate] reader cookie failed", e);
        return NextResponse.json({ error: "We saved your email but could not open the lesson. Try again." }, { status: 500 });
      }
    }
    return emailResponse;
  }

  if (phone) {
    await countFunnelStep("mobile_given", ctx);
    if (!before.phone) await sendLeadAlert({ ...alert, step: "mobile" });
  }
  const response = NextResponse.json({ ok: true, step: "mobile" });
  try {
    applyReaderCookie(response, await createReaderSession(email));
  } catch (e) {
    console.error("[lead/lesson-gate] reader cookie failed", e);
    return NextResponse.json({ error: "We saved your details but could not open the exercise. Try again." }, { status: 500 });
  }
  return response;
}
