import { articles, districts, events, schools, type SchoolConfig } from "@/lib/data";

export const ADMIN_STORAGE_KEY = "nas-admin-demo-v2";

export const SPORTS_MEDIA_OPTIONS = [
  { label: "Basketball Action", value: "/images/sports/basketball.jpg" },
  { label: "Football Stadium Night", value: "/images/sports/football.jpg" },
  { label: "Varsity Soccer Pitch", value: "/images/sports/soccer.jpg" },
  { label: "Varsity Wrestling Mat", value: "/images/sports/wrestling.jpg" },
  { label: "Track & Field Sprint", value: "/images/sports/track.jpg" },
  { label: "Student Section & Spirit", value: "/images/sports/spirit.jpg" },
] as const;

export interface SchoolMediaOverrides {
  heroBackdrop: string;
  storyImages: [string, string, string];
  galleryImages: [string, string, string];
}

export type PublishState = "Draft" | "Published" | "Scheduled" | "Archived";
export type ContentKind = "News" | "Event" | "Announcement" | "Sponsor" | "Advertisement";
export type AdminView =
  | "Dashboard"
  | "Schools"
  | "Districts"
  | "Content"
  | "Media library"
  | "Homepage builder"
  | "Pages & SEO"
  | "Navigation"
  | "Themes"
  | "Settings";

export interface LayoutBlock {
  id: string;
  label: string;
  heading: string;
  enabled: boolean;
}

export interface ManagedPage {
  id: string;
  schoolId: string;
  name: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  indexable: boolean;
  status: PublishState;
}

export interface ManagedNavigationItem {
  id: string;
  schoolId: string;
  label: string;
  href: string;
  enabled: boolean;
  order: number;
}

export interface ManagedContent {
  id: string;
  schoolId: string;
  kind: ContentKind;
  title: string;
  slug: string;
  summary: string;
  body: string;
  status: PublishState;
  updatedAt: string;
}

export interface AdminDemoStore {
  schools: SchoolConfig[];
  schoolStatus: Record<string, PublishState>;
  layouts: Record<string, LayoutBlock[]>;
  pages: ManagedPage[];
  navigation: ManagedNavigationItem[];
  content: ManagedContent[];
  mediaOverrides?: Record<string, SchoolMediaOverrides>;
}

// Upgrade older local workspaces without resetting school IDs, layouts or media.
export function restoreAdminStore(raw: string): AdminDemoStore {
  const store = JSON.parse(raw) as AdminDemoStore;
  const current = schools.find((item) => item.slug === "partriots");
  const saved = store.schools?.find((item) => item.id === current?.id);
  if (!current || !saved || saved.slug !== "west-davidson") return store;

  const rename = (text: string) => text
    .replace(/\b(?:West Davidson(?: High School)?|Dragons)\b/gi, current.shortName)
    .replaceAll("/schools/west-davidson", "/schools/partriots");
  Object.assign(saved, {
    slug: current.slug, domain: current.domain, name: current.name,
    shortName: current.shortName, mascot: current.mascot, logo: current.logo,
    logoSrc: current.logoSrc, brandName: current.brandName,
  });
  for (const entry of store.content ?? []) {
    if (entry.schoolId !== current.id) continue;
    entry.title = rename(entry.title);
    entry.summary = rename(entry.summary);
    entry.body = rename(entry.body);
  }
  for (const page of store.pages ?? []) {
    if (page.schoolId !== current.id) continue;
    page.seoTitle = rename(page.seoTitle);
    page.seoDescription = rename(page.seoDescription);
  }
  for (const block of store.layouts?.[current.id] ?? []) {
    block.heading = rename(block.heading);
    block.label = rename(block.label);
  }
  return store;
}

const corePages = [
  ["Home", "", "Home", "School athletics, schedules and team news."],
  ["Sports", "sports", "Sports", "Explore teams and sports at this school."],
  ["Schedule", "schedule", "Schedule", "Upcoming games and event information."],
  ["News", "news", "News", "Stories and updates from school athletics."],
  ["Coaches", "coaches", "Coaches", "Meet the school athletics coaching staff."],
  ["Resources", "resources", "Resources", "Athletics resources for families and fans."],
] as const;

export function createInitialAdminStore(): AdminDemoStore {
  const layouts = Object.fromEntries(
    schools.map((school) => [
      school.id,
      school.homepageSections.map((section) => ({
        id: section.id,
        label: section.title,
        heading: section.title,
        enabled: section.enabled,
      })),
    ]),
  );
  const pages = schools.flatMap((school) =>
    corePages.map(([name, slug, seoTitle, seoDescription]) => ({
      id: `${school.id}-page-${slug || "home"}`,
      schoolId: school.id,
      name,
      slug,
      seoTitle: `${school.shortName} ${seoTitle} | NAS Athletics`,
      seoDescription,
      indexable: true,
      status: "Published" as PublishState,
    })),
  );
  const navigation = schools.flatMap((school) =>
    school.navigation.map((item, index) => ({
      id: `${school.id}-nav-${index}`,
      schoolId: school.id,
      label: item.label,
      href: item.href,
      enabled: !item.feature || school.features[item.feature],
      order: index + 1,
    })),
  );
  const content: ManagedContent[] = [
    ...articles.map((article) => ({
      id: article.id,
      schoolId: article.schoolId,
      kind: "News" as const,
      title: article.title,
      slug: article.id,
      summary: article.summary,
      body: `${article.summary}\n\nThis is sample athletics content for the NAS demo workspace.`,
      status: "Published" as const,
      updatedAt: article.date,
    })),
    ...events.map((event) => ({
      id: event.id,
      schoolId: event.schoolId,
      kind: "Event" as const,
      title: `${event.sport}: ${event.home === false ? "at" : "vs."} ${event.opponent}`,
      slug: event.id,
      summary: [event.date, event.time, event.venue].filter(Boolean).join(" · "),
      body: `Team: ${event.team}.${event.venue ? " Venue: " + event.venue + "." : ""}`,
      status: event.status === "final" ? ("Published" as const) : ("Scheduled" as const),
      updatedAt: event.date,
    })),
    {
      id: "west-policy",
      schoolId: "sch-west",
      kind: "Announcement",
      title: "Clear bag policy for home games",
      slug: "clear-bag-policy",
      summary: "A clear bag policy is in effect at all home events.",
      body: "Please review venue entry information before game day.",
      status: "Published",
      updatedAt: "December 18, 2026",
    },
    {
      id: "sample-sponsor",
      schoolId: "sch-west",
      kind: "Sponsor",
      title: "Hometown Market",
      slug: "hometown-market",
      summary: "Community partner supporting student-athletes.",
      body: "Sample sponsor profile. Replace with approved sponsor copy and logo.",
      status: "Published",
      updatedAt: "December 12, 2026",
    },
    {
      id: "sample-advertisement",
      schoolId: "sch-west",
      kind: "Advertisement",
      title: "Back the home team",
      slug: "back-the-home-team",
      summary: "Sample leaderboard creative for a local partner.",
      body: "728 x 90 leaderboard · Sample campaign · No tracking enabled.",
      status: "Scheduled",
      updatedAt: "December 10, 2026",
    },
  ];
  return {
    schools: [...schools],
    schoolStatus: {},
    layouts,
    pages,
    navigation,
    content,
    mediaOverrides: {},
  };
}

export function newManagedSchool(
  template: SchoolConfig,
  input: { name: string; mascot: string; city: string; districtId: string; state: string; primaryColor: string; secondaryColor: string; accentColor: string },
): SchoolConfig {
  const slug = input.name
    .toLowerCase()
    .replace(/ high school/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return {
    ...template,
    id: `demo-${slug}`,
    slug,
    name: input.name.endsWith("High School") ? input.name : `${input.name} High School`,
    shortName: input.name.replace(/ High School$/, ""),
    mascot: input.mascot,
    districtId: input.districtId,
    state: input.state,
    city: input.city,
    domain: `${slug}.demo.local`,
    logo: `${input.name} ${input.mascot}`,
    demo: true,
    theme: {
      ...template.theme,
      primaryColor: input.primaryColor,
      secondaryColor: input.secondaryColor,
      accentColor: input.accentColor,
    },
  };
}

export function createPagesForSchool(school: SchoolConfig): ManagedPage[] {
  return corePages.map(([name, slug, seoTitle, seoDescription]) => ({
    id: `${school.id}-page-${slug || "home"}`,
    schoolId: school.id,
    name,
    slug,
    seoTitle: `${school.shortName} ${seoTitle} | NAS Athletics`,
    seoDescription,
    indexable: true,
    status: "Draft",
  }));
}

export function getSchoolDistrictName(school: SchoolConfig) {
  return districts.find((district) => district.id === school.districtId)?.name ?? "Demo district";
}
