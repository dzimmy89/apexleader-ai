/** Where a lead came from. Only the coaching ones start an email flow. */
export const COACHING_NURTURE_MAGNETS = new Set([
  "coaching_qualifier",
  "coaching_application",
]);

/**
 * A library sign-in with no lesson behind it. It gets the general lesson
 * series on confirm, and never replaces a more specific magnet already on
 * the lead (a lesson, a coaching form).
 */
export const SIGNIN_LEAD_MAGNET = "university_signin";

// The calendar booking handler sets the lead magnet to
// "coaching_discovery_booked" once a discovery call is booked.
export const COACHING_POST_CALL_MAGNETS = new Set(["coaching_discovery_booked"]);
