/**
 * Holiday schedule lightbox on the homepage.
 *
 * Every line here comes from Jessica Ward's weekly emails and printed
 * bulletins (Nov 22 – Dec 13, 2026): "classes will be cancelled for the
 * holidays — Dec. 23, 27, 30. That's two Wednesdays and a Sunday
 * morning", Advent worship nights run through Dec 16, Flying Solo on New
 * Year's Eve, and Key Moments in Church History next semester. Nothing
 * else is implied. "Sunday worship at 10:15 AM continues as usual" was
 * confirmed by Travelle on Dec 16 — the emails only mention classes.
 *
 * Each item hides itself after its `date` (Central time), and the whole
 * box stops appearing after `showUntil`. Change `version` whenever the
 * content changes so visitors who closed the old one see the new one.
 */
export interface HolidayItem {
  /** YYYY-MM-DD, Central time. The item hides after this day. */
  date: string;
  /** Short date label shown on the left, e.g. "Wed, Dec 23". */
  when: string;
  title: string;
  detail?: string;
}

export const holidayNotice = {
  version: "2026-holidays-1",
  /** Last day the box appears (inclusive, Central time). */
  showUntil: "2026-12-31",
  eyebrow: "Christmas & New Year",
  title: "Our holiday schedule",
  intro:
    "Classes take a break for the holidays — two Wednesdays and a Sunday morning — but Sunday worship at 10:15 AM continues as usual. Here's what's happening at Central through the new year.",
  items: [
    {
      date: "2026-12-16",
      when: "Wed, Dec 16",
      title: "Last Advent worship night",
      detail: "6:30 PM in Fellowship East, led by Steven Hovater. All are welcome.",
    },
    {
      date: "2026-12-23",
      when: "Wed, Dec 23",
      title: "No Wednesday night classes",
    },
    {
      date: "2026-12-27",
      when: "Sun, Dec 27",
      title: "No Sunday morning Bible classes",
      detail: "Worship at 10:15 AM as usual.",
    },
    {
      date: "2026-12-30",
      when: "Wed, Dec 30",
      title: "No Wednesday night classes",
    },
    {
      date: "2026-12-31",
      when: "Thu, Dec 31",
      title: "Flying Solo — New Year's Eve",
      detail:
        "An event for single adults of all ages, kicking off a new support group. Marilyn Baker and Neicey Morris-Foster have the details.",
    },
  ] satisfies HolidayItem[],
  footnote:
    "In January, Sunday adult classes begin Key Moments in Church History. The full winter schedule is coming soon.",
  link: { label: "See all events", href: "/events" },
  /** The thin strip under the service-times bar that reopens the box. */
  strip: { text: "Christmas & New Year schedule", action: "View" },
};

/** Window event the header strip fires to reopen the lightbox. */
export const OPEN_HOLIDAY_EVENT = "central:open-holiday-schedule";
