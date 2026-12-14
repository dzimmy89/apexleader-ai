import { SENDER_EMAIL } from "@/lib/env";

/**
 * Which Google calendars the site reads and writes for coaching.
 *
 * COACH_CALENDAR_ID is the calendar site bookings are written to. In
 * production that is the "FromAItoBusiness — Discovery Calls" group calendar,
 * while calls David sets up by hand sit on hello@'s
 * primary calendar. Anything that needs every coaching call reads all of
 * coachReadCalendarIds(): COACH_READ_CALENDAR_IDS (comma separated) when set,
 * otherwise hello@'s primary calendar plus COACH_CALENDAR_ID.
 */
export function coachWriteCalendarId(): string {
  return process.env.COACH_CALENDAR_ID || SENDER_EMAIL;
}

export function coachReadCalendarIds(): string[] {
  const configured = (process.env.COACH_READ_CALENDAR_IDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  const ids = configured.length ? configured : [SENDER_EMAIL, coachWriteCalendarId()];
  return [...new Set(ids.map((id) => id.trim()).filter(Boolean))];
}

/**
 * Calendars a new booking must not clash with. That is every calendar in
 * coachReadCalendarIds() plus COACH_BUSY_CALENDAR_IDS (comma separated,
 * set in the deploy workflow): David's calendars on other domains. Those are
 * only checked through free/busy, never listed,
 * so they need nothing more than "See only free/busy" shared with hello@.
 */
export function coachBusyCalendarIds(): string[] {
  const extra = (process.env.COACH_BUSY_CALENDAR_IDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return [...new Set([...coachReadCalendarIds(), ...extra])];
}

/**
 * Mailboxes on other Google Workspaces that also host coaching calls, from
 * COACH_EXTRA_ACCOUNTS (comma separated), e.g. hello@defiuniversity.xyz.
 *
 * Domain-wide delegation is per Workspace, so the site's service account
 * reaches these only after that Workspace's admin adds the same client ID
 * with EXTRA_ACCOUNT_SCOPES. The sync then reads each one's primary calendar
 * and finds Meet recordings in its Drive, exactly as it does for hello@.
 */
export const EXTRA_ACCOUNT_SCOPES = [
  "https://www.googleapis.com/auth/calendar.readonly",
  "https://www.googleapis.com/auth/drive.readonly",
];

export function coachExtraAccounts(): string[] {
  const own = SENDER_EMAIL.trim().toLowerCase();
  return [
    ...new Set(
      (process.env.COACH_EXTRA_ACCOUNTS || "")
        .split(",")
        .map((id) => id.trim().toLowerCase())
        .filter((id) => id.includes("@") && id !== own)
    ),
  ];
}

/** Every mailbox whose Drive may hold a coaching recording: hello@ first. */
export function coachRecordingAccounts(): string[] {
  return [SENDER_EMAIL.trim().toLowerCase(), ...coachExtraAccounts()];
}
