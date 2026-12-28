export type CrestCode = "wd" | "cd" | "nd" | "og" | "sd" | "ed" | "ld";

export interface TickerGame {
  id: string;
  sport: string;
  level: string;
  status: "LIVE" | "FINAL" | "UPCOMING";
  periodOrTime: string;
  homeTeam: string;
  homeLogo: CrestCode;
  homeScore?: number;
  awayTeam: string;
  awayLogo: CrestCode;
  awayScore?: number;
  venue: string;
  isDemo?: boolean;
}

export interface FeaturedUpdate {
  id: string;
  tag: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  ctaLabel: string;
  ctaHref: string;
  isCollage?: boolean;
}

export interface QuickAccessLink {
  id: string;
  label: string;
  href: string;
  icon:
    | "store"
    | "directory"
    | "dragonfly"
    | "tickets"
    | "schedules"
    | "results"
    | "standings"
    | "forms";
  external?: boolean;
}

export interface ScheduleEvent {
  id: string;
  sport: string;
  gender: "Boys" | "Girls" | "Coed";
  level: "Varsity" | "JV";
  dateIso: string;
  dateLabel: string;
  time: string;
  opponent: string;
  opponentLogo: CrestCode;
  homeAway: "Home" | "Away";
  venue: string;
  status: "Upcoming" | "Completed";
  ticketsAvailable: boolean;
  watchAvailable: boolean;
  homeScore?: number;
  awayScore?: number;
  isDemo?: boolean;
}

export interface StandingRow {
  rank: number;
  team: string;
  logo: CrestCode;
  wins: number;
  losses: number;
  pct: string;
  conf: string;
  isCurrentSchool?: boolean;
}

export interface TeamStat {
  id: string;
  label: string;
  value: string;
  confAvg: string;
  barPct: number;
  isAccent?: boolean;
  note: string;
}

export interface SportProgram {
  id: string;
  name: string;
  season: "Fall" | "Winter" | "Spring";
  icon:
    | "basketball"
    | "football"
    | "soccer"
    | "volleyball"
    | "baseball"
    | "softball"
    | "track"
    | "wrestling"
    | "swimming"
    | "tennis"
    | "golf"
    | "cross-country"
    | "cheerleading"
    | "more";
}

export interface HighlightVideo {
  id: string;
  sport: string;
  title: string;
  teams: string;
  date: string;
  duration: string;
  thumbnail: string;
  url: string;
}

export interface BroadcastStream {
  id: string;
  status: "LIVE" | "UPCOMING" | "REPLAY";
  sport: string;
  title: string;
  date: string;
  venue: string;
  homeLogo: CrestCode;
  awayLogo: CrestCode;
  ctaLabel: string;
  url: string;
}

export interface NewsArticle {
  id: string;
  category: "Athletics" | "Scores" | "Announcements" | "Awards";
  title: string;
  date: string;
  summary: string;
  body: string;
  image: string;
  isLogo?: boolean;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  date: string;
  photoCount: number;
  cover: string;
  photos: { src: string; alt: string; caption: string }[];
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "dragonfly" | "file" | "shield" | "users" | "building" | "heart" | "help" | "award";
  external?: boolean;
}

export interface SocialPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  date: string;
}

export const SITE_META = {
  officialUrl: "https://www.westdavidsonhsathleticzone.com/",
  dragonflyUrl: "https://www.dragonflymax.com/",
  nfhsUrl: "https://www.nfhsnetwork.com/",
  address: "200 Dragon Dr., Lexington, NC 27295",
  conference: "NCHSAA 3A · Serving Churchland, Tyro & Reeds",
  instagramHandle: "@thedragonsclubwd",
  instagramMeta: "West Davidson Athletic Booster Club · 1,080 followers · 1,276 posts",
};

export const SCORE_TICKER_GAMES: TickerGame[] = [
  {
    id: "t1",
    sport: "Basketball",
    level: "Boys Varsity",
    status: "LIVE",
    periodOrTime: "Q4 · 2:14",
    homeTeam: "West Davidson",
    homeLogo: "wd",
    homeScore: 64,
    awayTeam: "Central Davidson",
    awayLogo: "cd",
    awayScore: 59,
    venue: "WDHS Gym",
    isDemo: true,
  },
  {
    id: "t2",
    sport: "Basketball",
    level: "Girls Varsity",
    status: "FINAL",
    periodOrTime: "Final",
    homeTeam: "West Davidson",
    homeLogo: "wd",
    homeScore: 58,
    awayTeam: "Ledford",
    awayLogo: "ld",
    awayScore: 49,
    venue: "WDHS Gym",
    isDemo: true,
  },
  {
    id: "t3",
    sport: "Basketball",
    level: "Boys JV",
    status: "FINAL",
    periodOrTime: "Final",
    homeTeam: "West Davidson",
    homeLogo: "wd",
    homeScore: 51,
    awayTeam: "North Davidson",
    awayLogo: "nd",
    awayScore: 44,
    venue: "WDHS Gym",
    isDemo: true,
  },
  {
    id: "t4",
    sport: "Wrestling",
    level: "Varsity",
    status: "UPCOMING",
    periodOrTime: "Thu · 6:00 PM",
    homeTeam: "West Davidson",
    homeLogo: "wd",
    awayTeam: "Oak Grove",
    awayLogo: "og",
    venue: "Away · Oak Grove HS",
    isDemo: true,
  },
  {
    id: "t5",
    sport: "Swimming",
    level: "Coed Varsity",
    status: "UPCOMING",
    periodOrTime: "Sat · 9:00 AM",
    homeTeam: "West Davidson",
    homeLogo: "wd",
    awayTeam: "County Meet",
    awayLogo: "sd",
    venue: "Davidson Aquatic Center",
    isDemo: true,
  },
];

export const FEATURED_UPDATES: FeaturedUpdate[] = [
  {
    id: "u1",
    tag: "Dragons Updates",
    headline: "West Davidson Dragons Athletics Hub",
    description:
      "Follow schedules, tickets, game highlights, conference news, and approved school photo galleries all in one place.",
    image: "/images/wd-west-collage.jpg",
    alt: "West Davidson Athletics photo collage spelling WEST with green Athletics script",
    ctaLabel: "Read More",
    ctaHref: "#news",
    isCollage: true,
  },
  {
    id: "u2",
    tag: "Top Story",
    headline: "Dragons Update: Winter Season in Full Swing",
    description:
      "Basketball, wrestling, and swimming schedules, gym updates, and NFHS broadcast links across all Dragons squads.",
    image: "/images/wd-basketball-huddle.jpg",
    alt: "West Davidson Dragons basketball team huddle inside gymnasium",
    ctaLabel: "View Schedule",
    ctaHref: "#schedule",
  },
  {
    id: "u3",
    tag: "Conference Honors",
    headline: "West Davidson Win Wells Fargo Conference Cup",
    description:
      "Celebrating our student-athletes, coaches, and community across fall, winter, and spring varsity programs.",
    image: "/images/gallery/gallery-01.jpg",
    alt: "West Davidson conference cup championship celebration",
    ctaLabel: "Read Story",
    ctaHref: "#news",
  },
];

export const QUICK_ACCESS_LINKS: QuickAccessLink[] = [
  { id: "store", label: "Online Spirit Store", href: SITE_META.officialUrl, icon: "store", external: true },
  { id: "directory", label: "Directory / Contacts", href: "#resources", icon: "directory" },
  { id: "dragonfly", label: "DragonFly", href: SITE_META.dragonflyUrl, icon: "dragonfly", external: true },
  { id: "tickets", label: "Tickets", href: "#schedule", icon: "tickets" },
  { id: "schedules", label: "Schedules", href: "#schedule", icon: "schedules" },
  { id: "results", label: "Results", href: "#ticker", icon: "results" },
  { id: "standings", label: "Standings", href: "#standings", icon: "standings" },
  { id: "forms", label: "Forms & Resources", href: "#resources", icon: "forms" },
];

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  {
    id: "e1",
    sport: "Basketball",
    gender: "Boys",
    level: "Varsity",
    dateIso: "20261223T193000",
    dateLabel: "Tue, Dec 23, 2026",
    time: "7:30 PM",
    opponent: "Central Davidson",
    opponentLogo: "cd",
    homeAway: "Home",
    venue: "WDHS Gymnasium",
    status: "Upcoming",
    ticketsAvailable: true,
    watchAvailable: true,
    isDemo: true,
  },
  {
    id: "e2",
    sport: "Basketball",
    gender: "Girls",
    level: "Varsity",
    dateIso: "20261226T180000",
    dateLabel: "Thu, Dec 26, 2026",
    time: "6:00 PM",
    opponent: "Ledford",
    opponentLogo: "ld",
    homeAway: "Away",
    venue: "Central HS Arena",
    status: "Upcoming",
    ticketsAvailable: true,
    watchAvailable: true,
    isDemo: true,
  },
  {
    id: "e3",
    sport: "Basketball",
    gender: "Boys",
    level: "JV",
    dateIso: "20261227T173000",
    dateLabel: "Fri, Dec 27, 2026",
    time: "5:30 PM",
    opponent: "North Davidson",
    opponentLogo: "nd",
    homeAway: "Home",
    venue: "WDHS Gymnasium",
    status: "Upcoming",
    ticketsAvailable: true,
    watchAvailable: false,
    isDemo: true,
  },
  {
    id: "e4",
    sport: "Basketball",
    gender: "Girls",
    level: "Varsity",
    dateIso: "20261230T180000",
    dateLabel: "Mon, Dec 30, 2026",
    time: "6:00 PM",
    opponent: "Oak Grove",
    opponentLogo: "og",
    homeAway: "Away",
    venue: "Oak Grove HS",
    status: "Upcoming",
    ticketsAvailable: true,
    watchAvailable: true,
    isDemo: true,
  },
  {
    id: "e5",
    sport: "Wrestling",
    gender: "Boys",
    level: "Varsity",
    dateIso: "20270102T180000",
    dateLabel: "Fri, Jan 2, 2027",
    time: "6:00 PM",
    opponent: "South Davidson",
    opponentLogo: "sd",
    homeAway: "Home",
    venue: "WDHS Auxiliary Gym",
    status: "Upcoming",
    ticketsAvailable: true,
    watchAvailable: false,
    isDemo: true,
  },
  {
    id: "e6",
    sport: "Basketball",
    gender: "Boys",
    level: "Varsity",
    dateIso: "20261218T193000",
    dateLabel: "Fri, Dec 18, 2026",
    time: "Final",
    opponent: "East Davidson",
    opponentLogo: "ed",
    homeAway: "Home",
    venue: "WDHS Gymnasium",
    status: "Completed",
    ticketsAvailable: false,
    watchAvailable: true,
    homeScore: 71,
    awayScore: 60,
    isDemo: true,
  },
];

export const STANDINGS_DATA: Record<string, StandingRow[]> = {
  "Boys Varsity Basketball": [
    { rank: 1, team: "West Davidson", logo: "wd", wins: 8, losses: 1, pct: ".889", conf: "5-0", isCurrentSchool: true },
    { rank: 2, team: "Central Davidson", logo: "cd", wins: 7, losses: 2, pct: ".778", conf: "4-1" },
    { rank: 3, team: "North Davidson", logo: "nd", wins: 6, losses: 3, pct: ".667", conf: "3-2" },
    { rank: 4, team: "Oak Grove", logo: "og", wins: 5, losses: 4, pct: ".556", conf: "2-3" },
  ],
  "Girls Varsity Basketball": [
    { rank: 1, team: "West Davidson", logo: "wd", wins: 7, losses: 2, pct: ".778", conf: "4-1", isCurrentSchool: true },
    { rank: 2, team: "Oak Grove", logo: "og", wins: 6, losses: 3, pct: ".667", conf: "4-1" },
    { rank: 3, team: "Central Davidson", logo: "cd", wins: 5, losses: 4, pct: ".556", conf: "3-2" },
    { rank: 4, team: "North Davidson", logo: "nd", wins: 3, losses: 6, pct: ".333", conf: "1-4" },
  ],
  "Boys Varsity Soccer": [
    { rank: 1, team: "West Davidson", logo: "wd", wins: 12, losses: 1, pct: ".923", conf: "6-0", isCurrentSchool: true },
    { rank: 2, team: "North Davidson", logo: "nd", wins: 9, losses: 4, pct: ".692", conf: "4-2" },
    { rank: 3, team: "Central Davidson", logo: "cd", wins: 8, losses: 5, pct: ".615", conf: "3-3" },
    { rank: 4, team: "Oak Grove", logo: "og", wins: 6, losses: 7, pct: ".462", conf: "2-4" },
  ],
};

export const TEAM_STATS_DATA: Record<string, TeamStat[]> = {
  "Boys Varsity Basketball": [
    { id: "pts", label: "Points / Game", value: "72.4", confAvg: "61.5", barPct: 86, note: "Demo season avg" },
    { id: "reb", label: "Rebounds / Game", value: "41.2", confAvg: "34.0", barPct: 78, note: "Demo season avg" },
    { id: "ast", label: "Assists / Game", value: "14.8", confAvg: "11.2", barPct: 74, isAccent: true, note: "Demo season avg" },
    { id: "stl", label: "Steals / Game", value: "7.6", confAvg: "6.1", barPct: 68, note: "Demo season avg" },
  ],
  "Girls Varsity Basketball": [
    { id: "pts", label: "Points / Game", value: "61.8", confAvg: "52.4", barPct: 84, note: "Demo season avg" },
    { id: "reb", label: "Rebounds / Game", value: "36.5", confAvg: "30.8", barPct: 76, note: "Demo season avg" },
    { id: "ast", label: "Assists / Game", value: "12.9", confAvg: "9.8", barPct: 72, isAccent: true, note: "Demo season avg" },
    { id: "stl", label: "Steals / Game", value: "9.4", confAvg: "6.7", barPct: 82, note: "Demo season avg" },
  ],
  "Boys Varsity Soccer": [
    { id: "gls", label: "Goals / Match", value: "3.4", confAvg: "1.9", barPct: 88, note: "Demo season avg" },
    { id: "sh", label: "Shots / Match", value: "16.2", confAvg: "11.4", barPct: 80, note: "Demo season avg" },
    { id: "ast", label: "Assists / Match", value: "2.8", confAvg: "1.5", barPct: 79, isAccent: true, note: "Demo season avg" },
    { id: "ga", label: "Goals Allowed", value: "0.7", confAvg: "1.8", barPct: 72, note: "Demo season avg" },
  ],
};

export const SPORTS_PROGRAMS: SportProgram[] = [
  { id: "basketball", name: "Basketball", season: "Winter", icon: "basketball" },
  { id: "football", name: "Football", season: "Fall", icon: "football" },
  { id: "soccer", name: "Soccer", season: "Fall", icon: "soccer" },
  { id: "volleyball", name: "Volleyball", season: "Fall", icon: "volleyball" },
  { id: "baseball", name: "Baseball", season: "Spring", icon: "baseball" },
  { id: "softball", name: "Softball", season: "Spring", icon: "softball" },
  { id: "track", name: "Track & Field", season: "Spring", icon: "track" },
  { id: "wrestling", name: "Wrestling", season: "Winter", icon: "wrestling" },
  { id: "swimming", name: "Swimming", season: "Winter", icon: "swimming" },
  { id: "tennis", name: "Tennis", season: "Spring", icon: "tennis" },
  { id: "golf", name: "Golf", season: "Spring", icon: "golf" },
  { id: "cross-country", name: "Cross Country", season: "Fall", icon: "cross-country" },
  { id: "cheerleading", name: "Cheerleading", season: "Fall", icon: "cheerleading" },
  { id: "more", name: "More Sports", season: "Fall", icon: "more" },
];

export const NFHS_HIGHLIGHTS: HighlightVideo[] = [
  {
    id: "v1",
    sport: "Boys Varsity Basketball",
    title: "Varsity Boys Highlights vs. Central Davidson",
    teams: "West Davidson vs. Central Davidson",
    date: "Dec 22, 2026",
    duration: "3:42",
    thumbnail: "/images/wd-court-highlights.jpg",
    url: SITE_META.nfhsUrl,
  },
  {
    id: "v2",
    sport: "Girls Varsity Basketball",
    title: "Varsity Girls Highlights vs. Central Davidson",
    teams: "West Davidson vs. Central Davidson",
    date: "Dec 22, 2026",
    duration: "2:58",
    thumbnail: "/images/sports/basketball.jpg",
    url: SITE_META.nfhsUrl,
  },
  {
    id: "v3",
    sport: "Boys Varsity Basketball",
    title: "Varsity Boys Highlights vs. North Davidson",
    teams: "West Davidson vs. North Davidson",
    date: "Dec 18, 2026",
    duration: "4:11",
    thumbnail: "/images/wd-court-highlights.jpg",
    url: SITE_META.nfhsUrl,
  },
  {
    id: "v4",
    sport: "Varsity Football",
    title: "Friday Night Lights: Dragons Overtime Victory",
    teams: "West Davidson vs. Oak Grove",
    date: "Nov 14, 2026",
    duration: "5:04",
    thumbnail: "/images/sports/football.jpg",
    url: SITE_META.nfhsUrl,
  },
];

export const LIVE_BROADCASTS: BroadcastStream[] = [
  {
    id: "b1",
    status: "LIVE",
    sport: "Boys Varsity Basketball",
    title: "West Davidson vs. Central Davidson",
    date: "Tonight · 7:30 PM",
    venue: "WDHS Gymnasium",
    homeLogo: "wd",
    awayLogo: "cd",
    ctaLabel: "Watch Live",
    url: SITE_META.nfhsUrl,
  },
  {
    id: "b2",
    status: "UPCOMING",
    sport: "Girls Varsity Basketball",
    title: "West Davidson at Ledford",
    date: "Thu, Dec 26 · 6:00 PM",
    venue: "Central HS Arena",
    homeLogo: "wd",
    awayLogo: "ld",
    ctaLabel: "Set Reminder",
    url: SITE_META.nfhsUrl,
  },
  {
    id: "b3",
    status: "REPLAY",
    sport: "Boys Varsity Basketball",
    title: "West Davidson vs. East Davidson",
    date: "Dec 18, 2026 · Final",
    venue: "WDHS Gymnasium",
    homeLogo: "wd",
    awayLogo: "ed",
    ctaLabel: "Watch Replay",
    url: SITE_META.nfhsUrl,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "n1",
    category: "Awards",
    title: "West Davidson Win Wells Fargo Conference Cup",
    date: "Dec 27, 2026",
    summary:
      "West Davidson High School athletics captures conference-wide recognition across fall, winter, and spring varsity programs.",
    body: "West Davidson High School has been honored with the Wells Fargo Conference Cup, reflecting consistent excellence from student-athletes, coaches, and booster club supporters across Churchland, Tyro, and Reeds.",
    image: "/images/gallery/gallery-01.jpg",
  },
  {
    id: "n2",
    category: "Scores",
    title: "West Davidson Fall Sports Scores",
    date: "Dec 22, 2026",
    summary:
      "A complete recap of varsity football, soccer, volleyball, and cross country results from the fall athletic season.",
    body: "Catch up on final scores, conference standings, and standout team milestones across all fall Dragons athletics teams before turning the page to winter competition.",
    image: "/images/sports/football.jpg",
  },
  {
    id: "n3",
    category: "Announcements",
    title: "New Athletic Website",
    date: "Dec 20, 2026",
    summary:
      "Welcome to the redesigned West Davidson Dragons Athletic Zone featuring faster schedules, mobile navigation, and DragonFly links.",
    body: "Our updated digital athletic hub brings together tickets, NFHS Network streams, DragonFly registration forms, conference standings, and photo galleries in one accessible experience.",
    image: "",
    isLogo: true,
  },
];

export const PHOTO_GALLERIES: GalleryAlbum[] = [
  {
    id: "g1",
    title: "2025–2026 Awards",
    date: "Jun 16, 2026",
    photoCount: 24,
    cover: "/images/gallery/gallery-02.jpg",
    photos: [
      { src: "/images/gallery/gallery-02.jpg", alt: "Dragons awards ceremony photo", caption: "2025–2026 Varsity Awards Night" },
      { src: "/images/gallery/gallery-01.jpg", alt: "Conference cup celebration", caption: "Wells Fargo Conference Cup celebration" },
      { src: "/images/gallery/gallery-03.jpg", alt: "Student-athlete recognition", caption: "Student-athlete honors" },
    ],
  },
  {
    id: "g2",
    title: "Winter Recognitions 2025",
    date: "Jun 16, 2026",
    photoCount: 18,
    cover: "/images/gallery/gallery-04.jpg",
    photos: [
      { src: "/images/gallery/gallery-04.jpg", alt: "Winter recognition team photo", caption: "Winter Recognitions 2025" },
      { src: "/images/gallery/gallery-05.jpg", alt: "Basketball recognition night", caption: "Basketball & Wrestling honors" },
      { src: "/images/sports/basketball.jpg", alt: "WDHS hardwood action", caption: "Home game atmosphere at WDHS Gym" },
    ],
  },
  {
    id: "g3",
    title: "2025 Recognitions",
    date: "Jun 16, 2026",
    photoCount: 31,
    cover: "/images/gallery/gallery-06.jpg",
    photos: [
      { src: "/images/gallery/gallery-06.jpg", alt: "2025 athletic recognitions", caption: "2025 Recognitions" },
      { src: "/images/gallery/gallery-07.jpg", alt: "Dragons team photo", caption: "Community & Booster Club night" },
      { src: "/images/sports/spirit.jpg", alt: "Dragons spirit section", caption: "Student section #WestIsBest" },
    ],
  },
];

export const RESOURCES_LIST: ResourceItem[] = [
  {
    id: "r1",
    title: "DragonFly Registration",
    description: "Required athlete eligibility, health, and compliance portal.",
    href: SITE_META.dragonflyUrl,
    icon: "dragonfly",
    external: true,
  },
  {
    id: "r2",
    title: "Athletic Handbook",
    description: "Student-athlete expectations, conduct policies, and guidelines.",
    href: SITE_META.officialUrl,
    icon: "shield",
    external: true,
  },
  {
    id: "r3",
    title: "Physical Examination Forms",
    description: "Approved NCHSAA pre-participation physical forms for families.",
    href: SITE_META.dragonflyUrl,
    icon: "file",
    external: true,
  },
  {
    id: "r4",
    title: "Coach Directory",
    description: "Head and assistant coach contact info across all sports.",
    href: SITE_META.officialUrl,
    icon: "users",
    external: true,
  },
  {
    id: "r5",
    title: "Facilities & Venues",
    description: "Directions and parking info for 200 Dragon Dr., Lexington, NC.",
    href: "#footer",
    icon: "building",
  },
  {
    id: "r6",
    title: "Booster Club",
    description: "Support West Davidson student-athletes via @thedragonsclubwd.",
    href: "#social",
    icon: "heart",
  },
  {
    id: "r7",
    title: "Parent Information",
    description: "Ticket policies, NFHS streaming access, and game-day tips.",
    href: "#schedule",
    icon: "award",
  },
  {
    id: "r8",
    title: "FAQs & Support",
    description: "Common questions on registration, tryouts, and schedules.",
    href: "#footer",
    icon: "help",
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  { id: "s1", image: "/images/gallery/gallery-03.jpg", alt: "Dragons athletes celebration", caption: "Dragons community night!", date: "2d ago" },
  { id: "s2", image: "/images/gallery/gallery-05.jpg", alt: "Tournament bracket graphic", caption: "Winter tournament schedule live", date: "4d ago" },
  { id: "s3", image: "/images/gallery/gallery-07.jpg", alt: "Team group photo", caption: "Proud of our winter athletes", date: "1w ago" },
  { id: "s4", image: "/images/sports/basketball.jpg", alt: "WDHS gymnasium court", caption: "Pack the gym tonight at 7:30 PM", date: "1w ago" },
  { id: "s5", image: "/images/sports/spirit.jpg", alt: "Student section spirit", caption: "Rivalry week energy #WestIsBest", date: "2w ago" },
];
