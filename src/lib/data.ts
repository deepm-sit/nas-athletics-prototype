export type Season = "Fall" | "Winter" | "Spring";
export type SchoolFeature =
  | "tickets"
  | "watch"
  | "registration"
  | "onlineStore"
  | "boosterClub"
  | "coachDirectory"
  | "news"
  | "scores"
  | "schedules"
  | "sponsorships";
export interface NavigationItem {
  label: string;
  href: string;
  feature?: SchoolFeature;
}
export interface HomepageSection {
  id: string;
  title: string;
  enabled: boolean;
}
export interface SchoolIntegrations {
  tickets?: string;
  streaming?: string;
  registration?: string;
}
export interface SocialLink {
  label: string;
  href: string;
}
export interface SchoolConfig {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brandName?: string;
  tabTitle?: string;
  mascot: string;
  districtId: string;
  state: string;
  city: string;
  address?: string;
  domain: string;
  logo: string;
  logoSrc?: string;
  footerLogo?: string;
  favicon?: string;
  appleIcon?: string;
  timezone: string;
  gradeBand: "high" | "middle";
  demo?: boolean;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    backgroundColor: string;
    foregroundColor: string;
    headingFont: string;
    bodyFont: string;
    appearance: "light" | "dark";
    layout: "sports-first" | "news-first" | "information-first" | "showcase";
  };
  features: Record<SchoolFeature, boolean>;
  navigation: NavigationItem[];
  homepageSections: HomepageSection[];
  integrations: SchoolIntegrations;
  socialLinks: SocialLink[];
  featuredInstagramSchoolId?: string;
  featuredEventsSchoolId?: string;
  athleticZone?: "montgomery";
}
export function athleticsBrandName(school: SchoolConfig) {
  return school.brandName ?? (/mascot not supplied/i.test(school.mascot)
    ? school.shortName
    : school.mascot);
}

export interface District {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  schools: number;
  athletes: number;
  demo?: boolean;
}
export interface Sport {
  id: string;
  name: string;
  season: Season;
  gender: "Boys" | "Girls" | "Coed";
  levels: string[];
}
export interface SportEvent {
  id: string;
  schoolId: string;
  sport: string;
  team: string;
  opponent: string;
  date: string;
  time: string;
  venue: string;
  home: boolean | null;
  startsAt?: string;
  result?: { school: number; opponent: number };
  status: "upcoming" | "live" | "final";
  homeScore?: number;
  awayScore?: number;
}
export function schoolResult(event: SportEvent) {
  if (event.result) return event.result;
  if (event.homeScore == null || event.awayScore == null || event.home == null) return null;
  return event.home
    ? { school: event.homeScore, opponent: event.awayScore }
    : { school: event.awayScore, opponent: event.homeScore };
}
export interface NewsArticle {
  id: string;
  schoolId: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  image: string;
}
export interface Coach {
  id: string;
  schoolId: string;
  name: string;
  sport: string;
  team: string;
  role: string;
  email: string;
}
const nav: NavigationItem[] = [
  { label: "Sports", href: "sports" },
  { label: "Schedule", href: "schedule", feature: "schedules" },
  { label: "News", href: "news", feature: "news" },
  { label: "Coaches", href: "coaches", feature: "coachDirectory" },
  { label: "Registration", href: "registration", feature: "registration" },
  { label: "Resources", href: "resources" },
];
const baseFeatures: Record<SchoolFeature, boolean> = {
  tickets: true,
  watch: true,
  registration: true,
  onlineStore: false,
  boosterClub: false,
  coachDirectory: true,
  news: true,
  scores: true,
  schedules: true,
  sponsorships: true,
};
const instagramBySchoolId: Partial<Record<string, string>> = {
  "sch-west": "https://www.instagram.com/westcabsports/",
  "sch-wootton":
    "https://www.instagram.com/woottonsports/?utm_source=ig_embed&ig_rid=A1ZTAlVVVQbdyRxrRNaxkNT",
};

function school(
  id: string,
  slug: string,
  name: string,
  mascot: string,
  districtId: string,
  state: string,
  city: string,
  domain: string,
  primaryColor: string,
  secondaryColor: string,
  accentColor: string,
  extra: Partial<Record<SchoolFeature, boolean>> = {},
  layout: SchoolConfig["theme"]["layout"] = "sports-first",
  demo = false,
  gradeBand: SchoolConfig["gradeBand"] = "high",
): SchoolConfig {
  return {
    id,
    slug,
    name,
    shortName: id === "sch-wootton" ? "Wootton" : name.replace(" High School", ""),
    ...((id === "sch-wootton" || id === "sch-west-davidson") && {
      brandName: id === "sch-wootton" ? "Partriots" : name,
      tabTitle: "Thomas S Wootton High School - Patriots Official Athletic Website",
      featuredEventsSchoolId: "sch-wootton",
      athleticZone: "montgomery" as const,
      logoSrc: "/images/wootton-flag.webp",
      footerLogo: "/images/wootton-athletics.webp",
      favicon: "/images/wootton-icon-32.png",
      appleIcon: "/images/wootton-icon-180.png",
    }),
    mascot,
    districtId,
    state,
    city,
    domain,
    logo: name === mascot ? name : `${name.split(" ")[0]} ${mascot}`,
    timezone: state === "Maryland" ? "America/New_York" : "America/New_York",
    gradeBand,
    demo,
    theme: {
      primaryColor,
      secondaryColor,
      accentColor,
      backgroundColor: "#f5f4f0",
      foregroundColor: "#191919",
      headingFont: layout === "news-first" ? "Trebuchet MS" : layout === "information-first" ? "Verdana" : "Arial Narrow",
      bodyFont: id === "sch-northwest" ? "Tahoma" : id === "sch-wootton" ? "Verdana" : "Arial",
      appearance: "light",
      layout,
    },
    features: { ...baseFeatures, ...extra },
    navigation: nav,
    homepageSections: [
      { id: "games", title: "Upcoming games", enabled: true },
      { id: "news", title: "Latest news", enabled: true },
      { id: "sports", title: "Explore sports", enabled: true },
      { id: "watch", title: `Watch the ${mascot === "Mascot not supplied" ? name.replace(" High School", "") : mascot}`, enabled: true },
    ],
    integrations: { tickets: "", streaming: "", registration: "" },
    featuredInstagramSchoolId: id === "sch-west-davidson" ? "sch-wootton" : undefined,
    socialLinks: instagramBySchoolId[id]
      ? [{ label: "Instagram", href: instagramBySchoolId[id] }]
      : [],
  };
}
export const schools: SchoolConfig[] = [
  school(
    "sch-west-davidson",
    "partriots",
    "PARTRIOTS",
    "PARTRIOTS",
    "dist-davidson",
    "North Carolina",
    "Lexington",
    "partriots.demo.local",
    "#D50000",
    "#8B0000",
    "#FFD200",
    { onlineStore: true },
  ),
  school(
    "sch-west",
    "west-cabarrus",
    "West Cabarrus High School",
    "Wolverines",
    "dist-cabarrus",
    "North Carolina",
    "Concord",
    "westcabarrusathleticzone.com",
    "#ad1924",
    "#151515",
    "#b7b7b7",
    { onlineStore: true },
  ),
  school(
    "sch-northwest",
    "northwest-cabarrus",
    "Northwest Cabarrus High School",
    "Trojans",
    "dist-cabarrus",
    "North Carolina",
    "Concord",
    "northwestcabarrusathleticzone.com",
    "#e87519",
    "#151515",
    "#f2bb78",
    { registration: false, onlineStore: false, boosterClub: true },
    "information-first",
  ),
  school(
    "sch-wootton",
    "wootton",
    "Thomas S Wootton High School",
    "Patriots",
    "dist-montgomery",
    "Maryland",
    "Rockville",
    "woottonsports.com",
    "#b51f35",
    "#102b4e",
    "#ffffff",
    { onlineStore: false },
    "news-first",
  ),
  school(
    "sch-mount",
    "mount-pleasant",
    "Mount Pleasant High School",
    "Tigers",
    "dist-cabarrus",
    "North Carolina",
    "Mount Pleasant",
    "mountpleasantsports.example",
    "#164a9b",
    "#e8b331",
    "#ffffff",
  ),
  school(
    "sch-robinson",
    "jay-m-robinson",
    "Jay M. Robinson High School",
    "Bulldogs",
    "dist-cabarrus",
    "North Carolina",
    "Concord",
    "jmrathletics.example",
    "#7a263a",
    "#ffffff",
    "#b4b7ba",
  ),
  school(
    "sch-ridge",
    "hickory-ridge",
    "Hickory Ridge High School",
    "Raging Bulls",
    "dist-cabarrus",
    "North Carolina",
    "Harrisburg",
    "hickoryridgeathletics.example",
    "#142c49",
    "#ffffff",
    "#d2d7dd",
  ),
  school(
    "sch-cox",
    "cox-mill",
    "Cox Mill High School",
    "Chargers",
    "dist-cabarrus",
    "North Carolina",
    "Concord",
    "coxmillsports.example",
    "#522c83",
    "#171717",
    "#27a7a1",
  ),
  school(
    "sch-concord",
    "concord",
    "Concord High School",
    "Spiders",
    "dist-cabarrus",
    "North Carolina",
    "Concord",
    "concordspiders.example",
    "#171717",
    "#d0a72c",
    "#ffffff",
  ),
  school(
    "sch-central",
    "central-cabarrus",
    "Central Cabarrus High School",
    "Vikings",
    "dist-cabarrus",
    "North Carolina",
    "Concord",
    "centralvikings.example",
    "#17613d",
    "#d3ac40",
    "#ffffff",
  ),
  school(
    "sch-alexander-central",
    "alexander-central",
    "Alexander Central High School",
    "Cougars",
    "dist-alexander",
    "North Carolina",
    "Taylorsville",
    "alexandercentralathletics.example",
    "#1f3d67",
    "#16253b",
    "#d9b84e",
  ),
  school(
    "sch-ashe-county",
    "ashe-county",
    "Ashe County High School",
    "Huskies",
    "dist-ashe",
    "North Carolina",
    "West Jefferson",
    "ashecountyathletics.example",
    "#563b7b",
    "#27252d",
    "#c8c5ce",
  ),
  school(
    "sch-cms-demo",
    "cms-demo-high-school",
    "CMS Demo High School",
    "Sample Team",
    "dist-cms",
    "North Carolina",
    "Charlotte",
    "cms-demo.example",
    "#1d4b75",
    "#182533",
    "#e4b744",
    {},
    "sports-first",
    true,
  ),
  school(
    "sch-central-davidson",
    "central-davidson",
    "Central Davidson High School",
    "Spartans",
    "dist-davidson",
    "North Carolina",
    "Lexington",
    "centraldavidson.example",
    "#1E3A8A",
    "#101218",
    "#F59E0B",
    {},
    "sports-first",
  ),
  school(
    "sch-east-davidson",
    "east-davidson",
    "East Davidson High School",
    "Golden Eagles",
    "dist-davidson",
    "North Carolina",
    "Thomasville",
    "eastdavidson.example",
    "#1D4ED8",
    "#101218",
    "#FFD200",
    {},
    "sports-first",
  ),
  school(
    "sch-ledford",
    "ledford",
    "Ledford High School",
    "Panthers",
    "dist-davidson",
    "North Carolina",
    "Thomasville",
    "ledford.example",
    "#B91C1C",
    "#101218",
    "#E5E7EB",
    {},
    "sports-first",
  ),
  school(
    "sch-north-davidson",
    "north-davidson",
    "North Davidson High School",
    "Black Knights",
    "dist-davidson",
    "North Carolina",
    "Lexington",
    "northdavidson.example",
    "#EA580C",
    "#101218",
    "#F3F4F6",
    {},
    "sports-first",
  ),
  school(
    "sch-oak-grove",
    "oak-grove",
    "Oak Grove High School",
    "Grizzlies",
    "dist-davidson",
    "North Carolina",
    "Winston-Salem",
    "oakgrove.example",
    "#0F766E",
    "#101218",
    "#FDE047",
    {},
    "sports-first",
  ),
  school(
    "sch-south-davidson",
    "south-davidson",
    "South Davidson High School",
    "Wildcats",
    "dist-davidson",
    "North Carolina",
    "Denton",
    "southdavidson.example",
    "#15803D",
    "#101218",
    "#FACC15",
    {},
    "sports-first",
  ),
  school(
    "sch-davidson-demo",
    "davidson-demo-high-school",
    "Davidson Demo High School",
    "Sample Team",
    "dist-davidson",
    "North Carolina",
    "Lexington",
    "davidson-demo.example",
    "#315b49",
    "#172921",
    "#d0b05c",
    {},
    "sports-first",
    true,
  ),
  school(
    "sch-davie-demo",
    "davie-demo-high-school",
    "Davie Demo High School",
    "Sample Team",
    "dist-davie",
    "North Carolina",
    "Mocksville",
    "davie-demo.example",
    "#7c2933",
    "#242529",
    "#d3d4d5",
    {},
    "sports-first",
    true,
  ),
  school("sch-cc-griffin", "cc-griffin-middle", "C.C. Griffin Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Concord", "cc-griffin.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-concord-middle", "concord-middle", "Concord Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Concord", "concord-middle.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-harris-road", "harris-road-middle", "Harris Road Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Concord", "harris-road.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-hickory-middle", "hickory-ridge-middle", "Hickory Ridge Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Harrisburg", "hickory-middle.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-fries", "jn-fries-stem-middle", "J.N. Fries STEM Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Concord", "jn-fries.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-mount-middle", "mount-pleasant-middle", "Mount Pleasant Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Mount Pleasant", "mount-middle.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-northwest-middle", "northwest-cabarrus-middle", "Northwest Cabarrus STEM Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Concord", "northwest-middle.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-roberta-road", "roberta-road-middle", "Roberta Road Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Concord", "roberta-road.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
  school("sch-winkler", "winkler-middle", "Winkler Middle", "Mascot not supplied", "dist-cabarrus", "North Carolina", "Concord", "winkler-middle.demo.local", "#24354b", "#161d29", "#d2b14f", {}, "information-first", true, "middle"),
];
export const districts: District[] = [
  {
    id: "dist-alexander",
    slug: "alexander-county-schools",
    name: "Alexander County Schools",
    city: "Taylorsville",
    state: "North Carolina",
    schools: 1,
    athletes: 600,
  },
  {
    id: "dist-ashe",
    slug: "ashe-county-schools",
    name: "Ashe County Schools",
    city: "West Jefferson",
    state: "North Carolina",
    schools: 1,
    athletes: 600,
  },
  {
    id: "dist-cabarrus",
    slug: "cabarrus-county-schools",
    name: "Cabarrus County Schools",
    city: "Concord",
    state: "North Carolina",
    schools: 17,
    athletes: 9600,
  },
  {
    id: "dist-cms",
    slug: "charlotte-mecklenburg-schools",
    name: "Charlotte-Mecklenburg Schools",
    city: "Charlotte",
    state: "North Carolina",
    schools: 68,
    athletes: 25200,
  },
  {
    id: "dist-davidson",
    slug: "davidson-county-schools",
    name: "Davidson County Schools",
    city: "Lexington",
    state: "North Carolina",
    schools: 14,
    athletes: 8400,
  },
  {
    id: "dist-davie",
    slug: "davie-county-schools",
    name: "Davie County Schools",
    city: "Mocksville",
    state: "North Carolina",
    schools: 4,
    athletes: 1200,
  },
  {
    id: "dist-montgomery",
    slug: "montgomery-county-public-schools",
    name: "Montgomery County Public Schools",
    city: "Rockville",
    state: "Maryland",
    schools: 25,
    athletes: 15000,
    demo: true,
  },
];
export const sports: Sport[] = [
  {
    id: "football",
    name: "Football",
    season: "Fall",
    gender: "Boys",
    levels: ["Varsity", "Junior varsity"],
  },
  {
    id: "soccer",
    name: "Soccer",
    season: "Fall",
    gender: "Boys",
    levels: ["Varsity", "Junior varsity"],
  },
  {
    id: "volleyball",
    name: "Volleyball",
    season: "Fall",
    gender: "Girls",
    levels: ["Varsity", "Junior varsity"],
  },
  {
    id: "basketball",
    name: "Basketball",
    season: "Winter",
    gender: "Boys",
    levels: ["Varsity", "Junior varsity", "Freshman"],
  },
  {
    id: "basketball-g",
    name: "Basketball",
    season: "Winter",
    gender: "Girls",
    levels: ["Varsity", "Junior varsity"],
  },
  {
    id: "wrestling",
    name: "Wrestling",
    season: "Winter",
    gender: "Coed",
    levels: ["Varsity"],
  },
  {
    id: "baseball",
    name: "Baseball",
    season: "Spring",
    gender: "Boys",
    levels: ["Varsity", "Junior varsity"],
  },
  {
    id: "softball",
    name: "Softball",
    season: "Spring",
    gender: "Girls",
    levels: ["Varsity", "Junior varsity"],
  },
  {
    id: "track",
    name: "Track & Field",
    season: "Spring",
    gender: "Coed",
    levels: ["Varsity"],
  },
];
const demoOpponents = ["Northwest Cabarrus", "West Cabarrus", "Gaithersburg", "Concord", "Central Cabarrus", "Jay M. Robinson", "Hickory Ridge", "Cox Mill", "Mount Pleasant", "Ashe County", "Alexander Central"];
const demoSports = ["Basketball", "Wrestling", "Soccer", "Track & Field"];
const swimmingPrograms: Sport[] = [
  { id: "swimming", name: "Swimming", gender: "Boys", levels: ["Varsity"], season: "Winter" },
  { id: "swimming-g", name: "Swimming", gender: "Girls", levels: ["Varsity"], season: "Winter" },
];

export function schoolSports(schoolId: string) {
  return schoolId === "sch-wootton" ? [...sports, ...swimmingPrograms] : sports;
}

// The results list supplies team scores but does not identify the home side.
function woottonFinal(
  date: string, team: "Boys" | "Girls", sport: "Basketball" | "Swimming",
  opponent: string, result?: SportEvent["result"],
): SportEvent {
  return {
    id: `wootton-${date}-${team}-${sport}`.toLowerCase(),
    schoolId: "sch-wootton", team: `${team} Varsity`, sport, date, opponent,
    home: null, venue: "", time: "", status: "final", result,
  };
}

export const featuredEvents: SportEvent[] = [
  {
    id: "wootton-2027-01-05-girls-basketball",
    schoolId: "sch-wootton",
    team: "Girls Varsity",
    sport: "Basketball",
    opponent: "Winston Churchill High School",
    date: "2027-01-05",
    time: "7:15 PM EST",
    startsAt: "2027-01-05T19:15:00-05:00",
    venue: "Winston Churchill High School (Potomac, MD)",
    home: false,
    status: "upcoming",
  },
  woottonFinal("2026-12-22", "Boys", "Basketball", "Bethesda-Chevy Chase High School", { school: 54, opponent: 58 }),
  woottonFinal("2026-12-21", "Girls", "Basketball", "Bethesda-Chevy Chase High School", { school: 58, opponent: 51 }),
  woottonFinal("2026-12-19", "Boys", "Swimming", "Northwest High School", { school: 84, opponent: 35 }),
  woottonFinal("2026-12-19", "Girls", "Swimming", "Northwest High School", { school: 77, opponent: 33 }),
  woottonFinal("2026-12-19", "Boys", "Basketball", "Walt Whitman High School", { school: 50, opponent: 69 }),
  woottonFinal("2026-12-19", "Girls", "Basketball", "Walt Whitman High School"),
];

// Keep the stored school ID stable while using the current brand in public URLs.
export function publicContentId(id: string) {
  return id.replace(/^sch-west-davidson-/, "sch-partriots-");
}

const demoEvents: SportEvent[] = schools.flatMap((s, i) => [
  {
    id: `${s.id}-evt1`,
    schoolId: s.id,
    sport: demoSports[i % demoSports.length],
    team: "Varsity",
    opponent: demoOpponents[i % demoOpponents.length],
    date: "2027-01-09",
    time: "7:00 PM",
    venue: i % 2 ? "Athletics Center" : "Main Gym",
    home: true,
    status: "upcoming",
  },
  {
    id: `${s.id}-evt2`,
    schoolId: s.id,
    sport: demoSports[(i + 1) % demoSports.length],
    team: "Varsity",
    opponent: "Conference Showcase",
    date: "2027-01-12",
    time: "5:30 PM",
    venue: "Athletics Center",
    home: false,
    status: "upcoming",
  },
  {
    id: `${s.id}-evt3`,
    schoolId: s.id,
    sport: demoSports[(i + 2) % demoSports.length],
    team: "Varsity",
    opponent: "Rival High",
    date: "2026-11-14",
    time: "7:30 PM",
    venue: "Stadium",
    home: true,
    status: "final",
    homeScore: 28,
    awayScore: 14,
  },
  {
    id: `${s.id}-evt4`,
    schoolId: s.id,
    sport: demoSports[(i + 3) % demoSports.length],
    team: "Junior Varsity",
    opponent: "District Rival",
    date: "2027-01-16",
    time: "4:30 PM",
    venue: "Home field",
    home: true,
    status: "upcoming",
  },
]);
export const events = [...featuredEvents, ...demoEvents];
export const articles: NewsArticle[] = schools.flatMap((s) => [
  {
    id: `${s.id}-news1`,
    schoolId: s.id,
    category: "Athletics",
    title:
      s.id === "sch-west-davidson"
        ? `${s.shortName} Update: Winter Season in Full Swing`
        : `${s.shortName} ${s.gradeBand === "middle" ? "winter teams build momentum" : "winter teams open conference play"}`,
    summary:
      s.id === "sch-west-davidson"
        ? `Varsity basketball, wrestling, and indoor track programs lead ${s.shortName} into a high-stakes conference stretch with strong home support.`
        : "A new season brings a full slate of home matchups and student-athlete milestones.",
    date: "December 18, 2026",
    image: "",
  },
  {
    id: `${s.id}-news2`,
    schoolId: s.id,
    category: "Community",
    title: `${s.shortName} announces spring athletics registration`,
    summary:
      "Families can review important dates, required forms and program information.",
    date: "December 12, 2026",
    image: "",
  },
  {
    id: `${s.id}-news3`,
    schoolId: s.id,
    category: "Community",
    title: `${s.mascot === "Mascot not supplied" ? s.shortName : s.mascot} spotlight: teamwork in action`,
    summary: `Meet the student-athletes, coaches and families who make ${s.shortName} athletics special.`,
    date: "December 8, 2026",
    image: "",
  },
]);
export const coaches: Coach[] = schools.flatMap((s) => [
  {
    id: `${s.id}-coach1`,
    schoolId: s.id,
    name: "Jordan Williams",
    sport: "Basketball",
    team: "Varsity",
    role: "Head Coach",
    email: "athletics@example.edu",
  },
  {
    id: `${s.id}-coach2`,
    schoolId: s.id,
    name: "Taylor Morgan",
    sport: "Soccer",
    team: "Varsity",
    role: "Head Coach",
    email: "athletics@example.edu",
  },
]);
export async function getSchools() {
  return schools;
}
export async function getSchoolBySlug(slug: string) {
  return schools.find((s) => s.slug === slug) ?? null;
}
export async function getSchoolsByDistrict(districtId: string) {
  return schools.filter((s) => s.districtId === districtId);
}
export async function getEventsBySchool(schoolId: string) {
  return events.filter((e) => e.schoolId === schoolId);
}
export async function getEventById(schoolId: string, eventId: string) {
  return (
    events.find((e) => e.schoolId === schoolId && e.id === eventId) ?? null
  );
}
export function districtHref(d: District) {
  return `/districts/${d.slug}/${d.state.toLowerCase() === "north carolina" ? "nc" : d.state.toLowerCase() === "maryland" ? "md" : "us"}`;
}
