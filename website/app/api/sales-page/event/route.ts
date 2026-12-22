import { NextResponse, type NextRequest } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getDb } from "@/lib/firebase-admin";
import { isBotUserAgent } from "@/lib/funnel/events";
import { clientIpFromHeaders } from "@/lib/lead-rate-limit";
import {
  EMAIL_PAGE_COLLECTION,
  SALES_PAGE_COLLECTION,
  dayKey,
  linkKey,
  normalizeSource,
  parseStep,
} from "@/lib/sales-page/events";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 30;
const MAX_TRACKED_IPS = 5_000;
const hits = new Map<string, { count: number; resetAt: number }>();

function allow(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    if (hits.size >= MAX_TRACKED_IPS) hits.clear();
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= MAX_PER_WINDOW;
}

/** Adds one to today's total for a sales page step, or for an email page visit (page: "email"). Always 204: the page never waits on it. */
export async function POST(request: NextRequest) {
  const done = new NextResponse(null, { status: 204 });
  if (isBotUserAgent(request.headers.get("user-agent"))) return done;
  if (!allow(clientIpFromHeaders(request.headers) || "unknown")) return done;

  let body: Record<string, unknown> | null;
  try {
    body = (await request.json()) as Record<string, unknown> | null;
  } catch {
    return done;
  }
  const step = parseStep(body?.step);
  if (!step) return done;
  const emailPage = body?.page === "email";
  if (emailPage && step !== "visit") return done;
  const source = normalizeSource(body?.source);

  try {
    const day = dayKey(new Date());
    await getDb()
      .collection(emailPage ? EMAIL_PAGE_COLLECTION : SALES_PAGE_COLLECTION)
      .doc(day)
      .set(
        {
          day,
          totals: { [step]: FieldValue.increment(1) },
          bySource: { [source]: { [step]: FieldValue.increment(1) } },
          ...(emailPage
            ? { byLink: { [linkKey(body?.source, body?.campaign)]: { [step]: FieldValue.increment(1) } } }
            : {}),
          updatedAt: Date.now(),
        },
        { merge: true }
      );
  } catch (err) {
    console.error("[sales-page/event] count failed", err);
  }
  return done;
}
