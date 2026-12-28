"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { buildThemeStyle, SCHOOL_THEMES, type SchoolTheme } from "@/lib/school-themes";
import {
  LIVE_BROADCASTS,
  NEWS_ARTICLES,
  NFHS_HIGHLIGHTS,
  PHOTO_GALLERIES,
  RESOURCES_LIST,
  SCHEDULE_EVENTS,
  SITE_META,
  SOCIAL_POSTS,
  SPORTS_PROGRAMS,
  STANDINGS_DATA,
  TEAM_STATS_DATA,
  type GalleryAlbum,
  type NewsArticle,
  type ScheduleEvent,
} from "@/lib/west-davidson-data";
import { DragonsLogo, SportIcon, TeamCrest } from "@/components/wd-icons";
import { PlatformIcon } from "@/components/west-davidson/platform-icons";
import "./sports-platform.css";

const STANDINGS_SPORTS = Object.keys(STANDINGS_DATA);

interface DropdownOption {
  value: string;
  label: string;
}

function FilterDropdown({
  id,
  ariaLabel,
  value,
  options,
  openId,
  setOpenId,
  onChange,
  variant = "dark",
  align = "left",
}: {
  id: string;
  ariaLabel: string;
  value: string;
  options: DropdownOption[];
  openId: string | null;
  setOpenId: (id: string | null) => void;
  onChange: (val: string) => void;
  variant?: "dark" | "light";
  align?: "left" | "right";
}) {
  const isOpen = openId === id;
  const activeLabel = options.find((o) => o.value === value)?.label ?? value;

  return (
    <div
      className={`wdp-dd ${variant === "light" ? "wdp-dd-light" : ""}`}
      data-dd-root="true"
    >
      <button
        type="button"
        className={`wdp-dd-trigger ${isOpen ? "is-open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => setOpenId(isOpen ? null : id)}
      >
        {variant === "light" && <span className="wdp-dd-dot" aria-hidden="true" />}
        <span>{activeLabel}</span>
        <PlatformIcon name="chevron-down" className="w-4 h-4 wdp-dd-chevron" />
      </button>

      {isOpen && (
        <div
          className={`wdp-dd-menu ${align === "right" ? "wdp-dd-menu-right" : ""}`}
          role="listbox"
          aria-label={ariaLabel}
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={selected}
                className={`wdp-dd-option ${selected ? "is-selected" : ""}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpenId(null);
                }}
              >
                <span>{opt.label}</span>
                {selected && <span className="wdp-dd-check" aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function downloadIcs(event: ScheduleEvent, schoolName: string) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//West Davidson Dragons Athletics//Schedule//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@westdavidsonhsathleticzone.com`,
    `DTSTART:${event.dateIso}`,
    `SUMMARY:${event.gender} ${event.level} ${event.sport}: ${schoolName} vs ${event.opponent}`,
    `LOCATION:${event.venue}`,
    `DESCRIPTION:${event.homeAway} game - ${schoolName} Athletics`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}-${event.sport.toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function WestDavidsonPage() {
  const [schoolId, setSchoolId] = useState("wd");
  const [colorMode, setColorMode] = useState<"light" | "dark">("light");
  const [megaOpen, setMegaOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Schedule filters
  const [sportFilter, setSportFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");
  const [venueFilter, setVenueFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Analytics selectors
  const [analyticsSport, setAnalyticsSport] = useState(STANDINGS_SPORTS[0]);

  // News filter & article modal
  const [sportsSeasonFilter, setSportsSeasonFilter] = useState<"All" | "Fall" | "Winter" | "Spring">("All");
  const [selectedHighlightIdx, setSelectedHighlightIdx] = useState(0);
  const [newsCategory, setNewsCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  // Gallery lightbox
  const [lightboxAlbum, setLightboxAlbum] = useState<GalleryAlbum | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  // Newsletter & Back to top
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  const activeSchool: SchoolTheme = useMemo(
    () => SCHOOL_THEMES.find((s) => s.id === schoolId) ?? SCHOOL_THEMES[0],
    [schoolId]
  );

  const themeStyle = useMemo(() => buildThemeStyle(activeSchool), [activeSchool]);

  const filteredEvents = useMemo(() => {
    return SCHEDULE_EVENTS.filter((ev) => {
      if (sportFilter !== "All" && ev.sport !== sportFilter) return false;
      if (genderFilter !== "All" && ev.gender !== genderFilter) return false;
      if (levelFilter !== "All" && ev.level !== levelFilter) return false;
      if (venueFilter !== "All" && ev.homeAway !== venueFilter) return false;
      if (statusFilter !== "All" && ev.status !== statusFilter) return false;
      return true;
    });
  }, [sportFilter, genderFilter, levelFilter, venueFilter, statusFilter]);

  const filteredSports = useMemo(() => {
    if (sportsSeasonFilter === "All") return SPORTS_PROGRAMS;
    return SPORTS_PROGRAMS.filter((s) => s.season === sportsSeasonFilter);
  }, [sportsSeasonFilter]);

  const activeHighlight = NFHS_HIGHLIGHTS[selectedHighlightIdx] ?? NFHS_HIGHLIGHTS[0];

  const filteredNews = useMemo(() => {
    if (newsCategory === "All") return NEWS_ARTICLES;
    return NEWS_ARTICLES.filter((n) => n.category === newsCategory);
  }, [newsCategory]);

  const standingsRows = STANDINGS_DATA[analyticsSport] ?? STANDINGS_DATA[STANDINGS_SPORTS[0]];
  const statsItems = TEAM_STATS_DATA[analyticsSport] ?? TEAM_STATS_DATA[STANDINGS_SPORTS[0]];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; type: string; href: string }[] = [];
    SPORTS_PROGRAMS.forEach((s) => {
      if (s.name.toLowerCase().includes(q)) {
        results.push({ label: s.name, type: "Sport", href: "#sports" });
      }
    });
    NEWS_ARTICLES.forEach((n) => {
      if (n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)) {
        results.push({ label: n.title, type: "News", href: "#news" });
      }
    });
    SCHEDULE_EVENTS.forEach((e) => {
      if (
        e.opponent.toLowerCase().includes(q) ||
        e.sport.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q)
      ) {
        results.push({
          label: `${e.sport} vs. ${e.opponent} (${e.dateLabel})`,
          type: "Schedule",
          href: "#schedule",
        });
      }
    });
    return results.slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-dd-root="true"]')) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMegaOpen(false);
        setSearchOpen(false);
        setActiveArticle(null);
        setLightboxAlbum(null);
      }
      if (lightboxAlbum) {
        if (e.key === "ArrowRight") {
          setLightboxIdx((p) => (p + 1) % lightboxAlbum.photos.length);
        }
        if (e.key === "ArrowLeft") {
          setLightboxIdx((p) => (p - 1 + lightboxAlbum.photos.length) % lightboxAlbum.photos.length);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxAlbum]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="wdp-root" data-theme={colorMode} style={themeStyle}>
      <a href="#main-content" className="wdp-skip">
        Skip to main content
      </a>

      {/* ==================== 1. STICKY HEADER + OVERLAPPING ZONE BAR ==================== */}
      <div className="wdp-header-shell" id="top">
        <header className="wdp-header">
          <div className="wdp-header-wedge" aria-hidden="true" />
          <div className="wdp-container wdp-header-inner">
            <Link href="/" className="wdp-brand" aria-label={`${activeSchool.name} Athletics Home`}>
              {activeSchool.crest === "wd" ? (
                <img
                  src="/images/wd-dragons-logo.webp"
                  alt={`${activeSchool.name} Dragons`}
                  className="wdp-brand-crest wdp-logo-img"
                />
              ) : (
                <TeamCrest code={activeSchool.crest} className="wdp-brand-crest" />
              )}
              <div>
                <span className="wdp-brand-title">{activeSchool.shortName}</span>
                <span className="wdp-brand-sub">Athletics</span>
              </div>
            </Link>

            <nav className="wdp-nav" aria-label="Primary Navigation">
              <div
                className="wdp-nav-item"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  type="button"
                  className="wdp-nav-link"
                  aria-expanded={megaOpen}
                  onClick={() => setMegaOpen((p) => !p)}
                >
                  Sports <PlatformIcon name="chevron-down" className="w-4 h-4" />
                </button>
                {megaOpen && (
                  <div className="wdp-megamenu" role="menu" aria-label="Sports directory menu">
                    {SPORTS_PROGRAMS.map((sport) => (
                      <a
                        key={sport.id}
                        href="#sports"
                        role="menuitem"
                        onClick={() => setMegaOpen(false)}
                      >
                        <span>{sport.name}</span>
                        <small style={{ color: "var(--text-secondary)" }}>{sport.season}</small>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a href="#schedule" className="wdp-nav-link">Schedule</a>
              <a href="#news" className="wdp-nav-link">News</a>

              <div
                className="wdp-nav-item"
                onMouseEnter={() => setMoreOpen(true)}
                onMouseLeave={() => setMoreOpen(false)}
              >
                <button
                  type="button"
                  className="wdp-nav-link"
                  aria-expanded={moreOpen}
                  onClick={() => setMoreOpen((p) => !p)}
                >
                  More <PlatformIcon name="chevron-down" className="w-4 h-4" />
                </button>
                {moreOpen && (
                  <div className="wdp-megamenu wdp-megamenu-sm" role="menu" aria-label="More links menu">
                    <a href="#ticker" role="menuitem" onClick={() => setMoreOpen(false)}>Scores &amp; Results</a>
                    <a href="#standings" role="menuitem" onClick={() => setMoreOpen(false)}>Standings &amp; Stats</a>
                    <a href="#highlights" role="menuitem" onClick={() => setMoreOpen(false)}>NFHS Highlights</a>
                    <a href="#galleries" role="menuitem" onClick={() => setMoreOpen(false)}>Photo Galleries</a>
                    <a href="#resources" role="menuitem" onClick={() => setMoreOpen(false)}>Resources &amp; DragonFly</a>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setColorMode((m) => (m === "light" ? "dark" : "light"));
                        setMoreOpen(false);
                      }}
                    >
                      <span>{colorMode === "light" ? "Dark Mode" : "Light Mode"}</span>
                      <PlatformIcon name={colorMode === "light" ? "moon" : "sun"} className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </nav>

            <div className="wdp-header-actions">
              <button
                type="button"
                className="wdp-icon-btn"
                aria-label="Global search"
                onClick={() => setSearchOpen((p) => !p)}
              >
                <PlatformIcon name="search" className="w-4 h-4" />
              </button>
              <a href="#schedule" className="wdp-nav-tickets">
                <PlatformIcon name="ticket" className="w-4 h-4" />
                Tickets
              </a>
              <a
                href={SITE_META.nfhsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wdp-nav-watch"
              >
                <span className="wdp-watch-circle" aria-hidden="true">
                  <PlatformIcon name="play" className="w-3 h-3" />
                </span>
                Watch
              </a>
              <button
                type="button"
                className="wdp-icon-btn wdp-mobile-menu-btn"
                aria-label="Toggle mobile menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((p) => !p)}
              >
                <PlatformIcon name={mobileMenuOpen ? "x" : "menu"} className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Search Drawer */}
          {searchOpen && (
            <div style={{ background: "var(--primary-darker)", borderTop: "1px solid var(--border-dark)", padding: "12px 0", position: "relative", zIndex: 110 }}>
              <div className="wdp-container">
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="search"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search sports, schedules, opponents, or news..."
                    aria-label="Search athletics platform"
                    style={{
                      flex: 1,
                      height: 44,
                      borderRadius: 8,
                      border: "1px solid var(--border-dark)",
                      background: "rgba(255,255,255,0.1)",
                      color: "#FFFFFF",
                      padding: "0 14px",
                      fontSize: 14,
                    }}
                  />
                  <button type="button" className="wdp-btn wdp-btn-outline-light" onClick={() => setSearchOpen(false)}>
                    Close
                  </button>
                </div>
                {searchQuery.trim() && (
                  <div style={{ marginTop: 10, display: "grid", gap: 6 }}>
                    {searchResults.length > 0 ? (
                      searchResults.map((res, idx) => (
                        <a
                          key={`${res.type}-${idx}`}
                          href={res.href}
                          onClick={() => setSearchOpen(false)}
                          style={{
                            padding: "8px 12px",
                            background: "rgba(255,255,255,0.08)",
                            borderRadius: 6,
                            color: "#FFFFFF",
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 13,
                          }}
                        >
                          <span>{res.label}</span>
                          <span style={{ color: "var(--accent)", fontWeight: 700 }}>{res.type}</span>
                        </a>
                      ))
                    ) : (
                      <p style={{ color: "#CBD5E1", fontSize: 13, margin: "4px 0" }}>
                        No results matched &ldquo;{searchQuery}&rdquo;.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile menu"
              style={{
                background: "var(--primary-deep)",
                padding: "14px 16px",
                display: "grid",
                gap: 8,
                borderTop: "1px solid var(--border-dark)",
              }}
            >
              {[
                ["Home", "#top"],
                ["Schedules & Games", "#schedule"],
                ["Standings & Stats", "#standings"],
                ["Explore Sports", "#sports"],
                ["Highlights & Video", "#highlights"],
                ["Dragons News", "#news"],
                ["Photo Galleries", "#galleries"],
                ["Resources & DragonFly", "#resources"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="wdp-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
        </header>

        {/* Overlapping Angled District School Switcher Bar */}
        <div className="wdp-zone-overlap-wrap" role="region" aria-label="Davidson Athletic Zone school selector">
          <div className="wdp-zone-overlap-inner">
            <div className="wdp-zone-bar">
              <span className="wdp-zone-label">
                Davidson Athletic Zone
                <PlatformIcon name="chevron-down" className="w-3.5 h-3.5" />
              </span>
              <div className="wdp-zone-list">
                {SCHOOL_THEMES.filter((s) => s.id !== schoolId).map((school) => (
                  <button
                    key={school.id}
                    type="button"
                    title={`Switch to ${school.name}`}
                    aria-label={school.name}
                    onClick={() => setSchoolId(school.id)}
                    className="wdp-zone-crest-btn"
                  >
                    <TeamCrest code={school.crest} className="w-7 h-7" />
                  </button>
                ))}
                <button
                  type="button"
                  title={activeSchool.name}
                  aria-pressed="true"
                  className="wdp-zone-crest-btn active"
                >
                  <TeamCrest code={activeSchool.crest} className="w-8 h-8" />
                </button>
              </div>
              <span className="wdp-zone-active-name">{activeSchool.name}</span>
            </div>
          </div>
        </div>
      </div>

      <main id="main-content">
        {/* ==================== 4. HERO SECTION ==================== */}
        <section className="wdp-hero">
          <div className="wdp-hero-crowd" aria-hidden="true" />
          <div className="wdp-hero-art" aria-hidden="true">
            <img src="/images/wd-dragon-hero.jpg" alt="" />
          </div>

          <div className="wdp-container">
            <div className="wdp-hero-content">
              <div className="wdp-hero-lockup">
                <div className="wdp-hero-kicker">{activeSchool.shortName}</div>
                <h1 className="wdp-hero-title">
                  {activeSchool.mascot}
                </h1>
                <span className="wdp-hero-accent">Athletics</span>
                <svg
                  className="wdp-hero-swoosh-svg"
                  viewBox="0 0 380 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 30C96 14 218 2 332 7C342 8 348 11 344 16C340 21 324 30 306 37C318 28 328 20 326 16C324 12 310 11 286 12C195 16 98 24 16 33C8 34 4 31 10 30Z"
                    fill="url(#wdSwooshGrad)"
                  />
                  <defs>
                    <linearGradient id="wdSwooshGrad" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#007C43" />
                      <stop offset="0.6" stopColor="#00C46B" />
                      <stop offset="1" stopColor="#19A65B" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <p className="wdp-hero-tagline" aria-label="Games, Highlights, News, Photos">
                <span>Games</span>
                <em className="wdp-slash-gold">/</em>
                <span>Highlights</span>
                <em className="wdp-slash-green">/</em>
                <span>News</span>
                <em className="wdp-slash-gold">/</em>
                <span>Photos</span>
              </p>
            </div>

            {/* ==================== 5. SUBTLE CORNER WEST BADGE ==================== */}
            <div className="wdp-hero-cards wdp-hero-cards-single">
              <a href="#news" className="wdp-west-pill">
                <img
                  src="/images/wd-west-collage-real.jpg"
                  alt="West Davidson Athletics photo collage"
                  className="wdp-west-pill-thumb"
                />
                <div className="wdp-west-pill-copy">
                  <strong>Dragons Updates</strong>
                  <span>Latest news &amp; recaps →</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* ==================== 6. SPONSORSHIP BANNER (LEFT) + 3 QUICK CARDS (RIGHT) ==================== */}
        <div className="wdp-gbanner-wrap" id="sponsor-banner">
          <div className="wdp-container">
            <div className="wdp-strip-grid">
              <div className="wdp-strip-banner">
                <img
                  src="https://tpc.googlesyndication.com/simgad/14342815474118605233"
                  alt="District Athletics Sponsorship Banner"
                  className="wdp-gbanner-img"
                />
              </div>

              <div className="wdp-strip-cards" aria-label="Quick access links">
                <a
                  href={SITE_META.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wdp-strip-card"
                >
                  <span className="wdp-strip-icon">
                    <PlatformIcon name="store" className="w-4 h-4" />
                  </span>
                  <span>Online Spirit Store</span>
                </a>

                <a href="#resources" className="wdp-strip-card">
                  <span className="wdp-strip-icon">
                    <PlatformIcon name="directory" className="w-4 h-4" />
                  </span>
                  <span>Directory / Contacts</span>
                </a>

                <a
                  href={SITE_META.dragonflyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wdp-strip-card"
                >
                  <span className="wdp-strip-icon">
                    <PlatformIcon name="dragonfly" className="w-4 h-4" />
                  </span>
                  <span>DragonFly</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== 7. UPCOMING EVENTS & GAMES ==================== */}
        <section className="wdp-schedule-band" id="schedule">
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title" style={{ color: "#FFFFFF" }}>
                  <PlatformIcon name="calendar" className="w-7 h-7" />
                  Upcoming Events &amp; Games
                </h2>
                <p className="wdp-section-sub" style={{ color: "#D1FAE5" }}>
                  Filter by sport, gender, level, venue, or status. Sample entries are labeled as demo data.
                </p>
              </div>
              <a
                href={SITE_META.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wdp-btn wdp-btn-gold"
              >
                Full Schedule <PlatformIcon name="external" className="w-4 h-4" />
              </a>
            </div>

            <div className="wdp-filters" aria-label="Schedule filters">
              <FilterDropdown
                id="sport"
                ariaLabel="Filter by sport"
                value={sportFilter}
                openId={openDropdown}
                setOpenId={setOpenDropdown}
                onChange={setSportFilter}
                options={[
                  { value: "All", label: "All Sports" },
                  { value: "Basketball", label: "Basketball" },
                  { value: "Wrestling", label: "Wrestling" },
                ]}
              />
              <FilterDropdown
                id="gender"
                ariaLabel="Filter by gender"
                value={genderFilter}
                openId={openDropdown}
                setOpenId={setOpenDropdown}
                onChange={setGenderFilter}
                options={[
                  { value: "All", label: "Boys & Girls" },
                  { value: "Boys", label: "Boys" },
                  { value: "Girls", label: "Girls" },
                ]}
              />
              <FilterDropdown
                id="level"
                ariaLabel="Filter by level"
                value={levelFilter}
                openId={openDropdown}
                setOpenId={setOpenDropdown}
                onChange={setLevelFilter}
                options={[
                  { value: "All", label: "Varsity & JV" },
                  { value: "Varsity", label: "Varsity" },
                  { value: "JV", label: "Junior Varsity" },
                ]}
              />
              <FilterDropdown
                id="venue"
                ariaLabel="Filter home or away"
                value={venueFilter}
                openId={openDropdown}
                setOpenId={setOpenDropdown}
                onChange={setVenueFilter}
                options={[
                  { value: "All", label: "Home & Away" },
                  { value: "Home", label: "Home" },
                  { value: "Away", label: "Away" },
                ]}
              />
              <FilterDropdown
                id="status"
                ariaLabel="Filter status"
                value={statusFilter}
                openId={openDropdown}
                setOpenId={setOpenDropdown}
                onChange={setStatusFilter}
                options={[
                  { value: "All", label: "Upcoming & Completed" },
                  { value: "Upcoming", label: "Upcoming" },
                  { value: "Completed", label: "Completed" },
                ]}
              />
            </div>

            {filteredEvents.length > 0 ? (() => {
              const shouldMarquee = filteredEvents.length > 4;
              const items = shouldMarquee
                ? [...filteredEvents, ...filteredEvents]
                : filteredEvents;
              return (
              <div
                className={`wdp-timeline-viewport ${shouldMarquee ? "" : "is-static"}`}
                aria-label="Upcoming events timeline"
              >
                <div className={shouldMarquee ? "wdp-timeline-mask" : undefined}>
                <div
                  className={`wdp-timeline-track ${shouldMarquee ? "is-marquee" : "is-static"}`}
                >
                  {items.map((ev, idx) => {
                    const parts = ev.dateLabel.split(", ");
                    const weekday = parts[0] ?? "";
                    const [month = "", dayNum = ""] = (parts[1] ?? "").split(" ");
                    const isHome = ev.homeAway === "Home";
                    return (
                    <article
                      key={`${ev.id}-${idx}`}
                      className="wdp-tl-item"
                      aria-hidden={shouldMarquee && idx >= filteredEvents.length}
                    >
                      <div className="wdp-tl-num-row">
                        <span className={`wdp-tl-bigday ${isHome ? "is-home" : ""}`}>
                          {dayNum}
                        </span>
                        <div className="wdp-tl-num-meta">
                          <span className="wdp-tl-num-month">{weekday} {month}</span>
                          <span className={`wdp-tl-num-time ${isHome ? "is-home" : ""}`}>
                            {ev.time}
                          </span>
                        </div>
                      </div>
                      <div className="wdp-tl-spine-row" aria-hidden="true">
                        <span className={`wdp-tl-dot ${isHome ? "is-home" : ""}`} />
                      </div>

                      <div className={`wdp-tl-card wdp-tl-card-12 wdp-tl-wm ${isHome ? "is-home" : ""}`}>
                        <span className="wdp-wm-letter wdp-wm-left" aria-hidden="true">
                          {activeSchool.shortCode}
                        </span>
                        <span className="wdp-wm-letter wdp-wm-right" aria-hidden="true">
                          {ev.opponentLogo.toUpperCase()}
                        </span>

                        <div className="wdp-tl-card-head">
                          <span style={{ color: isHome ? "var(--primary)" : "var(--text-secondary)" }}>
                            {ev.status === "Completed" ? "Final" : ev.homeAway} · {ev.gender} {ev.level} {ev.sport}
                          </span>
                        </div>

                        <div className="wdp-matchup wdp-tl-wm-matchup">
                          <div className="wdp-match-team">
                            <TeamCrest code={activeSchool.crest} className="w-8 h-8" />
                            <span>{activeSchool.shortCode}</span>
                          </div>
                          <span className="wdp-tl-wm-slash" aria-hidden="true" />
                          <span className="wdp-tl-wm-vs">
                            {ev.status === "Completed" ? `${ev.homeScore}-${ev.awayScore}` : "VS"}
                          </span>
                          <div className="wdp-match-team">
                            <TeamCrest code={ev.opponentLogo} className="w-8 h-8" />
                            <span>{ev.opponent}</span>
                          </div>
                        </div>

                        <div className="wdp-event-meta">
                          {ev.venue}
                        </div>

                        <div className="wdp-event-footer">
                          <button
                            type="button"
                            className="wdp-btn wdp-btn-outline wdp-btn-sm wdp-btn-pill"
                            onClick={() => downloadIcs(ev, activeSchool.shortName)}
                          >
                            <PlatformIcon name="calendar" className="w-3.5 h-3.5" />
                            Calendar
                          </button>
                          {ev.ticketsAvailable ? (
                            <a
                              href={SITE_META.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="wdp-btn wdp-btn-primary wdp-btn-sm wdp-btn-pill"
                            >
                              Tickets
                            </a>
                          ) : (
                            <a
                              href={SITE_META.nfhsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="wdp-btn wdp-btn-gold wdp-btn-sm wdp-btn-pill"
                            >
                              Replay
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                    );
                  })}
                </div>
                </div>
              </div>
              );
            })() : (
              <div className="wdp-card" style={{ color: "var(--text-primary)", textAlign: "center" }}>
                <p style={{ margin: 0, fontWeight: 600 }}>No events match the selected filters.</p>
                <button
                  type="button"
                  className="wdp-btn wdp-btn-primary wdp-btn-sm"
                  style={{ marginTop: 12 }}
                  onClick={() => {
                    setSportFilter("All");
                    setGenderFilter("All");
                    setLevelFilter("All");
                    setVenueFilter("All");
                    setStatusFilter("All");
                  }}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ==================== 8. STANDINGS & TEAM STATS ==================== */}
        <section className="wdp-section" id="standings">
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title">
                  <PlatformIcon name="standings" className="w-7 h-7" />
                  Standings &amp; Team Statistics
                </h2>
                <p className="wdp-section-sub">
                  Conference snapshot (demo data shown until connected to live sports feed).
                </p>
              </div>
              <FilterDropdown
                id="standings-sport"
                ariaLabel="Select sport for standings and stats"
                value={analyticsSport}
                options={STANDINGS_SPORTS.map((s) => ({ value: s, label: s }))}
                openId={openDropdown}
                setOpenId={setOpenDropdown}
                onChange={setAnalyticsSport}
                variant="light"
                align="right"
              />
            </div>

            <div className="wdp-analytics-grid wdp-analytics-equal">
              <div className="wdp-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <h3 style={{ fontSize: 22 }}>Standings</h3>
                  <span className="wdp-badge wdp-badge-demo">Demo Data</span>
                </div>
                <div className="wdp-standings-list">
                  {standingsRows.map((row) => (
                    <div
                      key={row.team}
                      className={`wdp-standing-pill ${row.isCurrentSchool ? "is-active" : ""}`}
                    >
                      <div className="wdp-standing-left">
                        <span className={`wdp-rank-badge ${row.isCurrentSchool ? "is-active" : ""}`}>
                          {row.rank}
                        </span>
                        <TeamCrest code={row.logo} className="w-6 h-6" />
                        <span>{row.team}</span>
                      </div>
                      <div className="wdp-standing-right">
                        <span>{row.wins}–{row.losses}</span>
                        <span className="wdp-standing-pct">{row.pct}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="wdp-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <h3 style={{ fontSize: 22 }}>{activeSchool.mascot} vs. Conf Avg</h3>
                  <span className="wdp-legend-dot">
                    <span className="wdp-dot-swatch" />
                    {activeSchool.shortCode}
                  </span>
                </div>
                <div className="wdp-comp-list">
                  {statsItems.map((stat) => (
                    <div key={stat.id} className="wdp-comp-item">
                      <div className="wdp-comp-head">
                        <span>{stat.label}</span>
                        <span>
                          <strong style={{ color: "var(--primary)" }}>{stat.value}</strong>{" "}
                          <small style={{ color: "var(--text-secondary)", fontWeight: 500 }}>
                            vs {stat.confAvg}
                          </small>
                        </span>
                      </div>
                      <div className="wdp-comp-track">
                        <div
                          className={`wdp-comp-fill ${stat.isAccent ? "is-accent" : ""}`}
                          style={{ width: `${stat.barPct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 9. EXPLORE SPORTS (SEASON TABS + PILLS) ==================== */}
        <section className="wdp-section" id="sports" style={{ paddingTop: 0 }}>
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title">Explore Sports</h2>
                <p className="wdp-section-sub">
                  Filter by season to jump straight to {activeSchool.shortName} schedules &amp; rosters.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }} role="tablist" aria-label="Filter sports by season">
                {(["All", "Fall", "Winter", "Spring"] as const).map((season) => (
                  <button
                    key={season}
                    type="button"
                    role="tab"
                    aria-selected={sportsSeasonFilter === season}
                    className={`wdp-btn wdp-btn-sm ${sportsSeasonFilter === season ? "wdp-btn-primary" : "wdp-btn-outline"}`}
                    onClick={() => setSportsSeasonFilter(season)}
                  >
                    {season}
                  </button>
                ))}
              </div>
            </div>
            <div className="wdp-sports-pills-grid">
              {filteredSports.map((sport) => (
                <a
                  key={sport.id}
                  href={SITE_META.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wdp-sport-pill"
                >
                  <div className="wdp-sport-pill-left">
                    <div className="wdp-sport-pill-icon">
                      <SportIcon
                        name={
                          ["basketball", "football", "soccer", "volleyball", "baseball", "softball", "track"].includes(sport.icon)
                            ? (sport.icon as "basketball" | "football" | "soccer" | "volleyball" | "baseball" | "softball" | "track")
                            : "more"
                        }
                        className="w-5 h-5"
                      />
                    </div>
                    <div className="wdp-sport-pill-text">
                      <strong>{sport.name}</strong>
                      <small>{sport.season}</small>
                    </div>
                  </div>
                  <PlatformIcon name="arrow-right" className="w-4 h-4 wdp-sport-pill-arrow" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 10. NFHS HIGHLIGHTS & LIVE ==================== */}
        <section className="wdp-section" id="highlights" style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)" }}>
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title">
                  <PlatformIcon name="shield" className="w-7 h-7" />
                  NFHS Network Highlights
                </h2>
                <p className="wdp-section-sub">Game recaps, big plays, and on-demand replays.</p>
              </div>
              <a
                href={SITE_META.nfhsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wdp-btn wdp-btn-primary"
              >
                See All on NFHS <PlatformIcon name="external" className="w-4 h-4" />
              </a>
            </div>

            <div className="wdp-theater-grid">
              {/* Left: Big 16:9 Featured Theater Player */}
              <a
                href={activeHighlight.url}
                target="_blank"
                rel="noopener noreferrer"
                className="wdp-theater-main wdp-video-card wdp-video-overlay-card"
              >
                <img src={activeHighlight.thumbnail} alt={activeHighlight.title} />
                <div className="wdp-video-scrim" aria-hidden="true" />
                <span className="wdp-video-tag">{activeHighlight.sport}</span>
                <span className="wdp-play-fab" aria-hidden="true">
                  <PlatformIcon name="play" className="w-4 h-4" />
                </span>
                <div className="wdp-video-overlay-body wdp-theater-body">
                  <small>{activeHighlight.date} · {activeHighlight.duration}</small>
                  <h3>{activeHighlight.title}</h3>
                  <span>{activeHighlight.teams} · Watch on NFHS →</span>
                </div>
              </a>

              {/* Right: Interactive Up Next Playlist */}
              <div className="wdp-playlist" role="listbox" aria-label="Select highlight video">
                {NFHS_HIGHLIGHTS.map((vid, idx) => {
                  const isActive = idx === selectedHighlightIdx;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`wdp-playlist-item ${isActive ? "is-active" : ""}`}
                      onClick={() => setSelectedHighlightIdx(idx)}
                    >
                      <img src={vid.thumbnail} alt="" className="wdp-playlist-thumb" loading="lazy" />
                      <div className="wdp-playlist-meta">
                        <small>{vid.sport} · {vid.duration}</small>
                        <strong>{vid.title}</strong>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Catch the Dragons in Action — Option 7B Live Strip + Cards */}
            <div style={{ marginTop: 36 }}>
              <div className="wdp-section-head" style={{ marginBottom: 14 }}>
                <div>
                  <h3 style={{ fontSize: 28, fontStyle: "italic" }}>
                    Catch the {activeSchool.mascot} in Action
                  </h3>
                  <p className="wdp-section-sub">Live streams, upcoming broadcasts, and game replays.</p>
                </div>
              </div>

              {(() => {
                const liveStream = LIVE_BROADCASTS.find((b) => b.status === "LIVE") ?? LIVE_BROADCASTS[0];
                const secondaryStreams = LIVE_BROADCASTS.filter((b) => b.id !== liveStream.id);
                return (
                  <div className="wdp-live-strip-shell">
                    <div className="wdp-live-strip-hero">
                      <img src="/images/wd-court-highlights.jpg" alt="" aria-hidden="true" className="wdp-live-strip-bg" />
                      <div className="wdp-live-strip-scrim" aria-hidden="true" />
                      <div className="wdp-live-strip-info">
                        <span className="wdp-badge wdp-badge-live">
                          <span className="wdp-live-dot" />
                          {liveStream.status} · {liveStream.date}
                        </span>
                        <h4>
                          {liveStream.title}
                        </h4>
                        <p>{liveStream.sport} · {liveStream.venue}</p>
                      </div>
                      <a
                        href={liveStream.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wdp-btn wdp-btn-gold"
                        style={{ position: "relative", zIndex: 2 }}
                      >
                        <PlatformIcon name="play" className="w-4 h-4" />
                        {liveStream.ctaLabel}
                      </a>
                    </div>

                    <div className="wdp-live-strip-sub">
                      {secondaryStreams.map((b) => (
                        <article key={b.id} className="wdp-live-sub-card">
                          <div className="wdp-live-sub-meta">
                            <span className={b.status === "UPCOMING" ? "is-up" : "is-rep"}>
                              {b.status} · {b.date}
                            </span>
                            <strong>{b.title}</strong>
                            <small>{b.sport} · {b.venue}</small>
                          </div>
                          <a
                            href={b.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`wdp-btn wdp-btn-sm ${b.status === "UPCOMING" ? "wdp-btn-outline" : "wdp-btn-primary"}`}
                          >
                            {b.ctaLabel}
                          </a>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </section>

        {/* ==================== 11. DRAGONS NEWS ==================== */}
        <section className="wdp-section" id="news">
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title">
                  <PlatformIcon name="newspaper" className="w-7 h-7" />
                  {activeSchool.mascot} News
                </h2>
                <p className="wdp-section-sub">Announcements, conference honors, and game recaps.</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["All", "Awards", "Scores", "Announcements"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`wdp-btn wdp-btn-sm ${newsCategory === cat ? "wdp-btn-primary" : "wdp-btn-outline"}`}
                    onClick={() => setNewsCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="wdp-news-grid">
              {filteredNews.map((article) => (
                <article key={article.id} className="wdp-news-card">
                  <div className="wdp-news-thumb">
                    {article.isLogo ? (
                      <DragonsLogo className="w-20 h-20" />
                    ) : (
                      <img src={article.image} alt={article.title} loading="lazy" />
                    )}
                  </div>
                  <div className="wdp-news-body">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 2 }}>
                      <span className="wdp-badge wdp-badge-primary">{article.category}</span>
                      <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{article.date}</span>
                    </div>
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                    <button
                      type="button"
                      className="wdp-btn wdp-btn-outline wdp-btn-sm"
                      style={{ marginTop: "auto", alignSelf: "flex-start", position: "relative", zIndex: 2 }}
                      onClick={() => setActiveArticle(article)}
                    >
                      Read More <PlatformIcon name="arrow-right" className="w-3.5 h-3.5" />
                    </button>
                    <div className="wdp-news-slash" aria-hidden="true">
                      <span className="wdp-slash-thin-green" />
                      <span className="wdp-slash-micro-gold" />
                    </div>
                    <div className="wdp-news-speedbar" aria-hidden="true" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 12. PHOTO GALLERIES ==================== */}
        <section className="wdp-galleries-band" id="galleries">
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title" style={{ color: "#FFFFFF" }}>
                  <PlatformIcon name="camera" className="w-7 h-7" />
                  Latest Photo Galleries
                </h2>
                <p className="wdp-section-sub" style={{ color: "#D1FAE5" }}>
                  Click any album to open the accessible photo lightbox.
                </p>
              </div>
              <a
                href={SITE_META.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wdp-btn wdp-btn-gold"
              >
                View All Photos
              </a>
            </div>

            <div className="wdp-galleries-grid">
              {PHOTO_GALLERIES.map((gal) => {
                const backLayer1 = gal.photos[1]?.src ?? gal.cover;
                const backLayer2 = gal.photos[2]?.src ?? gal.cover;
                return (
                  <button
                    key={gal.id}
                    type="button"
                    className="wdp-gallery-deck"
                    onClick={() => {
                      setLightboxAlbum(gal);
                      setLightboxIdx(0);
                    }}
                  >
                    <span className="wdp-deck-layer wdp-deck-back-2" aria-hidden="true">
                      <img src={backLayer2} alt="" loading="lazy" />
                    </span>
                    <span className="wdp-deck-layer wdp-deck-back-1" aria-hidden="true">
                      <img src={backLayer1} alt="" loading="lazy" />
                    </span>
                    <span className="wdp-deck-front">
                      <img src={gal.cover} alt={gal.title} loading="lazy" />
                      <span className="wdp-deck-overlay">
                        <span className="wdp-deck-pill">{gal.photoCount} Photos</span>
                        <span className="wdp-deck-meta">
                          <small>{gal.date}</small>
                          <h3>{gal.title}</h3>
                          <span className="wdp-deck-cta">View Gallery →</span>
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== 13. PARENT & STUDENT RESOURCES ==================== */}
        <section className="wdp-section" id="resources">
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title">Parent &amp; Student Resources</h2>
                <p className="wdp-section-sub">
                  Verified registration links, DragonFly compliance, handbooks, and booster info.
                </p>
              </div>
            </div>
            <div className="wdp-resources-grid">
              {RESOURCES_LIST.map((res, idx) => (
                <a
                  key={res.id}
                  href={res.href}
                  target={res.external ? "_blank" : undefined}
                  rel={res.external ? "noopener noreferrer" : undefined}
                  className="wdp-resource-pill"
                >
                  <span className="wdp-resource-badge">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="wdp-resource-text">
                    <h3>{res.title}</h3>
                    <p>{res.description}</p>
                  </div>
                  <span className="wdp-resource-arr" aria-hidden="true">
                    {res.external ? "↗" : "→"}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 14. FOLLOW THE DRAGONS ==================== */}
        <section className="wdp-section" id="social" style={{ paddingTop: 0 }}>
          <div className="wdp-container">
            <div className="wdp-section-head">
              <div>
                <h2 className="wdp-section-title">
                  <PlatformIcon name="instagram" className="w-7 h-7" />
                  Follow the {activeSchool.mascot}
                </h2>
                <p className="wdp-section-sub">
                  <strong>{activeSchool.instagramHandle}</strong> · {SITE_META.instagramMeta}
                </p>
              </div>
              <a
                href={`https://www.instagram.com/${activeSchool.instagramHandle.replace("@", "")}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="wdp-btn wdp-btn-outline"
              >
                <PlatformIcon name="instagram" className="w-4 h-4" />
                Follow on Instagram
              </a>
            </div>
            <div className="wdp-social-arc">
              {SOCIAL_POSTS.map((post) => (
                <a
                  key={post.id}
                  href="https://www.instagram.com/thedragonsclubwd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wdp-arc-card"
                  title={`${post.caption} (${post.date})`}
                >
                  <img src={post.image} alt={post.alt} loading="lazy" />
                  <span className="wdp-arc-overlay">
                    <span className="wdp-arc-date">{post.date}</span>
                    <span className="wdp-arc-cap">{post.caption}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 15. FOOTER ==================== */}
      <footer className="wdp-footer" id="footer">
        {/* Top Dark Newsletter Band */}
        <div className="wdp-footer-nl">
          <div className="wdp-container wdp-footer-nl-grid">
            <div className="wdp-footer-nl-copy">
              <span className="wdp-footer-nl-eyebrow">
                The {activeSchool.mascot} Newsletter
              </span>
              <h2 className="wdp-footer-nl-title">
                NEVER MISS <span>A GAME.</span>
              </h2>
              <p>
                Scores, schedule changes, ticket releases and {activeSchool.mascot.toLowerCase()} stories, delivered to your inbox every week of the season.
              </p>
            </div>

            <div className="wdp-footer-nl-box">
              <label htmlFor="wdp-nl-email" className="wdp-footer-nl-label">
                Email Address
              </label>
              <form className="wdp-newsletter" onSubmit={handleSubscribe}>
                <input
                  id="wdp-nl-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="you@example.com"
                  aria-label="Newsletter email address"
                />
                <button type="submit" className="wdp-footer-sub-btn">
                  SUBSCRIBE
                </button>
              </form>
              <div className="wdp-footer-nl-tags" aria-hidden="true">
                <span className="is-active">Game Day</span>
                <span className="is-active">Scores</span>
                <span>Spirit Deals</span>
              </div>
              <p className="wdp-footer-nl-note">
                {subscribed
                  ? `Thanks! Demo subscription recorded for ${activeSchool.shortName} Athletics.`
                  : "One email a week. Unsubscribe any time."}
              </p>
            </div>
          </div>
        </div>

        {/* Sweeping Curved Wave + Main Emerald Footer */}
        <div className="wdp-footer-main">
          <svg
            className="wdp-footer-wave"
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,44 C420,136 980,118 1440,0 L1440,130 L0,130 Z" fill="#006938" />
          </svg>

          <div className="wdp-footer-medallion" aria-hidden="true">
            {activeSchool.crest === "wd" ? (
              <img src="/images/wd-dragons-logo.webp" alt="" className="wdp-logo-img" />
            ) : (
              <TeamCrest code={activeSchool.crest} className="w-9 h-9" />
            )}
          </div>

          <div className="wdp-container">
            <div className="wdp-footer-grid">
              <div>
                <Link href="/" className="wdp-brand" style={{ marginBottom: 12 }}>
                  {activeSchool.crest === "wd" ? (
                    <img
                      src="/images/wd-dragons-logo.webp"
                      alt={`${activeSchool.name} Dragons`}
                      className="w-12 h-12 wdp-logo-img"
                    />
                  ) : (
                    <TeamCrest code={activeSchool.crest} className="w-11 h-11" />
                  )}
                  <div>
                    <span className="wdp-brand-title">{activeSchool.shortName}</span>
                    <span className="wdp-brand-sub">Athletics</span>
                  </div>
                </Link>
                <p className="wdp-footer-loc">
                  <PlatformIcon name="map-pin" className="w-4 h-4 shrink-0" />
                  {activeSchool.location} · {SITE_META.conference}
                </p>
              </div>

              <div>
                <h4>Team</h4>
                <ul>
                  <li><a href="#schedule">Schedules &amp; Games</a></li>
                  <li><a href="#ticker">Scores &amp; Results</a></li>
                  <li><a href="#standings">Standings</a></li>
                  <li><a href="#sports">Explore Sports</a></li>
                </ul>
              </div>

              <div>
                <h4>Fans</h4>
                <ul>
                  <li><a href={SITE_META.officialUrl} target="_blank" rel="noopener noreferrer">Buy Tickets</a></li>
                  <li><a href={SITE_META.nfhsUrl} target="_blank" rel="noopener noreferrer">Watch Live</a></li>
                  <li><a href="#galleries">Photo Galleries</a></li>
                  <li><a href={SITE_META.officialUrl} target="_blank" rel="noopener noreferrer">Spirit Store</a></li>
                </ul>
              </div>

              <div>
                <h4>Connect</h4>
                <ul>
                  <li>
                    <a
                      href={`https://www.instagram.com/${activeSchool.instagramHandle.replace("@", "")}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </li>
                  <li><a href={SITE_META.dragonflyUrl} target="_blank" rel="noopener noreferrer">DragonFly</a></li>
                  <li><a href="#resources">Coach Directory</a></li>
                  <li><a href="#news">News Archive</a></li>
                </ul>
              </div>
            </div>

            <div className="wdp-footer-partners">
              <div className="wdp-footer-sponsors">
                <span className="wdp-footer-box-label">— Official Partners</span>
                <div className="wdp-footer-sponsor-row">
                  <div>
                    <strong>Dragons Booster</strong>
                    <span>Club</span>
                  </div>
                  <div>
                    <strong>DragonFly</strong>
                    <span>Compliance</span>
                  </div>
                  <div>
                    <strong>Central Carolina</strong>
                    <span>Athletic Conf.</span>
                  </div>
                  <div>
                    <strong>{activeSchool.shortName}</strong>
                    <span>Community</span>
                  </div>
                </div>
              </div>

              <a
                href={SITE_META.nfhsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wdp-footer-powered"
              >
                <div>
                  <span className="wdp-footer-box-label">— Powered By</span>
                  <div className="wdp-footer-powered-brand">
                    <span className="wdp-footer-play-icon" aria-hidden="true">▶</span>
                    <strong>NFHS NETWORK</strong>
                  </div>
                  <span className="wdp-footer-powered-sub">Live Streaming &amp; Media Platform</span>
                </div>
              </a>
            </div>

            <div className="wdp-footer-bottom">
              <span>© 2026 {activeSchool.name} Athletics. All rights reserved.</span>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <a href="#resources">Privacy</a>
                <a href="#resources">Terms</a>
                <a href="#resources">Accessibility</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================== ARTICLE MODAL ==================== */}
      {activeArticle && (
        <div
          className="wdp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div className="wdp-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="wdp-btn wdp-btn-outline wdp-btn-sm"
              style={{ float: "right" }}
              onClick={() => setActiveArticle(null)}
            >
              Close
            </button>
            <span className="wdp-badge wdp-badge-primary">{activeArticle.category}</span>
            <h2 id="article-modal-title" style={{ fontSize: 32, marginTop: 10 }}>
              {activeArticle.title}
            </h2>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "6px 0 16px" }}>
              {activeArticle.date}
            </p>
            {!activeArticle.isLogo && (
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                style={{ width: "100%", borderRadius: 12, marginBottom: 16, aspectRatio: "16/9", objectFit: "cover" }}
              />
            )}
            <p style={{ fontSize: 15, lineHeight: 1.65 }}>{activeArticle.body}</p>
          </div>
        </div>
      )}

      {/* ==================== PHOTO LIGHTBOX ==================== */}
      {lightboxAlbum && (
        <div
          className="wdp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxAlbum.title} photo lightbox`}
          onClick={() => setLightboxAlbum(null)}
        >
          <div className="wdp-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h3 style={{ fontSize: 24 }}>{lightboxAlbum.title}</h3>
              <button
                type="button"
                className="wdp-btn wdp-btn-outline wdp-btn-sm"
                onClick={() => setLightboxAlbum(null)}
              >
                Close
              </button>
            </div>
            <img
              src={lightboxAlbum.photos[lightboxIdx].src}
              alt={lightboxAlbum.photos[lightboxIdx].alt}
              className="wdp-lightbox-img"
            />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, gap: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>
                {lightboxAlbum.photos[lightboxIdx].caption} ({lightboxIdx + 1}/{lightboxAlbum.photos.length})
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="wdp-btn wdp-btn-outline wdp-btn-sm"
                  onClick={() =>
                    setLightboxIdx((p) => (p - 1 + lightboxAlbum.photos.length) % lightboxAlbum.photos.length)
                  }
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="wdp-btn wdp-btn-primary wdp-btn-sm"
                  onClick={() => setLightboxIdx((p) => (p + 1) % lightboxAlbum.photos.length)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== BACK TO TOP ==================== */}
      {showBackTop && (
        <button
          type="button"
          className="wdp-back-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <PlatformIcon name="arrow-up" className="w-5 h-5" />
        </button>
      )}

      {/* ==================== MOBILE BOTTOM NAV ==================== */}
      <nav className="wdp-mobile-nav" aria-label="Mobile bottom navigation">
        <a href="#top"><PlatformIcon name="home" className="w-5 h-5" />Home</a>
        <a href="#schedule"><PlatformIcon name="calendar" className="w-5 h-5" />Games</a>
        <a href="#ticker"><PlatformIcon name="standings" className="w-5 h-5" />Scores</a>
        <a href="#highlights"><PlatformIcon name="video" className="w-5 h-5" />Watch</a>
        <a href="#resources"><PlatformIcon name="menu" className="w-5 h-5" />More</a>
      </nav>
    </div>
  );
}
