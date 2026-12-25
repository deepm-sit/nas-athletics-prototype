"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  districts,
  schools as allSchools,
  sports,
  type NewsArticle,
  type SchoolConfig,
  type SportEvent,
} from "@/lib/data";
import type { SchoolMediaOverrides } from "@/lib/admin-demo";
import {
  getSchoolMediaSet,
  getSportMedia,
  OpponentCrest,
  ShopGearGraphic,
  SponsorLogo,
  SportIcon,
  TeamCrest,
} from "@/components/athletics-brand";

function schoolHref(school: SchoolConfig, path: string) {
  return `/schools/${school.slug}/${path}`;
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
  const [activeEvent, setActiveEvent] = useState<SportEvent | null>(null);
  const [videoPage, setVideoPage] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const districtName =
    districts.find((d) => d.id === school.districtId)?.name ?? "District";
  const hasMascot = !/mascot not supplied/i.test(school.mascot);
  const brandWordmark = hasMascot ? school.mascot : school.shortName;
  const mascotLabel = hasMascot ? school.mascot : school.shortName;

  const baseMedia = getSchoolMediaSet(school);
  const mediaSet = mediaOverrides
    ? {
      ...baseMedia,
      heroBackdrop: mediaOverrides.heroBackdrop || baseMedia.heroBackdrop,
      storyImages: mediaOverrides.storyImages?.length
        ? mediaOverrides.storyImages
        : baseMedia.storyImages,
      galleryItems: baseMedia.galleryItems.map((item, idx) => ({
        ...item,
        image: mediaOverrides.galleryImages?.[idx] || item.image,
      })),
    }
    : baseMedia;

  const fallbackStories: NewsArticle[] = [
    {
      id: `${school.id}-news-fallback-1`,
      schoolId: school.id,
      category: "Athletics",
      title: `${school.shortName} celebrates student-athlete milestones`,
      summary: `Captains and varsity squads lead ${mascotLabel} athletics into a packed conference stretch.`,
      date: "DECEMBER 08, 2026",
      image: "",
    },
    {
      id: `${school.id}-news-fallback-2`,
      schoolId: school.id,
      category: "Campus Spirit",
      title: `Booster Club announces winter & spring community nights`,
      summary: `Families, alumni, and local partners gather to support ${school.shortName} student-athletes.`,
      date: "DECEMBER 02, 2026",
      image: "",
    },
    {
      id: `${school.id}-news-fallback-3`,
      schoolId: school.id,
      category: "Recognition",
      title: `${mascotLabel} earn all-conference academic honors`,
      summary: `Highlighting varsity teams balancing championship competition and classroom excellence.`,
      date: "NOVEMBER 24, 2026",
      image: "",
    },
  ];
  const rawStories = school.features.news ? news.slice(0, 3) : fallbackStories;
  const stories =
    rawStories.length >= 3
      ? rawStories
      : [...rawStories, ...fallbackStories.slice(0, 3 - rawStories.length)];
  const leadStory = announcementOverride ?? stories[0];
  const eventCards = events.slice(0, 4);
  const districtPeers = allSchools
    .filter((s) => s.districtId === school.districtId)
    .slice(0, 7);

  const storeHref = school.features.onlineStore
    ? "resources"
    : school.features.registration
      ? "registration"
      : "resources";
  const directoryHref = school.features.coachDirectory ? "coaches" : "resources";

  return (
    <main id="main-content" className="school-main school-showcase-v2">
      {/* 1. Dramatic Mascot Hero Banner (with embedded angled District Zone Bar) */}
      <section className="v2-hero">
        <div className="v2-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mediaSet.heroBackdrop} alt="" />
        </div>
        <div className="v2-hero-spotlight-beams" aria-hidden="true" />
        <div className="v2-hero-cuts" aria-hidden="true">
          <span className="v2-hero-cut-gold" />
          <span className="v2-hero-cut-primary" />
          <span className="v2-hero-cut-left" />
        </div>
        <div className="v2-hero-glow" aria-hidden="true" />
        <div className="v2-hero-blob v2-hero-blob-1" aria-hidden="true" />
        <div className="v2-hero-blob v2-hero-blob-2" aria-hidden="true" />
        <div className="v2-hero-embers" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="v2-hero-mascot-stage" aria-hidden="true">
          <div className="v2-mascot-aura" />
          <div className="v2-mascot-ring" />
          <TeamCrest school={school} />
          <span className="v2-mascot-caption">{mascotLabel.toUpperCase()}</span>
        </div>

        <div className={`v2-zone-bar${isScrolled ? " is-scrolled-hidden" : ""}`}>
          <div className="container v2-zone-inner">
            <Link className="v2-zone-label" href="/our-districts">
              {districtName.toUpperCase()} ZONE <span>⌄</span>
            </Link>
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
                      "--school-secondary": peer.theme.secondaryColor,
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
            <span className="v2-zone-active-name">{school.name}</span>
          </div>
        </div>

        <div className="container v2-hero-inner">
          <div className="v2-hero-top-row">
            <div>
              <h1 className="v2-hero-title">
                <span>{brandWordmark}</span>
                <em>ATHLETICS</em>
              </h1>
              <div className="v2-hero-sublinks">
                <Link href={schoolHref(school, "schedule")}>Games</Link>
                <i>/</i>
                <Link href={schoolHref(school, "watch")}>Highlights</Link>
                <i>/</i>
                <Link href={schoolHref(school, "news")}>News</Link>
                <i>/</i>
                <Link href={schoolHref(school, "gallery")}>Photos</Link>
              </div>
            </div>

            <div className="v2-hero-right-cta">
              <div className="v2-hero-stats-pill">
                <div>
                  <strong>{events.length}</strong>
                  <span>Matchups</span>
                </div>
                <div>
                  <strong>{sports.length}</strong>
                  <span>Sports</span>
                </div>
                <div>
                  <strong>HD</strong>
                  <span>Live Streams</span>
                </div>
              </div>
              <div className="v2-hero-cta-btns">
                <Link className="v2-hero-btn-primary" href={schoolHref(school, "schedule")}>
                  Explore Schedule <span>→</span>
                </Link>
                <Link className="v2-hero-btn-ghost" href={schoolHref(school, "watch")}>
                  Watch Highlights <span>▶</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="v2-hero-grid">
            <Link
              className="v2-hero-feature"
              href={
                leadStory
                  ? schoolHref(school, `news/${leadStory.id}`)
                  : schoolHref(school, "news")
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaSet.storyImages[0]}
                alt={`${school.shortName} updates`}
              />
              <span className="v2-hero-feature-scrim" aria-hidden="true" />
              <span className="v2-hero-feature-crest">
                <TeamCrest school={school} compact />
              </span>
              <span className="v2-hero-feature-badge">FEATURED STORY</span>
              <div className="v2-hero-feature-copy">
                <strong>{leadStory?.title ?? `${mascotLabel} Updates`}</strong>
                <small>{leadStory?.summary ?? `Latest updates from ${school.shortName}.`}</small>
              </div>
              <span className="v2-circle-arrow" aria-hidden="true">
                →
              </span>
            </Link>

            <div className="v2-hero-tiles">
              <Link className="v2-action-tile" href={schoolHref(school, storeHref)}>
                <span className="v2-tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 8h12l1 12H5L6 8Z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                  </svg>
                </span>
                <span className="v2-tile-copy">
                  <strong>
                    {school.features.onlineStore ? "Online Spirit Store" : "Sports Registration"}
                  </strong>
                  <small>
                    {school.features.onlineStore
                      ? "Official hoodies, tees & game-day gear"
                      : "Sign up for Fall, Winter & Spring teams"}
                  </small>
                </span>
                <b>→</b>
              </Link>

              <Link className="v2-action-tile" href={schoolHref(school, directoryHref)}>
                <span className="v2-tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="9" cy="8" r="3" />
                    <circle cx="16" cy="9" r="2.5" />
                    <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 14.5c2.8-.5 5 1.3 5 4.5" />
                  </svg>
                </span>
                <span className="v2-tile-copy">
                  <strong>Directory / Contacts</strong>
                  <small>Coaches, athletic trainers &amp; staff</small>
                </span>
                <b>→</b>
              </Link>

              <Link className="v2-action-tile" href={schoolHref(school, "registration")}>
                <span className="v2-tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 17c5-1 10-6 14-12l3 2c-2 7-7 13-17 14z" />
                  </svg>
                </span>
                <span className="v2-tile-copy">
                  <strong>Eligibility &amp; Forms</strong>
                  <small>Physicals, clearance &amp; athlete handbooks</small>
                </span>
                <b>→</b>
              </Link>

              <Link className="v2-ad-promo-tile" href={schoolHref(school, "sponsors")}>
                <div className="v2-ad-promo-copy">
                  <span className="v2-caa-badge">CAA · NAS</span>
                  <strong>BE SEEN AS A DISTRICT ATHLETICS SUPPORTER.</strong>
                  <span className="v2-ad-promo-cta">VIEW PACKAGES →</span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaSet.storyImages[1]}
                  alt="Athletics supporter feature"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width CAA / Partner Banner (Below Hero Banner) */}
      <section className="v2-banner-wrap v2-banner-top" aria-label="Featured advertisement">
        <div className="container">
          <Link className="v2-partner-banner" href={schoolHref(school, "sponsors")}>
            <span className="v2-partner-left">
              <TeamCrest school={school} compact />
              <b>
                CAA
                <small>NAS NETWORK</small>
              </b>
            </span>
            <strong className="v2-partner-headline">
              YOUR BRAND. EVERY
              <br />
              GAME. EVERY SCREEN.
            </strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="v2-partner-photo"
              src={mediaSet.galleryItems[0]?.image ?? "/images/sports/soccer.jpg"}
              alt="District athletics sponsorship"
            />
            <span className="v2-partner-right">
              <small>Advertise across district sports platforms all season long.</small>
              <i>VIEW PACKAGES &amp; AVAILABILITY →</i>
            </span>
          </Link>
        </div>
      </section>

      {/* 2b. Upcoming Schedule Bar (Matches Screenshot) */}
      <section className="v2-schedule-wrap" aria-label="Upcoming schedule">
        <div className="container">
          <div className="v2-schedule-bar">
            <div className="v2-schedule-title">
              <span className="v2-schedule-cal-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
                </svg>
              </span>
              <div>
                <small>UPCOMING</small>
                <h2>SCHEDULE</h2>
                <span>GAMES &amp; EVENTS</span>
                <i className="v2-schedule-swoosh" aria-hidden="true" />
              </div>
            </div>

            <div className="v2-schedule-cards-4">
              {eventCards.map((event) => {
                const formattedDate = new Date(`${event.date}T12:00:00`).toLocaleDateString(
                  "en-US",
                  { weekday: "short", month: "short", day: "numeric", year: "numeric" },
                );
                return (
                  <Link
                    className="v2-schedule-card"
                    href={schoolHref(school, `events/${event.id}`)}
                    key={event.id}
                  >
                    <div className="v2-schedule-card-head">
                      <span className="v2-schedule-pill">
                        {event.team} {event.sport}
                      </span>
                      <span className={`v2-schedule-ha ${event.home ? "is-home" : "is-away"}`}>
                        {event.home ? "HOME" : "AWAY"}
                      </span>
                    </div>
                    <div className="v2-schedule-matchup">
                      <TeamCrest school={school} compact />
                      <b>VS</b>
                      <OpponentCrest name={event.opponent} />
                    </div>
                    <strong className="v2-schedule-opponent">
                      {event.home ? "vs." : "@"} {event.opponent}
                    </strong>
                    <div className="v2-schedule-meta">
                      <span>📅 {formattedDate} · {event.time}</span>
                      <span>📍 {event.venue}</span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <Link className="v2-schedule-all-tile" href={schoolHref(school, "schedule")}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01" />
              </svg>
              <strong>
                VIEW FULL
                <br />
                SCHEDULE
              </strong>
              <span>→</span>
            </Link>

            <div className="v2-schedule-dots" aria-hidden="true">
              <span className="is-active" />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Catch the Mascot in Action (4-Card Video Row) */}
      <section className="v2-video-section">
        <div className="container">
          <div className="v2-video-head">
            <div className="v2-video-title-wrap">
              <span className="v2-nfhs-badge">NAS</span>
              <div>
                <h2>CATCH THE {mascotLabel.toUpperCase()} IN ACTION</h2>
                <small>Powered by the NAS Athletics Network</small>
              </div>
            </div>
            <Link className="v2-view-all-pill" href={schoolHref(school, "watch")}>
              ▶ VIEW ALL VIDEOS
            </Link>
          </div>

          <div className="v2-video-carousel-row">
            <button
              type="button"
              className="v2-carousel-nav"
              aria-label="Previous videos"
              onClick={() => setVideoPage((p) => (p === 0 ? 1 : 0))}
            >
              ‹
            </button>

            <div className="v2-video-grid-4">
              {eventCards.map((event) => {
                const media = getSportMedia(event.sport);
                const videoDate = new Date(`${event.date}T12:00:00`).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric", year: "numeric" },
                );
                return (
                  <button
                    type="button"
                    className="v2-video-card"
                    key={event.id}
                    onClick={() => setActiveEvent(event)}
                  >
                    <span className="v2-video-thumb">
                      <video
                        src={media.video}
                        poster={media.image}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => {
                          void e.currentTarget.play().catch(() => { });
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0;
                        }}
                      />
                      <span className="v2-video-sport-pill">
                        <SportIcon sport={event.sport} />
                        {event.team} {event.sport}
                      </span>
                      <span className="v2-video-hd-pill">HD · 0:05</span>
                      <span className="v2-video-play-btn" aria-hidden="true">
                        ▶
                      </span>
                    </span>
                    <span className="v2-video-body">
                      <small className="v2-video-kicker">
                        HIGHLIGHT REEL · {videoDate}
                      </small>
                      <strong>
                        {event.team} {event.sport} {event.home ? "vs." : "@"} {event.opponent}
                      </strong>
                      <span className="v2-video-venue">{event.venue}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="v2-carousel-nav"
              aria-label="Next videos"
              onClick={() => setVideoPage((p) => (p === 1 ? 0 : 1))}
            >
              ›
            </button>
          </div>

          <div className="v2-dots" aria-hidden="true">
            {[0, 1, 2, 3].map((dot) => (
              <span key={dot} className={dot === videoPage ? "is-active" : ""} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mascot News Horizontal Strip */}
      <section className="v2-news-section">
        <div className="container v2-news-inner">
          <div className="v2-news-wordmark">
            <span>{brandWordmark}</span>
            <b>NEWS</b>
          </div>

          <div className="v2-news-cards-3">
            {stories.map((story, index) => (
              <Link
                className="v2-news-card"
                href={schoolHref(school, `news/${story.id}`)}
                key={story.id}
              >
                <div className="v2-news-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mediaSet.storyImages[index % mediaSet.storyImages.length]}
                    alt={story.title}
                  />
                  <span className="v2-news-cat">{story.category}</span>
                </div>
                <small className="v2-news-date">{story.date}</small>
                <strong>{story.title}</strong>
                <p className="v2-news-summary">{story.summary}</p>
              </Link>
            ))}
          </div>

          <Link className="v2-news-all-btn" href={schoolHref(school, "news")}>
            VIEW ALL NEWS <span>→</span>
          </Link>
        </div>
      </section>

      {/* 4b. Varsity Programs & Team Shop Showcase */}
      <section className="v2-programs-section">
        <div className="container v2-programs-grid">
          <div className="v2-programs-panel">
            <div className="v2-panel-head">
              <div>
                <span className="section-kicker">VARSITY &amp; JV PROGRAMS</span>
                <h3>Athletics Teams by Season</h3>
              </div>
              <Link href={schoolHref(school, "sports")}>All teams →</Link>
            </div>
            <div className="v2-seasons-row">
              {(["Fall", "Winter", "Spring"] as const).map((season) => {
                const seasonList = sports.filter((s) => s.season === season);
                return (
                  <Link
                    className="v2-season-box"
                    href={schoolHref(school, "sports")}
                    key={season}
                  >
                    <span className="v2-season-tag">{season}</span>
                    <strong>{seasonList.length} Sports</strong>
                    <div className="v2-season-icons">
                      {seasonList.slice(0, 3).map((sp) => (
                        <span key={sp.id} title={sp.name}>
                          <SportIcon sport={sp.name} />
                          {sp.name}
                        </span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="v2-shop-panel">
            <div className="v2-panel-head">
              <div>
                <span className="section-kicker">OFFICIAL SPIRIT WEAR</span>
                <h3>{mascotLabel} Team Shop</h3>
              </div>
              <Link href={schoolHref(school, storeHref)}>Visit store →</Link>
            </div>
            <div className="v2-shop-mini-grid">
              {(
                [
                  { kind: "jersey", label: "Game Day Tees" },
                  { kind: "hoodie", label: "Varsity Hoodies" },
                  { kind: "cap", label: "Sideline Caps" },
                ] as const
              ).map((gear) => (
                <Link
                  className="v2-shop-mini-card"
                  href={schoolHref(school, storeHref)}
                  key={gear.kind}
                >
                  <ShopGearGraphic kind={gear.kind} school={school} />
                  <span>{gear.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Latest Photo Galleries Angled Band */}
      <section className="v2-gallery-section">
        <div className="container v2-gallery-inner">
          <div className="v2-gallery-left">
            <span className="v2-gallery-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="14" height="11" rx="2" />
                <path d="m6 13 3-3 3 3 2-2 3 2" />
                <path d="M19 8v9a2 2 0 0 1-2 2H7" />
              </svg>
            </span>
            <div>
              <h2>
                <span>LATEST</span>
                <br />
                <em>PHOTO GALLERIES</em>
              </h2>
              <p>
                Explore the play-by-play, championship celebrations, and campus
                spirit from the {mascotLabel} most recent events!
              </p>
              <div className="v2-gallery-metrics">
                <span>
                  <b>150+</b> Game Photos
                </span>
                <span>
                  <b>6</b> Collections
                </span>
                <span>
                  <b>2026–27</b> Season
                </span>
              </div>
              <Link className="v2-gallery-cta" href={schoolHref(school, "gallery")}>
                📷 VIEW ALL PHOTOS <span>→</span>
              </Link>
            </div>
          </div>

          <div className="v2-gallery-cards-6">
            {mediaSet.galleryItems.map((item) => (
              <Link
                className="v2-gallery-card"
                href={schoolHref(school, "gallery")}
                key={item.title}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.title} />
                <span className="v2-gallery-scrim" aria-hidden="true" />
                <span className="v2-gallery-card-top">
                  <span className="v2-gallery-pill">{item.count}</span>
                  <span className="v2-gallery-season">{item.season}</span>
                </span>
                <span className="v2-gallery-card-content">
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5b. Official Community Partners Strip */}
      <section className="v2-sponsors-band">
        <div className="container">
          <div className="v2-panel-head">
            <div>
              <span className="section-kicker">COMMUNITY POWERED</span>
              <h3>Official {school.shortName} Partners</h3>
            </div>
            <Link href={schoolHref(school, "sponsors")}>Become a partner →</Link>
          </div>
          <div className="v2-sponsors-row">
            {[
              { kind: "bank" as const, name: `${school.city} Community Bank`, tier: "Presenting Partner" },
              { kind: "medical" as const, name: "Homefield Sports Medicine", tier: "Official Sports Medicine" },
              { kind: "apparel" as const, name: "Game Plan Outfitters", tier: "Official Team Apparel" },
            ].map((partner) => (
              <Link
                className="v2-sponsor-item"
                href={schoolHref(school, "sponsors")}
                key={partner.name}
              >
                <span className="sponsor-logo-badge">
                  <SponsorLogo kind={partner.kind} />
                </span>
                <div>
                  <strong>{partner.name}</strong>
                  <small>{partner.tier}</small>
                </div>
                <i>OFFICIAL</i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Follow the Mascot Social Mosaic */}
      <section className="v2-social-section">
        <div className="container v2-social-inner">
          <div className="v2-social-brand">
            <span className="v2-ig-icon" aria-hidden="true">
              ◎
            </span>
            <div>
              <small>FOLLOW</small>
              <strong>THE {mascotLabel.toUpperCase()}</strong>
            </div>
          </div>

          <div className="v2-social-right">
            <div className="v2-social-profile-bar">
              <div className="v2-social-profile-id">
                <TeamCrest school={school} compact />
                <div>
                  <b>the{school.slug.replaceAll("-", "")}club</b>
                  <small>
                    {school.shortName} Athletic Booster Club · 1,080 followers · 1,276 posts
                  </small>
                </div>
              </div>
              <a
                className="v2-ig-btn"
                href={school.socialLinks[0]?.href ?? "#social"}
              >
                ◎ Instagram
              </a>
            </div>

            <div className="v2-social-strip">
              {[
                ...mediaSet.socialMoments,
                {
                  label: "Campus Pride",
                  image:
                    mediaSet.allGalleryItems[16]?.image ??
                    mediaSet.galleryItems[0]?.image,
                },
              ].map((moment, idx) => (
                <Link
                  className="v2-social-photo"
                  href={schoolHref(school, "gallery")}
                  key={`${moment.label}-${idx}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={moment.image} alt={moment.label} />
                  <span className="v2-social-caption">{moment.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activeEvent && (
        <div
          className="video-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEvent.team} ${activeEvent.sport} highlight player`}
          onClick={() => setActiveEvent(null)}
        >
          <div className="video-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-head">
              <div>
                <span className="section-kicker">
                  {activeEvent.team} {activeEvent.sport} · Highlight Reel
                </span>
                <h3>
                  {school.shortName} vs. {activeEvent.opponent}
                </h3>
              </div>
              <button
                type="button"
                className="video-modal-close"
                onClick={() => setActiveEvent(null)}
                aria-label="Close highlight player"
              >
                ✕
              </button>
            </div>
            <div className="video-modal-player-wrap">
              <video
                src={getSportMedia(activeEvent.sport).video}
                poster={getSportMedia(activeEvent.sport).image}
                controls
                autoPlay
                playsInline
              />
            </div>
            <div className="video-modal-foot">
              <span>
                {activeEvent.date} · {activeEvent.time} · {activeEvent.venue}
              </span>
              <Link href={`/schools/${school.slug}/watch`}>
                Open full Watch hub <b>→</b>
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

