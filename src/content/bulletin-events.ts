import type { ChurchEvent } from "./events";

/**
 * Events as the bulletin has them.
 *
 * The printed bulletin is the church's source of truth, and it consistently
 * knows things the calendar doesn't: events that were never added, real names
 * for entries someone abbreviated, and the description that makes an event
 * make sense to a stranger. This list is cross-referenced against the feeds
 * in lib/calendar.ts:
 *
 *   · A calendar entry matching one of these takes the bulletin's **title,
 *     description, and location** — that's where the bulletin is better.
 *   · The calendar keeps its own **date and time**, because it's edited
 *     continuously while the bulletin is a weekly snapshot.
 *   · Anything here the calendar has no match for is **added outright**, so a
 *     forgotten calendar entry doesn't mean a missing event on the site.
 *
 * `aliases` are the shorthand the calendar actually uses. "with Stephen" sat
 * on the Teens calendar as a half-typed title; the bulletin supplied the rest
 * of the name, and the alias is what stitches the two together.
 *
 * Times are only set where the bulletin states one. Everything else is
 * `allDay`, which renders as a date without inventing a time.
 */
export interface BulletinEvent extends ChurchEvent {
  /** Titles the calendar might use for the same event. */
  aliases?: string[];
}

export const bulletinEvents: BulletinEvent[] = [
  {
    slug: "fatherhood-workshop-dec2",
    title: "Community Dads Workshop",
    start: "2026-12-02T17:00:00-06:00",
    end: "2026-12-02T19:00:00-06:00",
    location: "Fellowship West, 823 W 6th St, Little Rock",
    description:
      "Community Dads: Being a Good Father — the first in a series of fatherhood workshops put on by Every Arkansan in partnership with Central, 5 to 7 PM in Fellowship West. For more info, contact Brian Beck or Carson Miller.",
    tag: "Outreach",
    ministrySlug: "outreach",
    aliases: [
      "Fatherhood Workshop",
      "Fatherhood Workshops",
      "Every Arkansan Fatherhood Workshop",
      "Community Dads",
      "Being a Good Father",
    ],
  },
  {
    slug: "advent-class-dec2",
    title: "Advent Wednesday",
    start: "2026-12-02T18:30:00-06:00",
    end: "2026-12-02T19:30:00-06:00",
    location: "Fellowship East, 823 W 6th St, Little Rock",
    description:
      "The Advent series, hosted by Steven Hovater and company in Fellowship East — three Wednesdays, December 2, 9, and 16. All are welcome. Kids' classes continue as usual; no Wednesday night class on December 23 or 30.",
    tag: "All Church",
    aliases: ["Advent", "Advent Class", "Advent Wednesdays", "Advent Series"],
  },
  {
    slug: "canvas-community-meal-dec9",
    title: "Canvas Community Meal",
    start: "2026-12-09T09:00:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description:
      "The monthly Canvas Community meal, serving the homeless community an evening meal on the second Wednesday. If you'd like to be connected to serve the meal, email Matt Thomas.",
    tag: "Outreach",
    ministrySlug: "outreach",
    aliases: ["Canvas", "Canvas Community", "Canvas Meal", "Canvas Community Meal"],
  },
  {
    slug: "advent-class-dec9",
    title: "Advent Wednesday",
    start: "2026-12-09T18:30:00-06:00",
    end: "2026-12-09T19:30:00-06:00",
    location: "Fellowship East, 823 W 6th St, Little Rock",
    description:
      "The Advent series, hosted by Steven Hovater and company in Fellowship East — three Wednesdays, December 2, 9, and 16. All are welcome. Kids' classes continue as usual; no Wednesday night class on December 23 or 30.",
    tag: "All Church",
  },
  {
    slug: "advent-class-dec16",
    title: "Advent Wednesday",
    start: "2026-12-16T18:30:00-06:00",
    end: "2026-12-16T19:30:00-06:00",
    location: "Fellowship East, 823 W 6th St, Little Rock",
    description:
      "The Advent series, hosted by Steven Hovater and company in Fellowship East — three Wednesdays, December 2, 9, and 16. All are welcome. Kids' classes continue as usual; no Wednesday night class on December 23 or 30.",
    tag: "All Church",
  },
  // Holiday class cancellations — from Jessica's Nov 28 and Dec 5 emails
  // ("classes will be cancelled for the holidays — Dec. 23, 27, 30") and the
  // Dec 6 PDF's Looking Ahead. "Worship as usual" confirmed by Travelle on
  // Dec 16. Also shown in the homepage holiday popup (holiday-notice.ts).
  {
    slug: "holiday-no-classes-dec23",
    title: "No Wednesday Night Classes",
    start: "2026-12-23T18:30:00-06:00",
    end: "2026-12-23T19:30:00-06:00",
    location: "823 W 6th St, Little Rock",
    description:
      "Wednesday night classes are cancelled for the holidays. They're off again on December 30, and the January schedule is coming soon.",
    tag: "All Church",
    aliases: ["No Class", "No Classes", "No Wednesday Class"],
  },
  {
    slug: "holiday-no-classes-dec27",
    title: "No Sunday Morning Bible Classes",
    start: "2026-12-27T09:15:00-06:00",
    end: "2026-12-27T10:00:00-06:00",
    location: "823 W 6th St, Little Rock",
    description:
      "Sunday morning Bible classes are cancelled for the holidays. Worship at 10:15 AM as usual.",
    tag: "All Church",
    aliases: ["No Sunday Class", "No Sunday School"],
  },
  {
    slug: "holiday-no-classes-dec30",
    title: "No Wednesday Night Classes",
    start: "2026-12-30T18:30:00-06:00",
    end: "2026-12-30T19:30:00-06:00",
    location: "823 W 6th St, Little Rock",
    description:
      "Wednesday night classes are cancelled for the holidays. The January schedule is coming soon.",
    tag: "All Church",
  },
  {
    slug: "flying-solo-nye-2026",
    title: "Flying Solo — New Year's Eve",
    // Dec 12 email: "a New Years Eve event for adults of all ages who are
    // single… to kick off a group of support called Flying Solo". Time and
    // place were in an attachment that never reached Drive or Gmail, so it's
    // date-only with the place marked to be announced.
    start: "2026-12-31T09:00:00-06:00",
    allDay: true,
    location: "Location to be announced",
    locationTba: true,
    description:
      "A New Year's Eve event for adults of all ages who are single. It's intended to kick off a support group called Flying Solo.\nMarilyn Baker and Neicey Morris-Foster are the contacts for info, including the time and place.",
    tag: "All Church",
    aliases: ["Flying Solo", "Flying Solo NYE", "New Years Eve Singles"],
  },
  {
    slug: "small-groups-dec6",
    title: "Small Groups Meet",
    start: "2026-12-06T09:00:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description: "Small groups meet. Contact Shannon Cooper to get connected.",
    tag: "Life Groups",
    ministrySlug: "life-groups",
    aliases: ["Small groups meet", "Small Groups"],
  },
  {
    slug: "ministry-leader-meeting-dec7",
    title: "Ministry Leader Meeting",
    // Time from the Dec 6 bulletin ("Meeting tomorrow 12/7 at 6pm").
    start: "2026-12-07T18:00:00-06:00",
    location: "823 W 6th St, Little Rock",
    description: "A meeting for Central's ministry leaders, 6 PM.",
    tag: "All Church",
    aliases: ["Ministry Leaders Meeting", "Ministry Leaders"],
  },
  {
    slug: "toy-store-prep-dec7",
    title: "Toy Store Prep Week",
    start: "2026-12-07T00:00:00-06:00",
    end: "2026-12-11T23:59:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description: "The week of getting ready for Toy Store on Saturday, December 12.",
    tag: "Outreach",
    ministrySlug: "outreach",
    aliases: ["Toy Store Prep", "Toy Store Set Up"],
  },
  {
    slug: "toy-store-2026",
    title: "Toy Store",
    start: "2026-12-12T07:00:00-06:00",
    end: "2026-12-12T12:00:00-06:00",
    location: "823 W 6th St, Little Rock",
    description:
      "Central's Toy Store serves 270 kids this year, 7 AM to noon. Volunteers needed: holly jolly shoppers, wrappers, food servers, greeters, and present transporters — wrapping experience not required, and there's something for everyone, even the young ones. Gift ideas for every age are on the fliers at the front table of the foyer and in the Facebook group, and the stocking banner in the lobby shows which age groups need the most. Donations can also be made through PushPay via the Give tab.",
    tag: "Outreach",
    ministrySlug: "outreach",
    // The Toy Store page carries all three links (give, gifts, volunteer).
    ctaLabel: "Give, donate, or volunteer",
    ctaHref: "/toy-store",
    aliases: ["Toy Store 2026", "Christmas Toy Store"],
  },
  {
    slug: "family-style-communion-dec6",
    title: "Family Style Communion",
    start: "2026-12-06T09:00:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description: "Communion is served family style during the regular Sunday service.",
    tag: "All Church",
  },
  {
    slug: "thirties-christmas-party-dec12",
    title: "30's Christmas Party",
    start: "2026-12-12T09:00:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description: "Christmas party for Central's 30's group.",
    tag: "Life Groups",
    ministrySlug: "life-groups",
    aliases: ["30s Christmas Party", "30's Christmas party", "Thirties Christmas Party"],
  },
  {
    slug: "homebound-holiday-gifts-dec13",
    title: "Holiday Gifts for Homebound Members",
    start: "2026-12-13T09:00:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description:
      "To honor our Central family members who are not able to worship with us in person, a holiday gift will be available Sunday, December 13, for delivery by any Central member willing to make a visit. There's a sign-up to bring a gift in the weekly email.",
    tag: "All Church",
    aliases: ["Homebound Gifts", "Holiday Gifts", "Shut-in Gifts"],
  },
  {
    slug: "small-groups-dec13",
    title: "Small Groups Meet",
    start: "2026-12-13T09:00:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description: "Small groups meet. Contact Shannon Cooper to get connected.",
    tag: "Life Groups",
    ministrySlug: "life-groups",
  },
  {
    slug: "teens-progressive-dinner",
    title: "Central Teens Progressive Dinner",
    // Nov 15 email said Dec 15; the Nov 22 PDF says Dec 13 in two places, so
    // the newer source wins. No time given, so it stays a date-only entry.
    start: "2026-12-13T09:00:00-06:00",
    allDay: true,
    location: "823 W 6th St, Little Rock",
    description:
      "Central Teens' Progressive Dinner. Students should bring a small ($5) gift for the gift exchange.",
    tag: "Central Teens",
    ministrySlug: "teens",
    aliases: ["Progressive Dinner", "Teen Progressive Dinner", "Teen's Progressive Dinner"],
  },
];

/**
 * Bulletin items deliberately kept off the public site.
 *
 * Showers, memorials, and anything naming a member's health belong in a
 * bulletin handed to the congregation, not on a page a search engine indexes.
 * They're recorded here so the information isn't lost and so a future pass
 * can surface them somewhere member-facing.
 */
export const withheldFromBulletin: { item: string; reason: string }[] = [
  { item: "Logan Patillo — wedding shower, August 9", reason: "member-personal" },
  { item: "Madison Allen — baby shower, August 30, 1 PM, Gym Alcove", reason: "member-personal" },
  {
    item: "Sarah Laffoon — baby shower, September 13; due October",
    reason:
      "member-personal; date corrected from September 14 — this week's bulletin says the 13th; due month added per this week's prayer list",
  },
  {
    item: "John Ramsey Allen (son of Jack & Madison Allen) — born September 10, temporary NICU stay",
    reason: "health information naming a minor — extra caution beyond the usual policy, per the Carson Brown precedent",
  },
  {
    item: "The Longo family (Bob and Amy) — grandson passed away unexpectedly, week of September 6",
    reason: "bereavement information about named individuals",
  },
  {
    item: "Caylie Mosley — expecting, January",
    reason: "member-personal, no public shower date given yet",
  },
  {
    item: "Bailey McManus — expecting, January",
    reason:
      "member-personal; shares a surname with Travelle — flagged in case it's his own family, for his call on whether to publish",
  },
  {
    item: "Katie Watson — expecting a girl, December (the Oct 18 email's shower attachment said boy; corrected in the Oct 25 email)",
    reason:
      "member-personal, no public shower date given yet; month corrected from January — this week's bulletin says December",
  },
  {
    item: "Jeanie Frauenthal — recovering from hip replacement surgery",
    reason: "health information about a named individual",
  },
  {
    item: "Georgia Walker — multi-car accident, banged up but doing well and home",
    reason: "health information about a named individual",
  },
  {
    item: "Phil Watts — stroke last week, left eye affected",
    reason: "health information about a named individual",
  },
  {
    item: "Het and Molly — engagement (praise)",
    reason: "member-personal family news, from the prayer list",
  },
  {
    item: "Brooke Money — expecting, February",
    reason: "member-personal, no public shower date given yet",
  },
  {
    item: "Virgie Reese-Dobson memorial service, August 8, Augusta, GA",
    reason: "private family service, out of state",
  },
  {
    item: "Named prayer requests (health, surgery, bereavement)",
    reason: "health information about named individuals",
  },
  {
    item: "Mo Brown — hospitalized for a second time this week, now home; meal train for the family",
    reason:
      "health information; the meal train sign-up is also withheld since publishing it would out the same hospitalization",
  },
  {
    item: "Matt McJunkins (friend of Scott & Amy Dutile) — recent back surgery",
    reason: "health information about a named individual",
  },
  {
    item: "Carson Brown (young son of Paden & Keith) — radiation treatment following tumor removal",
    reason: "health information naming a minor — extra caution beyond the usual policy",
  },
  {
    item: "Janet Hall — passed away the week of September 6; memorial service Thursday, September 17, 1 PM, Worship Center at Central",
    reason:
      "bereavement information about a named individual; per the Reese-Dobson precedent, memorial service details are withheld even when held at Central rather than off-site",
  },
  {
    item: "Mark Adkison & Pam Stamper — back issues",
    reason: "health information about named individuals",
  },
  {
    item: "Mark Adkison's dad, Ralph Hazel — passed away (previously: cancer treatment)",
    reason: "bereavement information about a named individual",
  },
  {
    item: "Meech & TK Geter's grandmother — cancer treatment",
    reason: "health information about a named individual",
  },
  {
    item: "Shelby Lillard (former member) — family prayer, her father passed away",
    reason: "bereavement information about a named individual",
  },
  {
    item: "Wilma Wilcox — family grieving her death",
    reason: "bereavement information about a named individual",
  },
  {
    item: "Graciella (Iglesia member) — mini stroke, prayers for her medical plan",
    reason: "health information about a named individual",
  },
  {
    item: "Gary Low — health struggles",
    reason: "health information about a named individual",
  },
  {
    item: "Roger Baker — health struggles",
    reason: "health information about a named individual",
  },
  {
    item: "The McEuen family — grieving the death of John (uncle to Matt McEuen)",
    reason: "bereavement information about named individuals",
  },
  {
    item: "Matt Thomas — hospitalized in Conway with a virus",
    reason: "health information about a named individual",
  },
  {
    item: "Nick Garlington — recovering from shoulder surgery",
    reason: "health information about a named individual",
  },
  {
    item: "Oden Moore (6, son of a friend of Becky Bell) — leukemia diagnosis",
    reason: "health information naming a minor — extra caution beyond the usual policy",
  },
  {
    item: "Emelia Duréy and Maggie Payne — expecting, January",
    reason: "member-personal, no public shower date given",
  },
  {
    item: "Barbara Hubert, Bobby Hall, Holly Perry — continued prayers",
    reason: "named prayer requests, presumed health-related",
  },
  {
    item: "Landon Dillie's personal email address (OnRamp Mentoring contact)",
    reason: "personal email address",
  },
  {
    item: "Rick and Barbara Jones's personal email address (Canvas meal prep helpers)",
    reason: "personal email address",
  },
  { item: "Weekly offering and budget figures", reason: "internal finances" },
  {
    item: "Harvest 2026 goal ($170,000) and the weekly Kids Harvest tub totals",
    reason: "giving figures — internal finances, same as the weekly offering",
  },
  {
    item: "November baby showers — Bailey McManus (Nov 1, 1 PM, Gym Alcove; Babylist registry linked in the email; expecting a girl), Caylie Mosley (Nov 7, 10:30 AM, at a member's home, registered at Target), Meika (Wilcox) Pratt (Nov 8, 1 PM, Gym Alcove; expecting a girl; Babylist registry linked in the email), Katie Watson (Nov 14)",
    reason:
      "member-personal; Emelia Duréy's Nov 15 shower is the one exception, published at Travelle's explicit request",
  },
  {
    item: "Vera Pollard — complicated health issues",
    reason: "health information about a named individual",
  },
  {
    item: "Lena Wilson — health issues",
    reason: "health information about a named individual",
  },
  {
    item: "Merrily Low — dealing with Alzheimer's",
    reason: "health information about a named individual",
  },
  {
    item: "Madi Davis — expecting, February",
    reason: "member-personal, no public shower date given",
  },
  {
    item: "Kelsey Swearengen — expecting, March; asked for prayers through the last few months as she manages a complication",
    reason: "member-personal and health information about a named individual",
  },
  {
    item: "The Lambs' daughter, Angie — recovering from an emergency appendectomy",
    reason: "health information about a named individual",
  },
  {
    item: "Brooke Money — baby shower, Sunday, December 13, 1 PM, at Bailey McManus's home in North Little Rock (address in the printed bulletin, not copied here); expecting a girl; Babylist registry linked in the emails. The Nov 28 email said the gym alcove; the Dec 5 email corrected it.",
    reason: "member-personal (bulletinPolicy.publishShowers); a member's home address on top",
  },
  {
    item: "Two more baby showers anticipated in January (per the Dec 5 email, no names or dates yet)",
    reason: "member-personal (bulletinPolicy.publishShowers)",
  },
  {
    item: "Tom Hess — battling pneumonia and Flu A",
    reason: "health information about a named individual",
  },
  {
    item: "Mark Adkison's dad, Ralph — prayers for his recovery, and for Sydney as she cares for him (the Oct bulletin had reported him as having passed; the Dec 6 bulletin lists him under recovery)",
    reason: "health information about named individuals; the two bulletins conflict, so nothing is inferred",
  },
  {
    item: "Amy Berryman — appendix removed; prayers for healing after surgery",
    reason: "health information about a named individual",
  },
  {
    item: "Parish Pollard — knee surgery the week of December 6; prayers for the procedure and recovery",
    reason: "health information about a named individual",
  },
  {
    item: "January baby showers — Kelsey Swearengen (January 10, expecting a girl, Babylist registry linked in the Dec 12 email) and Madi Davis (January 24, expecting a boy)",
    reason: "member-personal (bulletinPolicy.publishShowers)",
  },
  {
    item: "Josh Ward's personal email address (men's Prayer Pods contact)",
    reason: "personal email address; the announcement names him only",
  },
  {
    item: "Jackie Roberts (former member) — passed away the week of November 22; prayers for the family",
    reason: "bereavement information about a named individual",
  },
  {
    item: "The Perez family — praise, Lupita was baptized the week of November 22",
    reason:
      "named prayer-list item; a baptism is good news rather than health, so this is held for Travelle's call on whether to publish",
  },
  {
    item: "Brian Beck's work email address (Fatherhood workshops contact)",
    reason: "non-@arcentralchurch.org email address; the workshop itself is published with names only",
  },
  {
    item: "Trace and Sarah Laffoon — baby born September 28",
    reason: "member-personal family news, consistent with the shower and expecting-mother entries",
  },
  {
    item: "Service members list — Tevin Patillo, Chris McNair, Cornelius Hood, Kyla Jeter",
    reason:
      "names members' family relations (incl. Travelle's own sister); held back for his call on whether to publish",
  },
  {
    item: "Sanchez Adoption Celebration, August 20",
    reason:
      "adoption involves a minor's privacy on a permanently public, indexable page; held back for a human call rather than publishing by default",
  },
  {
    item: "Linda Barnes — recovering from recent surgery",
    reason: "health information about a named individual",
  },
  {
    item: "Allie Varner — recovering from an emergency appendectomy",
    reason: "health information about a named individual",
  },
  {
    item: "Ramsey — receiving extra care in the NICU",
    reason: "health information naming a minor — extra caution beyond the usual policy",
  },
  {
    item: "The Byer family, neighbors to the Dutiles — Joe died last week unexpectedly from a heart attack",
    reason: "bereavement information about named individuals",
  },
];
