import Image from "next/image";
import { schools, type SchoolConfig } from "@/lib/data";
import { zoneLogos } from "@/lib/athletic-zone";

function initials(value: string) {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function getSportMedia(sport: string): { image: string; video: string } {
  const key = sport.toLowerCase();
  if (key.includes("basket")) {
    return {
      image: "/images/sports/basketball.jpg",
      video: "/videos/basketball.mp4",
    };
  }
  if (key.includes("soccer")) {
    return { image: "/images/sports/soccer.jpg", video: "/videos/soccer.mp4" };
  }
  if (key.includes("foot")) {
    return {
      image: "/images/sports/football.jpg",
      video: "/videos/football.mp4",
    };
  }
  if (key.includes("track") || key.includes("cross")) {
    return { image: "/images/sports/track.jpg", video: "/videos/track.mp4" };
  }
  // CC0, Snyder261: https://commons.wikimedia.org/wiki/File:Two_young_men_wrestle.jpg
  if (key.includes("wrest")) {
    return {
      image: "/images/sports/mat-wrestling.jpg",
      video: "/videos/wrestling.mp4",
    };
  }
  return {
    image: "/images/sports/football.jpg",
    video: "/videos/football.mp4",
  };
}

function MascotGlyph({ mascot }: { mascot: string }) {
  const m = mascot.toLowerCase();
  if (
    m.includes("cougar") ||
    m.includes("tiger") ||
    m.includes("wildcat") ||
    m.includes("panther") ||
    m.includes("lion")
  ) {
    // Sleek feline / cougar silhouette emblem
    return (
      <g className="crest-mascot-glyph">
        <path d="M34 29c2-5 6-8 8-8 1 3 3 5 8 5s7-2 8-5c2 0 6 3 8 8 1 4 0 9-3 12l-5 4c-2 2-5 3-8 3s-6-1-8-3l-5-4c-3-3-4-8-3-12Z" />
        <path
          className="crest-mascot-cut"
          d="M40 33l5 2-3 3zm20 0-5 2 3 3zm-13 7h6l-3 4z"
        />
      </g>
    );
  }
  if (
    m.includes("wolver") ||
    m.includes("husk") ||
    m.includes("wolf") ||
    m.includes("bulldog") ||
    m.includes("dog")
  ) {
    return (
      <g className="crest-mascot-glyph">
        <path d="M35 28l6-7 5 5h8l5-5 6 7-2 11-8 7-5 2-5-2-8-7Z" />
        <path className="crest-mascot-cut" d="M41 34l5 2-3 2zm18 0-5 2 3 2z" />
      </g>
    );
  }
  if (
    m.includes("trojan") ||
    m.includes("knight") ||
    m.includes("spartan") ||
    m.includes("warrior")
  ) {
    return (
      <g className="crest-mascot-glyph">
        <path d="M38 22c6-4 18-4 24 0l2 9c0 8-5 14-14 17-9-3-14-9-14-17l2-9Z" />
        <path className="crest-mascot-cut" d="M42 32h16v3l-6 2v9h-4v-9l-6-2z" />
      </g>
    );
  }
  if (
    m.includes("patriot") ||
    m.includes("eagle") ||
    m.includes("hawk") ||
    m.includes("falcon")
  ) {
    return (
      <g className="crest-mascot-glyph">
        <path d="M50 20l4 8 9 1-6 6 2 9-9-4-9 4 2-9-6-6 9-1z" />
      </g>
    );
  }
  if (m.includes("bull") || m.includes("charger") || m.includes("ram")) {
    return (
      <g className="crest-mascot-glyph">
        <path d="M31 24c3 5 7 7 11 7h16c4 0 8-2 11-7-1 8-5 12-10 14l-3 9H44l-3-9c-5-2-9-6-10-14Z" />
      </g>
    );
  }
  // Classic varsity athletic star/torch
  return (
    <g className="crest-mascot-glyph">
      <path d="M50 20l3.5 7.5 8 1-5.8 5.6 1.4 8-7.1-3.8-7.1 3.8 1.4-8L38.5 28.5l8-1z" />
    </g>
  );
}

export function getSchoolLogoSrc(school: SchoolConfig): string | null {
  if (school.logoSrc) return school.logoSrc;
  if (school.slug === "west-cabarrus" || school.id === "sch-west") {
    return "/images/wolverines-logo.png";
  }
  return null;
}

export function TeamCrest({
  school,
  compact = false,
}: {
  school: SchoolConfig;
  compact?: boolean;
}) {
  const logoSrc = getSchoolLogoSrc(school);
  if (logoSrc) {
    return (
      <span
        className={`team-crest${compact ? " team-crest-compact" : ""}`}
        aria-label={`${school.shortName} athletics logo`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="team-crest-img"
          src={logoSrc}
          alt={`${school.shortName} logo`}
        />
      </span>
    );
  }
  const uid = school.slug.replace(/[^a-z0-9]/gi, "");
  return (
    <span
      className={`team-crest${compact ? " team-crest-compact" : ""}`}
      aria-label={`${school.shortName} athletics crest`}
    >
      <svg viewBox="0 0 100 116" aria-hidden="true">
        <defs>
          <linearGradient id={`crest-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--school-primary)" />
            <stop
              offset="100%"
              stopColor="var(--school-dark, var(--school-secondary))"
            />
          </linearGradient>
        </defs>
        <path
          className="crest-outline"
          d="M50 3 93 17v38c0 27-18 46-43 58C25 101 7 82 7 55V17L50 3Z"
        />
        <path
          className="crest-face"
          fill={`url(#crest-grad-${uid})`}
          d="M50 11 85 23v31c0 22-14 37-35 47C29 91 15 76 15 54V23l35-12Z"
        />
        <path
          className="crest-inner-ring"
          d="M50 16 80 26v27c0 19-12 32-30 41-18-9-30-22-30-41V26l30-10Z"
        />
        <MascotGlyph mascot={school.mascot} />
        <path className="crest-ribbon" d="M13 59h74v18H13z" />
        <path className="crest-ribbon-fold" d="M13 77l6 4v-4zm74 0l-6 4v-4z" />
        <text className="crest-initials" x="50" y="72" textAnchor="middle">
          {initials(school.shortName)}
        </text>
        <text className="crest-small" x="50" y="92" textAnchor="middle">
          ATHLETICS
        </text>
      </svg>
    </span>
  );
}

export function SportIcon({ sport }: { sport: string }) {
  const s = sport.toLowerCase();
  if (s.includes("swim")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="18" cy="9" r="2.3" />
        <path d="m4 13 7-5-4-3 4-3m0 6 5 5M2 15q2 2 5 0t5 0 5 0 5 0M2 20q2 2 5 0t5 0 5 0 5 0" />
      </svg>
    );
  }
  if (s.includes("basket")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 12h17M12 3v18M5.8 5.8c3.4 3.4 3.4 9 0 12.4M18.2 5.8c-3.4 3.4-3.4 9 0 12.4" />
      </svg>
    );
  }
  if (s.includes("soccer")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m12 7 4 3-1.5 4.5h-5L8 10l4-3Z" />
        <path d="M12 3v4M20.5 9.5l-4.5.5M17.5 19l-3-4.5M6.5 19l3-4.5M3.5 9.5l4.5.5" />
      </svg>
    );
  }
  if (s.includes("wrest")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="5" r="1.7" />
        <circle cx="15" cy="5" r="1.7" />
        <path d="M2 20l4-6 4 2-2 5M6 14 4 10l3-2 5 3 4-3m6 12-4-6-4 2 2 5m2-7 2-4-3-2-5 3-4-3M2 21h20" />
      </svg>
    );
  }
  if (s.includes("track")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="16" cy="4" r="2" />
        <path d="m5 10 3-3 5 1 3 4h5m-8-4-4 6 6 2 2 6M3 19l4-1 2-4M2 5h4M1 13h4" />
      </svg>
    );
  }
  if (/baseball|softball/.test(s))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M5 5q8 7 0 14M19 5q-8 7 0 14" />
      </svg>
    );
  if (s.includes("volley"))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 12Q7 6 12 2M12 12Q20 12 21 7M12 12Q10 19 5 19M6 4q-2 6 3 11M19 19q-5 0-7-3M16 3q2 3 0 8" />
      </svg>
    );
  if (!s.includes("foot"))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 3v7m-5 0h10" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19c1.5-8 7-13.5 15-15-1.5 8-7 13.5-15 15Z" />
      <path d="m9 15 6-6M10.5 11.5l2 2M12.5 9.5l2 2" />
    </svg>
  );
}

export function SponsorLogo({
  kind,
}: {
  kind: "bank" | "medical" | "apparel" | "fitness" | "dining" | "tech";
}) {
  if (kind === "bank") {
    return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M18 4 4 11v3h28v-3L18 4Z" fill="currentColor" />
        <path
          d="M7 17v10M14 17v10M22 17v10M29 17v10M4 30h28"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "medical") {
    return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path
          d="M18 4 6 9v9c0 7.5 5 12.5 12 15 7-2.5 12-7.5 12-15V9L18 4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M18 11v12M12 17h12"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "fitness") {
    return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path
          d="M8 14v8M12 11v14M24 11v14M28 14v8M12 18h12"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "dining") {
    return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path
          d="M11 6v10a4 4 0 0 0 8 0V6M15 6v24M25 6v24M25 18h4V6"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }
  if (kind === "tech") {
    return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path
          d="M8 25a10 10 0 0 1 20 0M13 25a5 5 0 0 1 10 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="26" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <path
        d="M11 6h14l6 6-4 4-3-2v16H12V14l-3 2-4-4 6-6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="m18 13 1.4 2.8 3.1.4-2.2 2.2.5 3.1-2.8-1.5-2.8 1.5.5-3.1-2.2-2.2 3.1-.4z"
        fill="currentColor"
      />
    </svg>
  );
}

const opponentLogos = new Map([
  ["Bethesda-Chevy Chase High School", { src: "/images/bethesda-chevy-chase.webp", background: "#002954" }],
  ["Northwest High School", { src: "/images/northwest-high.webp", background: "#111827" }],
]);

const ZONE_LOGO_COLORS: Record<string, string> = {
  "Albert Einstein High School": "#0f766e",
  "Bethesda-Chevy Chase High School": "#002954",
  "Clarksburg High School": "#1e3a8a",
  "Colonel Zadok Magruder High School": "#1e40af",
  "Damascus High School": "#15803d",
  "Gaithersburg Sr High School": "#1e3a8a",
  "James Hubert Blake High School": "#1d4ed8",
  "John F Kennedy High School": "#1e3a8a",
  "Montgomery Blair High School": "#b91c1c",
  "Northwest High School": "#111827",
  "Northwood High School": "#0f766e",
  "Poolesville High School": "#1f2419",
  "Quince Orchard High School": "#b51f35",
  "Richard Montgomery High School": "#b45309",
  "Seneca Valley High School": "#15803d",
  "Sherwood High School": "#1e3a8a",
  "Springbrook High School": "#1d4ed8",
  "Walt Whitman High School": "#003366",
  "Walter Johnson High School": "#166534",
  "Winston Churchill High School": "#15803d",
};

function hashIndex(name: string, length: number): number {
  let hash = 2166136261;
  for (let i = 0; i < name.length; i += 1) {
    hash ^= name.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash % length;
}

function findZoneLogo(name: string) {
  const clean = name.trim().toLowerCase();
  if (!clean || clean === "opponent unconfirmed") return null;
  const exact = zoneLogos.find((item) => item.name.toLowerCase() === clean);
  if (exact) return exact;
  const stripped = clean.replace(/\s+(high school|sr high school|high)$/i, "");
  const partial = zoneLogos.find((item) => {
    const zLower = item.name.toLowerCase();
    const zStripped = zLower.replace(/\s+(high school|sr high school|high)$/i, "");
    return (
      zStripped === stripped ||
      zLower.includes(stripped) ||
      stripped.includes(zStripped) ||
      (stripped.split(/\s+/)[0].length > 3 && zStripped.startsWith(stripped.split(/\s+/)[0]))
    );
  });
  return partial ?? null;
}

function resolveOpponentDisplay(name: string) {
  const clean = name.trim();
  const logo = opponentLogos.get(clean);
  if (logo) {
    return { kind: "image" as const, src: logo.src, color: logo.background };
  }
  const opponent = schools.find(
    (s) =>
      s.shortName.toLowerCase() === clean.toLowerCase() ||
      s.name.toLowerCase() === clean.toLowerCase() ||
      s.mascot.toLowerCase() === clean.toLowerCase(),
  );
  if (opponent && getSchoolLogoSrc(opponent)) {
    return { kind: "school" as const, school: opponent, color: opponent.theme.primaryColor };
  }
  const zone =
    findZoneLogo(clean) ??
    (clean && clean !== "Opponent unconfirmed"
      ? zoneLogos[hashIndex(clean, zoneLogos.length)]
      : null);
  if (zone) {
    return {
      kind: "zone" as const,
      src: zone.src,
      color: ZONE_LOGO_COLORS[zone.name] ?? "#1f2c3f",
    };
  }
  return { kind: "fallback" as const, color: opponent?.theme.primaryColor ?? "#1f2c3f" };
}

export function getOpponentColor(name: string): string {
  return resolveOpponentDisplay(name).color;
}

export function getOpponentLogoSrc(name: string): string | null {
  const resolved = resolveOpponentDisplay(name);
  if (resolved.kind === "image" || resolved.kind === "zone") return resolved.src;
  if (resolved.kind === "school") return getSchoolLogoSrc(resolved.school);
  return null;
}

export function OpponentCrest({ name }: { name: string }) {
  const resolved = resolveOpponentDisplay(name);
  if (resolved.kind === "image") {
    return (
      <span className="opponent-crest opponent-logo" style={{ backgroundColor: resolved.color }}>
        <Image src={resolved.src} alt={`${name} logo`} width={64} height={64} unoptimized />
      </span>
    );
  }
  if (resolved.kind === "school") {
    return <TeamCrest school={resolved.school} compact />;
  }
  if (resolved.kind === "zone") {
    return (
      <span className="opponent-crest opponent-logo" style={{ backgroundColor: "#ffffff" }}>
        <Image src={resolved.src} alt={`${name} logo`} width={64} height={64} unoptimized />
      </span>
    );
  }
  const words = name.split(/\s+/).filter(Boolean);
  const abbr =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();
  const crestColor = getOpponentColor(name);
  return (
    <span className="opponent-crest" aria-hidden="true">
      <svg viewBox="0 0 64 72">
        <path
          className="opp-crest-outer"
          style={{ fill: crestColor }}
          d="M32 3 59 12v24c0 17-11 29-27 34C16 65 5 53 5 36V12L32 3Z"
        />
        <path
          className="opp-crest-inner"
          style={{ fill: crestColor }}
          d="M32 8 54 15v21c0 14-9 24-22 29-13-5-22-15-22-29V15L32 8Z"
        />
        <text x="32" y="42" textAnchor="middle">
          {name === "Opponent unconfirmed" ? "?" : abbr}
        </text>
      </svg>
    </span>
  );
}

export function VenuePinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="10" r="2.3" fill="currentColor" />
    </svg>
  );
}

export function ShopGearGraphic({
  kind,
  school,
}: {
  kind: "jersey" | "hoodie" | "cap";
  school: SchoolConfig;
}) {
  const abbr = school.shortName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  if (kind === "jersey") {
    return (
      <svg className="shop-gear-svg" viewBox="0 0 240 200" aria-hidden="true">
        <path
          className="gear-shadow"
          d="M68 42 42 64l18 24 14-10v90h92V78l14 10 18-24-26-22-24-8c-6 10-14 15-28 15s-22-5-28-15l-24 8Z"
        />
        <path
          className="gear-primary"
          d="M64 38 38 60l18 24 14-10v90h92V74l14 10 18-24-26-22-24-8c-6 10-14 15-28 15s-22-5-28-15l-24 8Z"
        />
        <path
          className="gear-trim"
          d="M92 30c6 10 14 15 28 15s22-5 28-15"
          fill="none"
          strokeWidth="4"
        />
        <text className="gear-wordmark" x="116" y="102" textAnchor="middle">
          {abbr}
        </text>
        <text className="gear-submark" x="116" y="122" textAnchor="middle">
          ATHLETICS
        </text>
      </svg>
    );
  }
  if (kind === "hoodie") {
    return (
      <svg className="shop-gear-svg" viewBox="0 0 240 200" aria-hidden="true">
        <path
          className="gear-shadow"
          d="M72 42 42 68l16 32 16-10v82h92V90l16 10 16-32-30-26-20-12c-8-6-16-8-28-8s-20 2-28 8L72 42Z"
        />
        <path
          className="gear-dark"
          d="M68 38 38 64l16 32 16-10v82h92V86l16 10 16-32-30-26-20-12c-8-6-16-8-28-8s-20 2-28 8L68 38Z"
        />
        <path className="gear-pocket" d="M88 124h56l8 26H80l8-26Z" />
        <rect
          className="gear-patch"
          x="98"
          y="80"
          width="36"
          height="22"
          rx="4"
        />
        <text className="gear-patch-text" x="116" y="95" textAnchor="middle">
          {abbr}
        </text>
      </svg>
    );
  }
  return (
    <svg className="shop-gear-svg" viewBox="0 0 240 200" aria-hidden="true">
      <ellipse className="gear-shadow" cx="122" cy="148" rx="68" ry="14" />
      <path
        className="gear-primary"
        d="M58 120c0-38 26-66 62-66s62 28 62 66v14H58v-14Z"
      />
      <path
        className="gear-dark"
        d="M58 130c28-10 96-10 124 0l22 14c-34 10-128 10-164 0l18-14Z"
      />
      <circle className="gear-trim-fill" cx="120" cy="52" r="5" />
      <text className="gear-wordmark" x="120" y="106" textAnchor="middle">
        {abbr}
      </text>
    </svg>
  );
}

const ALL_GALLERY_POOL = [
  {
    image: "/images/gallery/nano-football.jpg",
    title: "Varsity Gridiron Breakaway",
    category: "Football",
    season: "Fall",
    subtitle: "Running back stiff-arming past the defense on home turf.",
  },
  {
    image: "/images/gallery/nano-baseball.jpg",
    title: "Second Base Dirt Slide",
    category: "Baseball",
    season: "Spring",
    subtitle: "Close play at second as the infielder stretches for the tag.",
  },
  {
    image: "/images/gallery/nano-volleyball.jpg",
    title: "Net Spike Showdown",
    category: "Volleyball",
    season: "Fall",
    subtitle: "Varsity hitter rising above the block in front of a packed gym.",
  },
  {
    image: "/images/gallery/nano-tennis.jpg",
    title: "Hardcourt Forehand Drive",
    category: "Tennis",
    season: "Spring",
    subtitle: "Conference singles action on the blue varsity hardcourts.",
  },
  {
    image: "/images/gallery/gallery-01.jpg",
    title: "Championship Court Rally",
    category: "Tennis",
    season: "Spring",
    subtitle: "Packed arena stands for conference singles and doubles action.",
  },
  {
    image: "/images/gallery/gallery-02.jpg",
    title: "Gridiron Yardage Drive",
    category: "Football",
    season: "Fall",
    subtitle: "Varsity offense fighting for extra yards under afternoon sun.",
  },
  {
    image: "/images/gallery/gallery-03.jpg",
    title: "Indoor Shuttle Smash",
    category: "Badminton",
    season: "Spring",
    subtitle: "Fast-paced court reflexes in regional intramural play.",
  },
  {
    image: "/images/gallery/gallery-04.jpg",
    title: "Pre-Game Locker Huddle",
    category: "Basketball",
    season: "Winter",
    subtitle: "Captains and coaching staff locking in before tip-off.",
  },
  {
    image: "/images/gallery/gallery-05.jpg",
    title: "Close Play at the Bag",
    category: "Baseball",
    season: "Spring",
    subtitle: "Headfirst slide and infield stretch on the varsity diamond.",
  },
  {
    image: "/images/gallery/gallery-06.jpg",
    title: "Cross Country Stride",
    category: "Cross Country",
    season: "Fall",
    subtitle: "Distance runners pushing the pace through the final mile.",
  },
  {
    image: "/images/gallery/gallery-07.jpg",
    title: "Outfield Stadium Night",
    category: "Baseball",
    season: "Spring",
    subtitle: "Full bleachers and crisp defensive positioning in the outfield.",
  },
  {
    image: "/images/gallery/gallery-08.jpg",
    title: "Home Gym & Cheer Squad",
    category: "Spirit",
    season: "Winter",
    subtitle: "Sideline cheerleaders energizing a packed varsity gymnasium.",
  },
  {
    image: "/images/gallery/gallery-09.jpg",
    title: "Sideline Boosters & Fans",
    category: "Campus Spirit",
    season: "Winter",
    subtitle: "Parents, alumni, and supporters backing the home squad.",
  },
  {
    image: "/images/gallery/gallery-10.jpg",
    title: "Invitational Arena Meet",
    category: "Gymnastics",
    season: "Winter",
    subtitle: "Championship floor routines and team celebration moments.",
  },
  {
    image: "/images/gallery/gallery-11.jpg",
    title: "Campus Multi-Sport Courts",
    category: "Athletics",
    season: "Fall",
    subtitle: "Outdoor practice courts and student-athlete training grounds.",
  },
  {
    image: "/images/sports/basketball.jpg",
    title: "Hardwood Action",
    category: "Court",
    season: "Winter",
    subtitle: "Varsity & JV action captured courtside during conference play.",
  },
  {
    image: "/images/sports/football.jpg",
    title: "Friday Night Lights",
    category: "Stadium",
    season: "Fall",
    subtitle: "Rivalry matchups and big defensive stops under the lights.",
  },
  {
    image: "/images/sports/soccer.jpg",
    title: "Evening Pitch Classics",
    category: "Varsity",
    season: "Fall",
    subtitle: "Conference soccer rivalries under the evening stadium lights.",
  },
  {
    image: "/images/sports/mat-wrestling.jpg",
    title: "Mat & Gym Showcase",
    category: "Invitational",
    season: "Winter",
    subtitle: "Intense indoor matchups and tournament highlights.",
  },
  {
    image: "/images/sports/track.jpg",
    title: "Track & Field Finals",
    category: "Athletics",
    season: "Spring",
    subtitle: "Sprint relays, hurdles, and field event personal bests.",
  },
  {
    image: "/images/sports/spirit.jpg",
    title: "Student Section & Spirit",
    category: "Campus Spirit",
    season: "Winter",
    subtitle: "Student section energy, captains, and home crowd pride.",
  },
];

function schoolSeed(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let state = seed || 1;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getSchoolMediaSet(school: SchoolConfig) {
  const seed = schoolSeed(school.slug);
  const shuffled = seededShuffle(ALL_GALLERY_POOL, seed);
  const toGalleryItem = (
    item: (typeof ALL_GALLERY_POOL)[number],
    idx: number,
  ) => ({
    image: item.image,
    title: item.title,
    count: `${18 + ((seed + idx * 7) % 24)} Photos`,
    fallbackCategory: item.category,
    season: item.season,
    subtitle: item.subtitle,
  });
  return {
    heroBackdrop: shuffled[16].image,
    storyImages: shuffled.slice(0, 5).map((item) => item.image),
    galleryItems: shuffled.slice(5, 11).map(toGalleryItem),
    allGalleryItems: shuffled.map(toGalleryItem),
    socialMoments: [
      { label: "Game day", image: shuffled[11].image },
      { label: "Team spirit", image: shuffled[12].image },
      { label: "In action", image: shuffled[13].image },
      { label: "Matchup", image: shuffled[14].image },
      { label: "Highlights", image: shuffled[15].image },
    ],
  };
}
