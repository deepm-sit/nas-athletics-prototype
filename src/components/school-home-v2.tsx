"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  districts,
  athleticsBrandName,
  publicContentId,
  schools as allSchools,
  schoolSports,
  type NewsArticle,
  type SchoolConfig,
  type SportEvent,
} from "@/lib/data";
import type { SchoolMediaOverrides } from "@/lib/admin-demo";
import {
  getOpponentColor,
  getOpponentLogoSrc,
  getSchoolMediaSet,
  getSportMedia,
  OpponentCrest,
  SportIcon,
  TeamCrest,
  VenuePinIcon,
} from "@/components/athletics-brand";
import { InstagramFollowersSection } from "@/components/instagram-followers";
import { FeaturedGames } from "@/components/featured-games";
import { AthleticZoneLogos } from "@/components/athletic-zone-logos";

const logoColorCache = new Map<string, string>();

function sampleLogoDominantColor(src: string): Promise<string | null> {
  const cached = logoColorCache.get(src);
  if (cached) return Promise.resolve(cached);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 32;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);
        const buckets = new Map<string, { r: number; g: number; b: number; score: number }>();
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 128) continue;
          if (r > 232 && g > 232 && b > 232) continue;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max === 0 ? 0 : (max - min) / max;
          const weight = 1 + sat * 3;
          const key = `${r >> 5}-${g >> 5}-${b >> 5}`;
          const prev = buckets.get(key);
          if (prev) {
            prev.r += r * weight;
            prev.g += g * weight;
            prev.b += b * weight;
            prev.score += weight;
          } else {
            buckets.set(key, { r: r * weight, g: g * weight, b: b * weight, score: weight });
          }
        }
        let best: { r: number; g: number; b: number; score: number } | null = null;
        for (const entry of buckets.values()) {
          if (!best || entry.score > best.score) best = entry;
        }
        if (!best || best.score === 0) return resolve(null);
        const ar = Math.min(185, Math.round(best.r / best.score));
        const ag = Math.min(185, Math.round(best.g / best.score));
        const ab = Math.min(185, Math.round(best.b / best.score));
        const hex = `#${[ar, ag, ab].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
        logoColorCache.set(src, hex);
        resolve(hex);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function Calendar() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  );
}

function SectionTitle({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <h2 className="athletics-section-title" id={id}>
      {children}
    </h2>
  );
}

function schoolHref(school: SchoolConfig, path: string) {
  return `/schools/${school.slug}/${path}`;
}

function programPath(schoolId: string, name: string) {
  const matches = schoolSports(schoolId).filter((sport) => sport.name === name);
  return matches.length === 1 ? `sports/${matches[0].id}` : "sports";
}

export function SchoolHomeShowcase({
  school,
  events,
  news,
  mediaOverrides,
  announcementOverride,
}: {
  school: SchoolConfig;
  events: SportEvent[];
  news: NewsArticle[];
  mediaOverrides?: SchoolMediaOverrides;
  announcementOverride?: { id: string; title: string; summary: string };
}) {
  const [scheduleSportFilter, setScheduleSportFilter] = useState("All sports");
  const scheduleTrackRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [adUnavailable, setAdUnavailable] = useState(false);
  const [activeNewsIdx, setActiveNewsIdx] = useState(0);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number | null>(null);
  const [oppColors, setOppColors] = useState<Record<string, string>>({});
  useEffect(() => {
    const track = scheduleTrackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() =>
      setCanScroll(track.scrollWidth > track.clientWidth),
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, [events]);

  const districtName =
    districts.find((d) => d.id === school.districtId)?.name ?? "District";
  const districtShort = districtName
    .replace(" County Schools", "")
    .replace(" Public Schools", "");
  const mascotLabel = athleticsBrandName(school);

  const profileSchool = school.featuredInstagramSchoolId
    ? allSchools.find((item) => item.id === school.featuredInstagramSchoolId)
    : school;
  const instagramUrl = profileSchool?.socialLinks.find((link) =>
    /^https:\/\/(?:www\.)?instagram\.com\/[a-z0-9_.]+\/?(?:\?.*)?$/i.test(
      link.href,
    ),
  )?.href;
  const gallery = getSchoolMediaSet(school)
    .allGalleryItems.map((item, index) =>
      mediaOverrides?.galleryImages?.[index]
        ? { image: mediaOverrides.galleryImages[index], title: "" }
        : item,
    )
    .filter(
      (item) =>
        !item.title || !/mat-wrestling|gallery-06|gallery-10/.test(item.image),
    )
    .slice(0, 6);
  const offeredSports = Array.from(
    new Set(
      events
        .filter((event) => event.schoolId === school.id)
        .map((event) => event.sport),
    ),
  ).sort();
  const stream = school.integrations.streaming;
  const hasStream = stream && /^https?:\/\//.test(stream);

  const stories = school.features.news
    ? news
      .filter((story) => story.schoolId === school.id)
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .slice(0, 4)
    : [];
  const leadStory = announcementOverride
    ? {
      ...(stories[0] ?? {
        id: announcementOverride.id,
        schoolId: school.id,
        category: "Announcement",
        summary: "",
        date: "",
        image: "",
      }),
      id: announcementOverride.id,
      title: announcementOverride.title,
      summary: announcementOverride.summary,
    }
    : stories[0];
  const secondaryStories = stories.slice(1, 4);
  const upcomingEvents = events
    .filter((event) => event.schoolId === school.id && event.status !== "final")
    .map((event) =>
      [school.name, school.shortName].includes(event.opponent.trim())
        ? { ...event, opponent: "Opponent unconfirmed" }
        : event,
    )
    .sort(
      (a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time),
    );
  const eventCards = upcomingEvents.slice(0, 6);
  useEffect(() => {
    let cancelled = false;
    const targets = upcomingEvents
      .slice(0, 6)
      .map((e) => ({ name: e.opponent, src: getOpponentLogoSrc(e.opponent) }))
      .filter((item): item is { name: string; src: string } => Boolean(item.src));
    Promise.all(
      targets.map(async ({ name, src }) => {
        const color = await sampleLogoDominantColor(src);
        return color ? ([name, color] as const) : null;
      }),
    ).then((results) => {
      if (cancelled) return;
      const next: Record<string, string> = {};
      for (const pair of results) {
        if (pair) next[pair[0]] = pair[1];
      }
      if (Object.keys(next).length > 0) {
        setOppColors((prev) => ({ ...prev, ...next }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [events, school.id]);
  const liveEvent =
    upcomingEvents.find((event) => event.status === "live") ??
    upcomingEvents.find((event) => event.startsAt) ??
    upcomingEvents.find((event) => event.home) ??
    upcomingEvents[0];
  const isActuallyLive = liveEvent?.status === "live";

  const districtPeers = allSchools
    .filter((s) => s.districtId === school.districtId)
    .slice(0, 7);

  const storeHref = school.features.onlineStore
    ? "resources"
    : school.features.registration
      ? "registration"
      : "resources";
  const directoryHref = school.features.coachDirectory
    ? "coaches"
    : "resources";

  const scrollTrack = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: -1 | 1,
  ) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.max(300, el.clientWidth * 0.72),
      behavior: "smooth",
    });
  };

  const scheduleSports = [
    "All sports",
    ...Array.from(new Set(upcomingEvents.map((event) => event.sport))).sort(),
  ];
  const filteredScheduleEvents = upcomingEvents
    .filter(
      (event) =>
        scheduleSportFilter === "All sports" ||
        event.sport === scheduleSportFilter,
    )
    .slice(0, 5);

  const quickLinks = [
    {
      href: schoolHref(school, storeHref),
      label: "Online Spirit Store",
    },
    {
      href: schoolHref(school, directoryHref),
      label: "Directory / Contacts",
    },
    { href: schoolHref(school, "registration"), label: "DragonFly" },
    { href: schoolHref(school, "schedule"), label: "Schedules" },
    { href: schoolHref(school, "scores"), label: "Results" },
    { href: "#standings-title", label: "Standings" },
    { href: schoolHref(school, "resources"), label: "Forms & Resources" },
  ];

  const featuredTiles = [
    {
      title: "Teams",
      description: `Explore ${mascotLabel} varsity & JV rosters and coaching staffs.`,
      href: schoolHref(school, "sports"),
      image: "/images/gallery/gallery-04.jpg",
      icon: (
        <svg viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3.2" />
          <circle cx="16.5" cy="9" r="2.5" />
          <path d="M3 20c0-3.6 2.8-6 6-6s6 2.4 6 6M14.5 14.5c2.7-.4 5.5 1.4 5.5 4.5" />
        </svg>
      ),
    },
    {
      title: "Schedule",
      description: "Upcoming conference matchups, home dates, and game times.",
      href: schoolHref(school, "schedule"),
      image: "/images/sports/basketball.jpg",
      icon: (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      ),
    },
    {
      title: "Scores",
      description: "Follow live and final results from every team.",
      href: schoolHref(school, "scores"),
      image: "/images/sports/soccer.jpg",
      icon: (
        <svg viewBox="0 0 24 24">
          <path d="M6 4h12v4a6 6 0 0 1-12 0V4Z" />
          <path d="M12 14v5M8 21h8" />
        </svg>
      ),
    },
    {
      title: "News",
      description: "The latest updates from school athletics.",
      href: schoolHref(school, "news"),
      image: "/images/gallery/gallery-08.jpg",
      icon: (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 8h10M7 12h10M7 16h6" />
        </svg>
      ),
    },
  ];

  return (
    <main id="main-content" className="school-main school-showcase-v2">
      {/* A. Slim District Utility Navigation */}
      <div className={school.athleticZone ? "v2-zone-bar zone-directory" : "v2-zone-bar"}>
        <div className="athletics-container v2-zone-inner">
          <Link className="v2-zone-label" href="/our-districts">
            {school.athleticZone ? (
              <>
                <svg className="zone-shield" viewBox="0 0 32 36" aria-hidden="true">
                  <path d="M16 2 29 6v11q0 10-13 17Q3 27 3 17V6Z" />
                  <path fill="currentColor" stroke="none" d="m16 8 2.6 5.2 5.8.9-4.2 4.1 1 5.7-5.2-2.7-5.2 2.7 1-5.7-4.2-4.1 5.8-.9Z" />
                </svg>
                <span><small>{districtShort}</small>Athletic Zone</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
              </>
            ) : (
              <>{districtShort.toUpperCase()} ATHLETIC ZONE <span aria-hidden="true">⌄</span></>
            )}
          </Link>
          {school.athleticZone === "montgomery" ? (
            <AthleticZoneLogos school={school} />
          ) : (
            <div className="v2-zone-crests" aria-label="District schools">
              {districtPeers.map((peer) => (
                <Link
                  key={peer.id}
                  href={`/schools/${peer.slug}`}
                  className={`v2-zone-crest-btn${peer.id === school.id ? " is-active" : ""}`}
                  title={peer.name}
                  style={
                    {
                      "--school-primary": peer.theme.primaryColor,
                      "--school-secondary":
                        peer.theme.secondaryColor.toLowerCase() === "#ffffff"
                          ? peer.theme.primaryColor
                          : peer.theme.secondaryColor,
                      "--school-dark":
                        peer.theme.secondaryColor.toLowerCase() === "#ffffff"
                          ? peer.theme.primaryColor
                          : peer.theme.secondaryColor,
                      "--school-accent": peer.theme.accentColor,
                    } as React.CSSProperties
                  }
                >
                  <TeamCrest school={peer} compact />
                </Link>
              ))}
            </div>
          )}
          {mascotLabel !== school.shortName && (
            <div className="v2-zone-right">
              <Link href={schoolHref(school, "")} className="v2-zone-active-name">
                {school.name}
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* C. Premium Collegiate Sports Hero */}
      <section className="v2-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="v2-hero-bg"
          src={
            mediaOverrides?.heroBackdrop || "/images/hero-athlete-spotlight.jpg"
          }
          alt=""
          fetchPriority="high"
        />

        <div className="athletics-container v2-hero-stage">
          {/* Left Area */}
          <div className="v2-hero-left">
            {mascotLabel !== school.shortName && (
              <p className="v2-hero-school-ref">{school.shortName.toUpperCase()}</p>
            )}
            <h1 className="v2-hero-title">
              <span
                style={{
                  fontSize:
                    mascotLabel.length > 8
                      ? Math.max(42, 800 / mascotLabel.length) + "%"
                      : undefined,
                }}
              >
                {mascotLabel.toUpperCase()}
              </span>
              <em className="v2-hero-angled-banner">ATHLETICS</em>
            </h1>
            <p className="v2-hero-tagline">
              COMPETE <i>/</i> ACHIEVE <i>/</i> REPRESENT
            </p>
            <div className="v2-hero-cta-row">
              <Link
                className="v2-hero-btn-yellow"
                href={schoolHref(school, "sports")}
              >
                EXPLORE OUR TEAMS <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="v2-hero-btn-outline"
                href={schoolHref(school, "schedule")}
              >
                <Calendar /> VIEW SCHEDULES
              </Link>
            </div>
          </div>

          <div className="v2-hero-spacer" aria-hidden="true" />

          {/* Right Area: Clean White Next Game Card with Angled Ribbon */}
          {liveEvent ? (
            <aside
              className="v2-hero-live-card"
              aria-label="Next scheduled game"
            >
              <div className="v2-live-card-ribbon">
                {isActuallyLive ? (
                  <span className="v2-live-ribbon-dot">
                    <i aria-hidden="true" /> LIVE NOW
                  </span>
                ) : (
                  <span>{liveEvent.home ? "NEXT HOME GAME" : "NEXT GAME"}</span>
                )}
              </div>

              <span className="v2-live-card-sport">
                {liveEvent.team} {liveEvent.sport}
              </span>
              <div className="v2-live-matchup">
                <div>
                  <TeamCrest school={school} compact />
                  <span>{school.shortName.toUpperCase()}</span>
                  <small>{liveEvent.home ? "HOME" : "AWAY"}</small>
                </div>
                <b>VS</b>
                <div>
                  <OpponentCrest name={liveEvent.opponent} />
                  <span>{liveEvent.opponent.toUpperCase()}</span>
                  <small>{liveEvent.home ? "AWAY" : "HOME"}</small>
                </div>
              </div>

              <div className="v2-live-meta">
                <span>
                  <Calendar />
                  {new Date(`${liveEvent.date}T12:00:00`)
                    .toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                    .toUpperCase()}{" "}
                  | {liveEvent.time}
                </span>
                <span>
                  <VenuePinIcon /> {liveEvent.venue}
                </span>
              </div>

              <div className="v2-live-actions">
                <Link
                  className="v2-live-schedule-btn"
                  href={schoolHref(school, "schedule")}
                >
                  Full Schedule
                </Link>
                <Link
                  className="v2-live-details-btn"
                  href={schoolHref(school, `events/${publicContentId(liveEvent.id)}`)}
                >
                  GAME DETAILS
                </Link>
              </div>
            </aside>
          ) : null}
        </div>
      </section>

      {/* D. Four Overlapping Angled Navigation Tiles + Secondary Quick Access */}
      <section
        className="v2-featured-tiles-section"
        aria-label="Primary athletics navigation"
      >
        <div className="athletics-container">
          <div className="v2-featured-tiles-grid">
            {featuredTiles.map((tile) => (
              <Link
                className="v2-angled-tile"
                href={tile.href}
                key={tile.title}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tile.image} alt="" className="v2-angled-tile-img" />
                <span className="v2-angled-tile-scrim" aria-hidden="true" />
                <div className="v2-angled-tile-body">
                  <span className="v2-angled-tile-icon" aria-hidden="true">
                    {tile.icon}
                  </span>
                  <h2>{tile.title}</h2>
                  <p>{tile.description}</p>
                </div>
                <span className="v2-angled-tile-circle" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>

          <nav
            className="v2-quick-access-bar"
            aria-label="Quick athletic links"
          >
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="v2-quick-access-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <FeaturedGames schoolId={school.featuredEventsSchoolId} />

      {/* E. Latest News, Upcoming Schedule and Verified Snapshot */}
      <section
        className="v2-home-content"
        aria-label="Latest news and upcoming athletics"
      >
        <div className="athletics-container v2-home-content-grid">
          <section
            className="v2-home-panel v2-home-news"
            aria-labelledby="home-news-title"
          >
            <div className="v2-home-panel-heading">
              <SectionTitle id="home-news-title">Latest News</SectionTitle>
              <Link href={schoolHref(school, "news")}>
                View all <span aria-hidden="true">→</span>
              </Link>
            </div>
            {leadStory ? (
              <div className="v2-home-news-accordion">
                {[leadStory, ...secondaryStories.slice(0, 3)].map((story, idx) => {
                  const isExpanded = idx === activeNewsIdx;
                  const storyImg =
                    mediaOverrides?.storyImages?.[idx] ||
                    story.image ||
                    (idx === 0
                      ? "/images/gallery/gallery-08.jpg"
                      : idx === 1
                        ? "/images/gallery/gallery-11.jpg"
                        : "/images/gallery/gallery-04.jpg");
                  if (isExpanded) {
                    return (
                      <div className="v2-home-featured-news" key={story.id}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={storyImg} alt={story.title} />
                        <div className="v2-home-news-copy">
                          <span className="v2-home-news-category">
                            {story.category}
                          </span>
                          <strong>{story.title}</strong>
                          <span className="v2-home-news-summary">
                            {story.summary}
                          </span>
                          <div className="v2-home-news-meta-row">
                            <small>{story.date}</small>
                            <Link
                              className="v2-home-news-read-link"
                              href={schoolHref(
                                school,
                                `news/${publicContentId(story.id)}`,
                              )}
                            >
                              Read story →
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <button
                      type="button"
                      className="v2-home-news-row-btn"
                      key={story.id}
                      aria-expanded="false"
                      onClick={() => setActiveNewsIdx(idx)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={storyImg} alt="" />
                      <span>
                        <strong>{story.title}</strong>
                        <small>{story.date}</small>
                      </span>
                      <span aria-hidden="true">→</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="v2-home-empty">
                There are no recent stories to show.
              </p>
            )}
          </section>

          <section
            className="v2-home-panel v2-home-schedule"
            aria-labelledby="home-schedule-title"
          >
            <div className="v2-home-panel-heading v2-home-schedule-heading">
              <SectionTitle id="home-schedule-title">
                <Calendar /> Upcoming Schedules
              </SectionTitle>
            </div>
            <div
              className="v2-home-sport-filters"
              role="group"
              aria-label="Filter upcoming games by sport"
            >
              {scheduleSports.map((sport) => (
                <button
                  type="button"
                  key={sport}
                  className={
                    scheduleSportFilter === sport ? "is-active" : undefined
                  }
                  aria-pressed={scheduleSportFilter === sport}
                  onClick={() => setScheduleSportFilter(sport)}
                >
                  {sport}
                </button>
              ))}
            </div>
            <div className="v2-home-schedule-list" aria-live="polite">
              {filteredScheduleEvents.length ? (
                filteredScheduleEvents.map((event) => {
                  const date = new Date(`${event.date}T12:00:00`);
                  return (
                    <article className="v2-home-schedule-row" key={event.id}>
                      <div className="v2-home-date-block">
                        <span>
                          {date.toLocaleDateString("en-US", { month: "short" })}
                        </span>
                        <strong>
                          {date.toLocaleDateString("en-US", { day: "2-digit" })}
                        </strong>
                      </div>
                      <span className="v2-home-sport-icon" aria-hidden="true">
                        <SportIcon sport={event.sport} />
                      </span>
                      <div className="v2-home-game-teams">
                        <strong>
                          {event.team} {event.sport}
                        </strong>
                        <span>
                          {event.home ? "vs." : "at"} {event.opponent}
                        </span>
                      </div>
                      <div className="v2-home-game-meta">
                        <strong>
                          <svg aria-hidden="true" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                          </svg>
                          {event.time}
                        </strong>
                        <span>
                          <svg aria-hidden="true" viewBox="0 0 24 24">
                            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          {event.venue}
                        </span>
                      </div>
                      <Link
                        className="v2-home-ticket-link"
                        href={schoolHref(school, "events/" + publicContentId(event.id))}
                      >
                        Game Details
                      </Link>
                    </article>
                  );
                })
              ) : (
                <p className="v2-home-empty">
                  {scheduleSportFilter === "All sports"
                    ? "No upcoming games are scheduled."
                    : `No upcoming ${scheduleSportFilter.toLowerCase()} games are scheduled.`}
                </p>
              )}
            </div>
            <Link
              className="schedule-footer"
              href={schoolHref(school, "schedule")}
            >
              View Full Schedule →
            </Link>
          </section>

          <aside
            className="v2-home-stats-panel"
            aria-labelledby="home-stats-title"
          >
            <SectionTitle id="home-stats-title">By The Numbers</SectionTitle>
            <div className="v2-home-stat-list">
              <div>
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                </span>
                <strong>{upcomingEvents.length}</strong>
                <small>Scheduled Games</small>
              </div>
              <div>
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 4h8l2 5-6 4-6-4 2-5ZM12 13v8M7 21h10M4 7l4-3m12 3-4-3M6 10l-2 7 8 4 8-4-2-7" />
                  </svg>
                </span>
                <strong>
                  {new Set(upcomingEvents.map((event) => event.sport)).size}
                </strong>
                <small>Sports on Schedule</small>
              </div>
              <div>
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" />
                  </svg>
                </span>
                <strong>
                  {upcomingEvents.filter((event) => event.home).length}
                </strong>
                <small>Upcoming Home Games</small>
              </div>
            </div>
          </aside>
        </div>
      </section>
      {/* F. Upcoming Events & Games Horizontal Schedule Carousel */}
      <section
        className="v2-schedule-wrap"
        aria-label="Upcoming events and games"
      >
        <div className="athletics-container">
          <div className="v2-schedule-bar">
            <div className="v2-schedule-top">
              <SectionTitle>Upcoming Events &amp; Games</SectionTitle>
              <div className="v2-schedule-controls">
                {canScroll && (
                  <div className="v2-carousel-arrows">
                    <button
                      type="button"
                      aria-label="Previous scheduled games"
                      onClick={() => scrollTrack(scheduleTrackRef, -1)}
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      aria-label="Next scheduled games"
                      onClick={() => scrollTrack(scheduleTrackRef, 1)}
                    >
                      ›
                    </button>
                  </div>
                )}
                <Link
                  className="v2-schedule-yellow-btn"
                  href={schoolHref(school, "schedule")}
                >
                  VIEW SCHEDULES <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="v2-schedule-carousel" ref={scheduleTrackRef}>
              {!eventCards.length && <p>No upcoming matchups.</p>}
              {eventCards.map((event, idx) => {
                const shortDate = new Date(`${event.date}T12:00:00`)
                  .toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })
                  .toUpperCase();
                const selfCardBg =
                  school.logoSrc?.includes("wootton") ||
                    school.slug === "wootton" ||
                    school.slug === "partriots"
                    ? "#102b4e"
                    : school.theme.secondaryColor &&
                      school.theme.secondaryColor.toLowerCase() !== "#ffffff"
                      ? school.theme.secondaryColor
                      : school.theme.primaryColor;
                return (
                  <Link
                    className={`v2-schedule-card${idx === 0 ? " is-featured" : ""}${event.home ? " is-home-card" : ""}`}
                    href={schoolHref(school, `events/${publicContentId(event.id)}`)}
                    key={event.id}
                    style={
                      {
                        "--self-card-bg": selfCardBg,
                        "--opp-card-bg":
                          oppColors[event.opponent] ?? getOpponentColor(event.opponent),
                      } as React.CSSProperties
                    }
                  >
                    <svg
                      className="v2-rivalry-seam"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id={`thunder-fade-${idx}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#e02b20" stopOpacity="0.15" />
                          <stop offset="22%" stopColor="#ff2a1f" stopOpacity="0.95" />
                          <stop offset="50%" stopColor="#ff3b30" stopOpacity="1" />
                          <stop offset="78%" stopColor="#ff2a1f" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#e02b20" stopOpacity="0.15" />
                        </linearGradient>
                        <filter id={`thunder-glow-${idx}`} x="-40%" y="-10%" width="180%" height="120%">
                          <feGaussianBlur stdDeviation="2.6" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      <polygon
                        points="0,0 68,0 45,44 55,56 32,100 0,100"
                        fill="var(--opp-card-bg, #1f2c3f)"
                        stroke="none"
                      />
                      <polygon
                        points="68,0 100,0 100,100 32,100 55,56 45,44"
                        fill="var(--self-card-bg, #102b4e)"
                        stroke="none"
                      />
                      <polyline
                        points="68,0 45,44 55,56 32,100"
                        fill="none"
                        stroke="#e02b20"
                        strokeWidth="6"
                        strokeOpacity="0.22"
                        strokeLinejoin="miter"
                        filter={`url(#thunder-glow-${idx})`}
                      />
                      <polyline
                        points="68,0 45,44 55,56 32,100"
                        fill="none"
                        stroke={`url(#thunder-fade-${idx})`}
                        strokeWidth="2.4"
                        strokeLinejoin="miter"
                      />
                    </svg>
                    <div className="v2-schedule-card-head">
                      <div className="v2-schedule-date-group">
                        <span className="v2-schedule-ref-date">
                          {shortDate} · {event.time}
                        </span>
                        <span className="v2-schedule-submeta">
                          {event.venue}
                        </span>
                      </div>
                      <span
                        className={`v2-home-away-tag${event.home ? " is-home" : ""}`}
                      >
                        {event.home ? "HOME" : "AWAY"}
                      </span>
                    </div>
                    <div className="v2-schedule-matchup">
                      <div className="v2-schedule-team is-left">
                        <TeamCrest school={school} compact />
                        <span>{school.shortName}</span>
                        <i className="v2-team-bar" aria-hidden="true" />
                      </div>
                      <div className="v2-schedule-team is-right">
                        <OpponentCrest name={event.opponent} />
                        <span>{event.opponent}</span>
                        <i className="v2-team-bar" aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* G. Standings, verified stats and sports directory */}
      <section
        className="v2-hub-section"
        aria-label="Standings, team stats and sports"
      >
        <div className="athletics-container v2-hub-grid">
          <section className="v2-hub-card" aria-labelledby="standings-title">
            <div className="v2-hub-head">
              <SectionTitle id="standings-title">Standings</SectionTitle>
            </div>
            <p className="v2-data-unavailable">
              <SportIcon sport="Trophy" />
              Verified standings are not available yet.
            </p>
            <Link
              className="v2-hub-footer-btn"
              href={schoolHref(school, "schedule")}
            >
              VIEW SCHEDULE <span aria-hidden="true">→</span>
            </Link>
          </section>
          <section className="v2-hub-card" aria-labelledby="team-stats-title">
            <div className="v2-hub-head">
              <SectionTitle id="team-stats-title">Team Stats</SectionTitle>
            </div>
            <p className="v2-data-unavailable">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3v18h18M8 17v-6m5 6V4m5 13V8" />
              </svg>
              Team statistics will appear when verified results are available.
            </p>
            <Link
              className="v2-hub-footer-btn"
              href={schoolHref(school, "scores")}
            >
              VIEW SCORES <span aria-hidden="true">→</span>
            </Link>
          </section>
          <section
            className="v2-hub-card"
            aria-labelledby="explore-sports-title"
          >
            <div className="v2-hub-head">
              <SectionTitle id="explore-sports-title">
                Explore Sports
              </SectionTitle>
              <Link
                className="v2-hub-mini-link"
                href={schoolHref(school, "sports")}
              >
                ALL SPORTS →
              </Link>
            </div>
            <div className="v2-sports-tiles-8">
              {offeredSports.map((sport) => (
                <Link
                  className="v2-sport-quick-tile"
                  href={schoolHref(school, programPath(school.id, sport))}
                  key={sport}
                >
                  <SportIcon sport={sport} />
                  <span>{sport}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </section>
      {/* K. Community Athletics Alliance Sponsor Advertisement */}
      <section
        className="v2-banner-wrap"
        aria-label="Community Athletics Alliance sponsor advertisement"
      >
        <div className="athletics-container">
          <div className="v2-ad-frame">
            <span className="v2-ad-label">
              PARTNER SPOTLIGHT · COMMUNITY ATHLETICS ALLIANCE
            </span>
            <Link
              className="v2-ad-simgad-link"
              href={schoolHref(school, "sponsors")}
            >
              {adUnavailable ? (
                <span className="schedule-footer">View school sponsors →</span>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  className="v2-ad-simgad-img"
                  src="https://tpc.googlesyndication.com/simgad/14342815474118605233"
                  alt="Community Athletics Alliance featured advertisement"
                  ref={(image) => {
                    // A blocked ad may fail before React attaches the error handler.
                    if (image?.complete && !image.naturalWidth) setAdUnavailable(true);
                  }}
                  onError={() => setAdUnavailable(true)}
                />
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* Only link to a broadcast when the school has a streaming destination. */}
      <section className="v2-media-news-section" aria-label="Video highlights">
        <div className="athletics-container">
          <div className="v2-media-panel">
            <div className="v2-video-head">
              <SectionTitle>
                {hasStream ? "Upcoming broadcasts" : "Video highlights"}
              </SectionTitle>
              <Link href={schoolHref(school, "watch")}>Watch hub →</Link>
            </div>
            <div className="v2-video-grid">
              {[
                ...upcomingEvents,
                ...events.filter(
                  (e) => e.schoolId === school.id && e.status === "final",
                ),
              ]
                .slice(0, 4)
                .map((event) => (
                <Link
                  className="v2-video-card"
                  key={event.id}
                  href={
                    hasStream
                      ? stream
                      : schoolHref(school, "events/" + publicContentId(event.id))
                  }
                >
                  <div className="v2-video-thumb">
                    {/basket|soccer|foot|track|wrest/i.test(event.sport) ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={getSportMedia(event.sport).image} alt="" />
                    ) : (
                      <SportIcon sport={event.sport} />
                    )}
                    <span className="v2-video-badge">
                      {hasStream
                        ? event.status === "live"
                          ? "Live"
                          : "Broadcast"
                        : event.status === "live"
                          ? "Live"
                          : event.sport}
                    </span>
                    <span className="v2-video-duration">{event.time}</span>
                    <i className="v2-video-play-overlay" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <polygon points="8,5 19,12 8,19" />
                      </svg>
                    </i>
                  </div>
                  <div className="v2-video-meta">
                    <strong>
                      {event.team} {event.sport}: {school.shortName}{" "}
                      {event.home ? "vs." : "at"} {event.opponent}
                    </strong>
                    <small>
                      {new Date(event.date + "T12:00:00").toLocaleDateString(
                        "en-US",
                        { month: "short", day: "numeric", year: "numeric" },
                      )}
                    </small>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I. Latest Photo Galleries */}
      <section
        className="v2-gallery-section"
        aria-label="Latest photo galleries"
      >
        <div className="athletics-container">
          <div className="v2-gallery-header">
            <SectionTitle>Gallery</SectionTitle>
            <Link href={schoolHref(school, "gallery")}>
              View all photos <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="v2-gallery-mosaic">
            {gallery.map((item, index) => (
              <button
                type="button"
                className="v2-gallery-card"
                aria-label={item.title || "View gallery photo"}
                onClick={() => setActiveGalleryIdx(index)}
                key={index}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.title} />
                <span className="v2-gallery-scrim" aria-hidden="true" />
                <span className="v2-gallery-share" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="18" cy="5" r="2.5" />
                    <circle cx="6" cy="12" r="2.5" />
                    <circle cx="18" cy="19" r="2.5" />
                    <path d="m8.3 10.9 7.4-4.8M8.3 13.1l7.4 4.8" />
                  </svg>
                </span>
                <div className="v2-gallery-card-bottom">
                  <div className="v2-gallery-card-content">
                    <span className="v2-gallery-cam-badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
                        <circle cx="12" cy="13" r="3.2" />
                      </svg>
                    </span>
                    <strong>{item.title || `${mascotLabel} Athletics`}</strong>
                    <small>IMAGE</small>
                  </div>
                  <span className="v2-gallery-whistle" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <circle cx="10" cy="14" r="5" />
                      <path d="M13 10h7l-1.5 3H15M8 5l2 2M13 4v3" />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeGalleryIdx !== null && gallery.length > 0 && (
        <div
          className="v2-gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery viewer"
          onClick={() => setActiveGalleryIdx(null)}
        >
          <div
            className="v2-gallery-lightbox-frame"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="v2-gallery-lightbox-counter">
              {activeGalleryIdx + 1} / {gallery.length}
            </div>
            <button
              type="button"
              className="v2-gallery-lightbox-close"
              aria-label="Close gallery viewer"
              onClick={() => setActiveGalleryIdx(null)}
            >
              ✕
            </button>
            <button
              type="button"
              className="v2-gallery-lightbox-nav is-prev"
              aria-label="Previous photo"
              onClick={() =>
                setActiveGalleryIdx((prev) =>
                  prev === null
                    ? 0
                    : (prev - 1 + gallery.length) % gallery.length,
                )
              }
            >
              ‹
            </button>
            <div className="v2-gallery-lightbox-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={gallery[activeGalleryIdx].image}
                alt={gallery[activeGalleryIdx].title || `${mascotLabel} photo`}
              />
            </div>
            <button
              type="button"
              className="v2-gallery-lightbox-nav is-next"
              aria-label="Next photo"
              onClick={() =>
                setActiveGalleryIdx((prev) =>
                  prev === null ? 0 : (prev + 1) % gallery.length,
                )
              }
            >
              ›
            </button>
            <div className="v2-gallery-lightbox-thumbs">
              {gallery.map((thumb, idx) => (
                <button
                  type="button"
                  key={idx}
                  className={`v2-gallery-lightbox-thumb${idx === activeGalleryIdx ? " is-active" : ""}`}
                  aria-label={thumb.title || `Photo ${idx + 1}`}
                  onClick={() => setActiveGalleryIdx(idx)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb.image} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <section
        className="v2-social-section athletics-container"
        aria-label="Social feed"
      >
        <SectionTitle>
          {profileSchool && profileSchool.id !== school.id
            ? `Featured Instagram · ${profileSchool.shortName} ${athleticsBrandName(profileSchool)}`
            : "Social Feed"}
        </SectionTitle>
        {instagramUrl && profileSchool ? (
          <InstagramFollowersSection
            key={profileSchool.id + instagramUrl}
            school={profileSchool}
            instagramUrl={instagramUrl}
          />
        ) : (
          <p>
            Instagram isn’t connected for {school.shortName}.{" "}
            <Link href={schoolHref(school, "news")}>See school news →</Link>
          </p>
        )}
      </section>
    </main>
  );
}
