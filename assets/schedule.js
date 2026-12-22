/**
 * Student Portal Release Schedule (Days 7–21)
 *
 * Edit this file anytime — locally or directly in GitHub's web editor —
 * to control when future lessons unlock automatically.
 * `scripts/build_student_portal.py` NEVER overwrites this file once created.
 *
 * MODES:
 *   1. "unlock_at" (default)
 *      Each day unlocks automatically at its exact ISO 8601 date/time below.
 *      - null       -> open immediately
 *      - "locked"   -> keep locked until you set a date or change to null
 *      - ISO string -> unlocks automatically at that date & time
 *
 *   2. "past_and_next"
 *      Enter each class's END date & time (or session start time).
 *      The portal automatically keeps ALL past days + the single NEXT upcoming
 *      day open, and locks every day after that until the current class ends.
 *      (Example: once Day 10's time passes, Day 11 unlocks automatically!)
 *
 * TIPS:
 *   - Always include your timezone offset (e.g. +05:30) so every device matches.
 *   - After graduation (or to unlock everything at once), set `enabled: false`.
 */
window.PORTAL_SCHEDULE = {
  enabled: true,
  mode: "unlock_at",
  days: {
    // Completed past days — open now
    "day-07": null,
    "day-08": null,
    "day-09": null,

    // Next upcoming class — open now
    "day-10": null,

    // Future days — unlock every Wednesday at 10:00 PM (+05:30), starting Dec 30, 2026
    "day-11": "2026-12-30T22:00:00+05:30",  // Wed, Dec 30, 2026
    "day-12": "2027-01-06T22:00:00+05:30",  // Wed, Jan 06, 2027
    "day-13": "2027-01-13T22:00:00+05:30",  // Wed, Jan 13, 2027
    "day-14": "2027-01-20T22:00:00+05:30",  // Wed, Jan 20, 2027
    "day-15": "2027-01-27T22:00:00+05:30",  // Wed, Jan 27, 2027
    "day-16": "2027-02-03T22:00:00+05:30",  // Wed, Feb 03, 2027
    "day-17": "2027-02-10T22:00:00+05:30",  // Wed, Feb 10, 2027
    "day-18": "2027-02-17T22:00:00+05:30",  // Wed, Feb 17, 2027
    "day-19": "2027-02-24T22:00:00+05:30",  // Wed, Feb 24, 2027
    "day-20": "2027-03-03T22:00:00+05:30",  // Wed, Mar 03, 2027
    "day-21": "2027-03-10T22:00:00+05:30",  // Wed, Mar 10, 2027
  },
};
