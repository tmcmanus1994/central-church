/**
 * The current week's bulletin, parsed from the weekly PDF.
 *
 * The printed bulletin is the church's source of truth: it carries events the
 * calendar misses, real names for entries the calendar abbreviates, and the
 * standing information (classes, ongoing ministries, order of worship) that
 * never appears on a calendar at all. Everything here comes from that PDF and
 * the Friday newsletter.
 *
 * `node scripts/import-bulletin.mjs <pdf>` parses a new bulletin into a draft
 * under `content-drafts/`, listing what changed and what needs a human read.
 * The curated copy below is then updated from it — the script never
 * overwrites this file, because bulletin shorthand ("30's potluck", "Chili
 * and Pushups") needs rewriting before it's public-facing.
 *
 * Both /bulletin and /hub read from here, so the two never drift apart.
 */

export interface BulletinAnnouncement {
  title: string;
  body: string;
  /** Staff contact only — member phone numbers and emails never publish. */
  contact?: { name: string; email?: string };
  href?: string;
}

export interface OngoingActivity {
  name: string;
  when?: string;
  detail: string;
  contact?: string;
  /** Links to the ministry page when one covers it. */
  href?: string;
}

export interface BulletinClass {
  name: string;
  detail: string;
  room?: string;
  teacher?: string;
}

/**
 * Sections the bulletin carries that a public website should not.
 *
 * Named health details, member phone numbers, family showers, and weekly
 * giving figures are all fine in a printed bulletin handed to the
 * congregation and wrong on a page anyone can find in a search engine. They
 * are parsed and kept here so the information isn't lost, and withheld from
 * rendering by the flags below.
 */
export const bulletinPolicy = {
  /** Named prayer requests carry health information about real people. */
  publishPrayerList: false,
  /** Weekly offering and budget figures. */
  publishGiving: false,
  /** Wedding and baby showers — member-personal, not church programming. */
  publishShowers: false,
};

export interface Bulletin {
  /** Human-readable week label, e.g. "July 26, 2026" */
  weekOf: string;
  /** Set once the weekly PDF is uploaded to /public/bulletins/. */
  pdfPath?: string;
  announcements: BulletinAnnouncement[];
  ongoing: OngoingActivity[];
  sundayClasses: BulletinClass[];
  wednesdayClasses: BulletinClass[];
  orderOfWorship: string[];
  kidsClosetNeeds: string[];
  /** Withheld unless `bulletinPolicy.publishGiving`. */
  giving: { lastWeek: string; weeklyBudget: string; ways: string[] };
  /** Withheld unless `bulletinPolicy.publishPrayerList`. */
  prayer: { heading: string; items: string[] }[];
  /** Past weeks, newest first. */
  archive: string[];
}

export const bulletin: Bulletin = {
  weekOf: "December 13, 2026",

  announcements: [
    {
      title: "Thank you for Toy Store!",
      body: "The biggest thank you for supporting and serving our Central friends and neighbors through all the efforts with Toy Store. Whether you shopped til you dropped, donated, wrapped, taped, prayed, or provided food — it's appreciated greatly!",
    },
    {
      title: "Letters from Mexico City and Tulsa",
      body: "There's a letter from Gonzalo attached to this week's email! He does such a good job introducing us to our brothers and sisters in Mexico City and how they are all sharing in the Lord's mission there. Be encouraged! Also enjoy an update from Andy Landes in Tulsa — his most recent letter is attached too. It is sure to bring the joy of the Lord to you. What wonderful things He has done and is doing in Tulsa!",
    },
    {
      title: "Flying Solo — New Year's Eve",
      body: "There is a New Year's Eve event for adults of all ages who are single. It's intended to kick off a support group called Flying Solo. Marilyn Baker and Neicey Morris-Foster are the contacts for info; details are in this week's email.",
    },
    {
      title: "Men's Prayer Pods — year 2",
      body: "Men, if you participated in Prayer Pods last year and had a positive experience, you're in luck: it's time to consider year 2! If you missed last January, it's your time to shine and get connected. Josh Ward is your contact for more info and signing up.",
    },
    {
      title: "Next semester: Key Moments in Church History",
      body: "Get excited for next semester's adult Bible classes on Sunday morning — Key Moments in Church History. You think history is boring? Maybe sometimes, but this will surely be an interesting study. Try it out, come on. You know you're a little interested…",
    },
    {
      title: "Classes this month",
      body: "Sunday mornings are various elective topics chosen by class teachers. Wednesday night Advent worship for adults, led by Steven Hovater in Fellowship East, wraps up December 16. Helping Hands is paused for the month, and kids' classes continue as usual. Class cancellations for the holidays: December 23, 27, and 30.",
    },
    {
      title: "Year-end giving statements",
      body: "Year-end giving statements will be sent via email again this year. Now is a good time to check that your contact info is correct on Breeze. Email Jessica if you need help.",
      contact: { name: "Jessica Ward", email: "jessica@arcentralchurch.org" },
    },
    {
      title: "West balcony closing for a facelift",
      body: "Balcony sitters: work on the West balcony is coming in the next few weeks — signs will be posted. If that's your chosen seat, please enjoy a change of scenery in the East balcony in the interim while ole Westie gets a facelift and new bulbs.",
    },
    {
      title: "New Safe Team signage",
      body: "You'll notice the new Safe Team signage around Central's campus. The team is standing by and regularly checking communications. If you have any questions about the signs or the Safe Team, scan the QR code, reply to the weekly email, or stop a staff member. You can also read about our approach and report a concern on the Safety page.",
      href: "/safety",
    },
    {
      title: "Coming up",
      body: "Today: small groups meet, holiday gifts for homebound members, and the Central Teens Progressive Dinner. Wednesday, December 16: the last Advent worship night. No classes December 23, 27, or 30. New Year's Eve: Flying Solo kicks off. In January: Key Moments in Church History begins on Sunday mornings, and men's Prayer Pods start year 2.",
    },
    {
      title: "Reserving a room",
      body: "To use any space in the building, call or email Jessica in the church office to reserve it.",
      contact: { name: "Jessica Ward", email: "jessica@arcentralchurch.org" },
    },
  ],

  ongoing: [
    {
      name: "Small Groups",
      when: "Twice monthly, September–May",
      detail: "Small communities who meet twice a month through the school year.",
      contact: "Shannon Cooper",
      href: "/ministries/life-groups",
    },
    {
      name: "OnRamp Mentoring",
      when: "Tuesday evenings through the school year",
      detail: "One evening a week mentoring a friend from the Central community.",
      contact: "Landon Dillie",
    },
    {
      name: "Encouragers Class",
      when: "Thursdays at 10:30 AM, August–May",
      detail: "Studying Romans this fall. Meets in Fellowship East.",
    },
    {
      name: "Preschool Story Time",
      when: "Fridays at 10 AM",
      detail: "In the Kids Area, for preschoolers and their parents.",
      href: "/ministries/children",
    },
    {
      name: "Mt. Zion Food Pantry",
      detail:
        "Bring non-perishable food to the foyer any time to help stock the Free Little Food Pantry.",
      href: "/ministries/outreach",
    },
    {
      name: "Kids Closet",
      detail:
        "Donate items in the foyer any time. Appointments can be made for large donations. Extra hands are needed hanging donations Wednesday mornings, 9–11 AM — come one week a month or every week.",
      contact: "Lacey Hines or Lizzie Wolhuter",
      href: "/ministries/kids-closet",
    },
    {
      name: "Sewing Group",
      when: "Fridays, 9–11 AM",
      detail: "Meets in the sewing room. Anyone is welcome, with a project in hand or willing to take one up.",
      contact: "Nancy Lamb or Barbara Jones",
    },
    {
      name: "Freedom Prayer",
      detail:
        "An intentional time of prayer for a specific need or struggle, or to seek a deeper connection with God. Sign up on the website.",
    },
    {
      name: "Canvas Community",
      when: "Second Wednesday each month",
      detail: "Serving the homeless community an evening meal.",
      contact: "Matt Thomas",
      href: "/ministries/outreach",
    },
    {
      name: "Spanish Worship Service",
      when: "Weekly, in the Spiritual Growth Center",
      detail: "A weekly service for our Spanish-speaking neighbors.",
      contact: "Matt Thomas",
      href: "/iglesia",
    },
    {
      name: "Book Study",
      when: "Starts Tuesday, September 15, 7:30 PM — every other week",
      detail:
        "Reading Inexpressible: Hesed and the Mystery of God's Lovingkindness by Michael Card, at a member's home. Message Andrea Tappe or Mary Joy Wilson for a headcount or help getting the book.",
      contact: "Andrea Tappe or Mary Joy Wilson",
    },
    {
      name: "Virtual Bible Study",
      when: "Weekly, online",
      detail: "Jane Estes hosts a weekly virtual bible study, sharing each week's topic on the Central Facebook page.",
      contact: "Jane Estes",
    },
  ],

  sundayClasses: [
    {
      name: "Adult Classes",
      detail:
        "Adult classes are studying various elective topics chosen by class teachers. No classes on Sunday, December 27. Next semester: Key Moments in Church History.",
      room: "Fellowship East & West, SGC Upstairs",
    },
    {
      name: "Bible 101",
      detail: "Got a question? Come as you are — no need to be an expert. Limited seating.",
      room: "SGC Library",
      teacher: "Shannon Cooper",
    },
    {
      name: "The Mix",
      detail: "A community of young adults.",
      room: "SGC Upstairs",
    },
    {
      name: "Teens",
      detail: "Teen area, SGC Upstairs.",
      room: "SGC Upstairs",
    },
    {
      name: "Kids",
      detail: "All ages, in the Kids Area.",
      room: "Kids Area",
    },
  ],

  wednesdayClasses: [
    {
      name: "Advent Worship",
      detail:
        "Advent worship nights for adults, three weeks only — December 2, 9, and 16. All are welcome. No Wednesday night class on December 23 or 30.",
      room: "Fellowship East",
      teacher: "Steven Hovater",
    },
    {
      name: "Helping Hands",
      detail:
        "An actionable opportunity to offer support and assistance to existing Central ministries. Paused for the month of December.",
      room: "SGC Upstairs, Kids Closet hallway",
    },
    {
      name: "The Mix — Making Disciples 101",
      detail: "A community of young adults.",
      room: "SGC Upstairs",
      teacher: "Meech Geter",
    },
  ],

  orderOfWorship: [
    "As you enter the auditorium, pick up a communion packet in the lobby",
    "O Come Let Us Adore Him (264)",
    "Welcome",
    "We Praise Thee O God (2)",
    "Let God Arise",
    "Communion",
    "Wonderful, Merciful, Savior",
    "Jesus, Let Us Come to Know You (768)",
    "Jesus Is Lord (180)",
    "Worthy Is the Lamb",
    "Dismiss Children's Church",
    "Magnificat",
    "Scripture Reading",
    "Sermon: Steven Hovater",
    "Fairest Lord Jesus (288)",
    "Family News",
  ],

  kidsClosetNeeds: [
    "Clothes — all kid sizes",
    "Children's shoes",
    "Diapers — sizes 5 & 6, and pull-ups 4T & 5T",
  ],

  giving: {
    lastWeek: "$16,757",
    weeklyBudget: "$20,000",
    ways: [
      "Dropbox in the lobby",
      "Central HUB",
      "Mail to P.O. Box 870, Little Rock, AR 72203",
    ],
  },

  prayer: [
    {
      heading: "Ongoing",
      items: [
        "Our friends and neighbors who are seeking the Lord, and those who are lost and trying to find their way.",
        "The homeless, the chronically ill, shut-ins, foster parents and children, the unemployed, the unsaved, the incarcerated, and those dealing with mental illness, grief, depression, and anxiety.",
      ],
    },
    {
      heading: "Our missionaries",
      items: [
        "The Bills Family (Ghana)",
        "The Cerecedos (Mexico)",
        "The Daggett Family (Peru)",
      ],
    },
  ],

  archive: [
    "December 6, 2026",
    "November 29, 2026",
    "November 22, 2026",
    "November 15, 2026",
    "November 8, 2026",
    "November 1, 2026",
    "October 25, 2026",
    "October 18, 2026",
    "October 11, 2026",
    "September 27, 2026",
    "September 20, 2026",
    "September 13, 2026",
    "September 6, 2026",
    "August 30, 2026",
    "August 23, 2026",
    "August 16, 2026",
    "August 9, 2026",
    "August 2, 2026",
    "July 26, 2026",
    "July 19, 2026",
    "July 12, 2026",
    "July 5, 2026",
    "June 28, 2026",
  ],
};
