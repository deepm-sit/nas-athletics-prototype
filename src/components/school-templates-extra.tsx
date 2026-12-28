"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  sports,
  type NewsArticle,
  type SchoolConfig,
  type SportEvent,
} from "@/lib/data";
import { getSchoolMediaSet, TeamCrest } from "@/components/athletics-brand";
import { SchoolGalleryCards } from "@/components/photo-gallery-lightbox";
import { SchoolFooter } from "@/components/chrome";
import {
  SchoolPartnerAdBanner,
  SchoolSponsorsAndSocialBlock,
  SchoolTicketModal,
  SchoolVideosBlock,
} from "@/components/template-shared-blocks";

interface ExtraProps {
  school: SchoolConfig;
  districtName: string;
  events: SportEvent[];
  news: NewsArticle[];
}

/* ============================================================================
   03 · URBAN STREET SPORT (Funky Display, Offset Hard Shadows, Sticker Tags)
   ============================================================================ */
export function SchoolStreetTemplate({ school, events, news }: ExtraProps) {
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;

  return (
    <div className="tpl-st-urban-wrap">
      <header className="tpl-ur-header">
        <div className="container tpl-ur-header-inner">
          <Link href="/school" className="tpl-ur-brand">
            <TeamCrest school={school} compact />
            <span>{school.shortName.toUpperCase()}</span>
          </Link>
          <nav aria-label="Street sport navigation">
            <a href="#schedule">GAMES</a>
            <a href="#watch">REELS</a>
            <a href="#news">DROP</a>
            <a href="#gallery">ZINE</a>
            <a href="#sports">ROSTER</a>
          </nav>
          <button
            type="button"
            className="tpl-ur-btn"
            onClick={() => setTicketEvent(events[0])}
          >
            GET PASS ↗
          </button>
        </div>
      </header>

      <section className="tpl-ur-hero">
        <div className="container tpl-ur-hero-grid">
          <div className="tpl-ur-hero-copy">
            <span className="tpl-ur-sticker">ALL GAS · NO BRAKES · {school.city.toUpperCase()}</span>
            <h1>
              {mascotLabel.toUpperCase()}
              <br />
              <span>STREET</span> CLUB.
            </h1>
            <p>
              Raw energy from {school.name}. Live varsity schedules, hype reels, scores, and campus culture.
            </p>
            <div className="tpl-ur-actions">
              <a className="tpl-ur-btn" href="#schedule">UPCOMING GAMES →</a>
              <a className="tpl-ur-btn-outline" href="#gallery">PHOTO ZINE</a>
            </div>
          </div>
          <div className="tpl-ur-hero-stack">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.heroBackdrop} alt={school.name} />
            <div className="tpl-ur-float-tag">
              <strong>{sports.length}</strong>
              <span>VARSITY TEAMS</span>
            </div>
          </div>
        </div>
      </section>

      <SchoolPartnerAdBanner school={school} image={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} />

      <section id="schedule" className="tpl-ed-section">
        <div className="container">
          <div className="tpl-ur-sec-head">
            <h2>NEXT UP ON THE SCHEDULE</h2>
          </div>
          <div className="district-events-grid">
            {events.slice(0, 6).map((evt) => (
              <article className="tpl-ur-card" key={evt.id}>
                <div className="district-event-meta"><span>{evt.sport}</span><span>{evt.date} · {evt.time}</span></div>
                <h3>{school.shortName} {evt.home ? "VS" : "AT"} {evt.opponent}</h3>
                <p>{evt.venue}</p>
                {evt.status === "final" ? (
                  <strong className="district-score-badge">FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</strong>
                ) : (
                  <button type="button" className="tpl-ur-btn" onClick={() => setTicketEvent(evt)}>TICKETS ↗</button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <SchoolVideosBlock school={school} heading="HYPE REELS & HIGHLIGHTS" />

      <section id="news" className="tpl-ed-section">
        <div className="container">
          <div className="tpl-ur-sec-head"><h2>LATEST DROP · NEWS</h2></div>
          <div className="tpl-gd-news-grid">
            {news.slice(0, 3).map((story, idx) => (
              <article className="tpl-ur-card" key={story.id}>
                <div className="tpl-gd-news-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaSet.storyImages[idx % mediaSet.storyImages.length]} alt={story.title} />
                </div>
                <div className="tpl-gd-news-body">
                  <small>{story.category} · {story.date}</small>
                  <h3>{story.title}</h3>
                  <p>{story.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="tpl-ur-sec-head"><h2>PHOTO ZINE &amp; GALLERIES</h2></div>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="sports" className="tpl-ed-section">
        <div className="container">
          <div className="tpl-ur-sec-head"><h2>ALL SPORTS</h2></div>
          <div className="district-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="tpl-ur-card" key={s.id}>
                <div className="district-sport-top"><span>{s.season}</span><span>{s.gender}</span></div>
                <h3>{s.name}</h3>
                <p>{s.levels.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <SchoolFooter school={school} />
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}

/* ============================================================================
   04 · PREMIUM ACADEMIC (Double-Rule Header, Framed Hero, Tabbed Directory)
   ============================================================================ */
export function SchoolAcademicTemplate({ school, events, news }: ExtraProps) {
  const [tab, setTab] = useState<"games" | "news" | "teams">("games");
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;

  return (
    <div className="tpl-at-wrap">
      <header className="tpl-at-header">
        <div className="container tpl-at-header-inner">
          <Link href="/school" className="tpl-at-brand">
            <TeamCrest school={school} compact />
            <div>
              <strong>{school.name}</strong>
              <small>Department of Athletics · {school.city}, {school.state}</small>
            </div>
          </Link>
          <nav aria-label="Heritage navigation">
            <a href="#showcase">Directory</a>
            <a href="#watch">Highlights</a>
            <a href="#gallery">Galleries</a>
            <a href="#sponsors">Partners</a>
          </nav>
        </div>
      </header>

      <section className="tpl-at-hero">
        <div className="container tpl-at-frame">
          <div className="tpl-at-frame-copy">
            <span className="eyebrow">Honor · Scholarship · Competition</span>
            <h1>{school.shortName} {mascotLabel}</h1>
            <p>Scholar-athletes competing with integrity, tradition, and championship poise across {sports.length} varsity programs.</p>
          </div>
          <div className="tpl-at-frame-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.heroBackdrop} alt={school.name} />
          </div>
        </div>
      </section>

      <SchoolPartnerAdBanner school={school} image={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} />

      <section id="showcase" className="tpl-ed-section">
        <div className="container">
          <div className="tpl-kn-hub-head">
            <h2>ATHLETICS DIRECTORY</h2>
            <div className="tpl-kn-tabs" role="tablist">
              <button type="button" className={tab === "games" ? "is-active" : ""} onClick={() => setTab("games")}>Upcoming Games</button>
              <button type="button" className={tab === "news" ? "is-active" : ""} onClick={() => setTab("news")}>News &amp; Notes</button>
              <button type="button" className={tab === "teams" ? "is-active" : ""} onClick={() => setTab("teams")}>Varsity Teams</button>
            </div>
          </div>

          {tab === "games" && (
            <div className="district-events-grid">
              {events.slice(0, 6).map((evt) => (
                <article className="district-event-card" key={evt.id}>
                  <div className="district-event-meta"><span>{evt.sport}</span><span>{evt.date}</span></div>
                  <h3>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</h3>
                  <p>{evt.venue} · {evt.time}</p>
                </article>
              ))}
            </div>
          )}

          {tab === "news" && (
            <div className="tpl-gd-news-grid">
              {news.slice(0, 3).map((story, idx) => (
                <article className="tpl-gd-news-card" key={story.id}>
                  <div className="tpl-gd-news-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mediaSet.storyImages[idx % mediaSet.storyImages.length]} alt={story.title} />
                  </div>
                  <div className="tpl-gd-news-body">
                    <small>{story.category} · {story.date}</small>
                    <h3>{story.title}</h3>
                    <p>{story.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === "teams" && (
            <div className="district-sports-grid">
              {sports.slice(0, 8).map((s) => (
                <div className="district-sport-card" key={s.id}>
                  <div className="district-sport-top"><span>{s.season}</span><span>{s.gender}</span></div>
                  <h3>{s.name}</h3>
                  <p>{s.levels.join(" · ")}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <SchoolVideosBlock school={school} heading="ARCHIVED BROADCASTS" />

      <section id="gallery" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Archives</span><h2>Photo Galleries</h2></div></div>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <SchoolFooter school={school} />
    </div>
  );
}

/* ============================================================================
   06 · CREATIVE CAMPUS (Mosaic Hero + Vibrant Pill Nav + Tilted Energy)
   ============================================================================ */
export function SchoolCampusTemplate({ school, events, news }: ExtraProps) {
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;

  return (
    <div className="tpl-ms-wrap">
      <header className="tpl-ms-header">
        <div className="container tpl-ms-header-inner">
          <Link href="/school" className="tpl-ms-brand">
            <TeamCrest school={school} compact />
            <strong>{school.shortName} {mascotLabel}</strong>
          </Link>
          <nav aria-label="Campus navigation">
            <a href="#schedule">Schedule</a>
            <a href="#watch">Videos</a>
            <a href="#news">News</a>
            <a href="#gallery">Photos</a>
            <a href="#sports">Sports</a>
          </nav>
        </div>
      </header>

      <section className="tpl-ms-hero">
        <div className="container tpl-ms-mosaic-grid">
          <div className="tpl-ms-hero-main">
            <span className="eyebrow">{school.city}, {school.state}</span>
            <h1>{school.name}</h1>
            <p>Where student-athletes compete, lead, and unite the campus community.</p>
            <a className="button button-primary" href="#schedule">View Upcoming Games →</a>
          </div>
          <div className="tpl-ms-tile-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Varsity action" />
          </div>
          <div className="tpl-ms-tile-stat">
            <strong>{sports.length}+</strong>
            <span>Varsity &amp; JV Programs</span>
          </div>
          <div className="tpl-ms-tile-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.galleryItems[1]?.image ?? "/images/sports/basketball.jpg"} alt="Gymnasium" />
          </div>
        </div>
      </section>

      <SchoolPartnerAdBanner school={school} image={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} />

      <section id="schedule" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Calendar</span><h2>Upcoming Games</h2></div></div>
          <div className="district-events-grid">
            {events.slice(0, 4).map((evt) => (
              <article className="district-event-card" key={evt.id}>
                <div className="district-event-meta"><span>{evt.sport}</span><span>{evt.date}</span></div>
                <h3>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</h3>
                <p>{evt.venue} · {evt.time}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SchoolVideosBlock school={school} heading="CAMPUS HIGHLIGHTS" />

      <section id="gallery" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Mosaic Gallery</span><h2>Photo Galleries</h2></div></div>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="news" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Headlines</span><h2>{mascotLabel} News</h2></div></div>
          <div className="tpl-gd-news-grid">
            {news.slice(0, 3).map((story, idx) => (
              <article className="tpl-gd-news-card" key={story.id}>
                <div className="tpl-gd-news-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaSet.storyImages[idx % mediaSet.storyImages.length]} alt={story.title} />
                </div>
                <div className="tpl-gd-news-body">
                  <small>{story.category} · {story.date}</small>
                  <h3>{story.title}</h3>
                  <p>{story.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sports" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Teams</span><h2>All Sports</h2></div></div>
          <div className="district-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="district-sport-card" key={s.id}>
                <div className="district-sport-top"><span>{s.season}</span><span>{s.gender}</span></div>
                <h3>{s.name}</h3>
                <p>{s.levels.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <SchoolFooter school={school} />
    </div>
  );
}

/* ============================================================================
   07 · CINEMATIC SHOWCASE (Dark Cinema Arena + Interactive Match Center)
   ============================================================================ */
export function SchoolCinematicTemplate({ school, events, news }: ExtraProps) {
  const [sportFilter, setSportFilter] = useState("All");
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;
  const sportNames = useMemo(() => ["All", ...Array.from(new Set(events.map((e) => e.sport)))], [events]);
  const filtered = useMemo(
    () => (sportFilter === "All" ? events : events.filter((e) => e.sport === sportFilter)),
    [events, sportFilter],
  );

  return (
    <div className="tpl-cy-wrap">
      <header className="tpl-cy-header">
        <div className="container tpl-cy-header-inner">
          <Link href="/school" className="tpl-cy-brand">
            <TeamCrest school={school} compact />
            <span>{school.shortName.toUpperCase()} CINEMA</span>
          </Link>
          <nav aria-label="Cinema navigation">
            <a href="#match-center">Match Center</a>
            <a href="#watch">Streams</a>
            <a href="#gallery">Galleries</a>
            <a href="#news">News</a>
          </nav>
        </div>
      </header>

      <section className="tpl-cy-hero">
        <div className="tpl-cy-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mediaSet.heroBackdrop} alt="" />
        </div>
        <div className="container tpl-cy-hero-inner">
          <span className="tpl-cy-badge">UNDER THE LIGHTS · {mascotLabel.toUpperCase()}</span>
          <h1>{school.shortName.toUpperCase()} <em>ATHLETICS</em></h1>
          <p>Live match center, widescreen highlights, and varsity rosters from {school.name}.</p>
          <div className="tpl-cy-stats">
            <div><strong>{sports.length}</strong><span>Teams</span></div>
            <div><strong>{events.length}</strong><span>Scheduled Games</span></div>
            <div><strong>HD</strong><span>Live Streams</span></div>
          </div>
        </div>
      </section>

      <section id="match-center" className="tpl-cy-section">
        <div className="container">
          <div className="tpl-cy-head">
            <h2>LIVE MATCH CENTER</h2>
            <div className="tpl-cy-pills">
              {sportNames.slice(0, 5).map((name) => (
                <button key={name} type="button" className={sportFilter === name ? "is-active" : ""} onClick={() => setSportFilter(name)}>
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="district-events-grid">
            {filtered.slice(0, 6).map((evt) => (
              <article className="tpl-cy-card" key={evt.id}>
                <div className="tpl-cy-card-top"><span>{evt.sport}</span><span>{evt.date} · {evt.time}</span></div>
                <h3>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</h3>
                <p>{evt.venue}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SchoolPartnerAdBanner school={school} image={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} />
      <SchoolVideosBlock school={school} heading="CINEMA REELS" />

      <section id="gallery" className="tpl-cy-section">
        <div className="container">
          <div className="tpl-cy-head"><h2>ARENA PHOTO GALLERIES</h2></div>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="news" className="tpl-cy-section">
        <div className="container">
          <div className="tpl-cy-head"><h2>LATEST STORIES</h2></div>
          <div className="tpl-gd-news-grid">
            {news.slice(0, 3).map((story, idx) => (
              <article className="tpl-cy-card" key={story.id}>
                <div className="tpl-gd-news-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaSet.storyImages[idx % mediaSet.storyImages.length]} alt={story.title} />
                </div>
                <div className="tpl-gd-news-body">
                  <small>{story.category} · {story.date}</small>
                  <h3>{story.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <SchoolFooter school={school} />
    </div>
  );
}

/* ============================================================================
   08 · RETRO VARSITY (Broadsheet Masthead + Vintage Scoreboard Wire)
   ============================================================================ */
export function SchoolRetroTemplate({ school, events, news }: ExtraProps) {
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;
  const lead = news[0];

  return (
    <div className="tpl-mg-wrap">
      <header className="tpl-mg-masthead">
        <div className="container tpl-mg-mast-top">
          <span>{school.city.toUpperCase()}, {school.state.toUpperCase()}</span>
          <TeamCrest school={school} compact />
          <span>2026–27 EDITION</span>
        </div>
        <div className="container tpl-mg-mast-title">
          <h1>THE {mascotLabel.toUpperCase()} CHRONICLE</h1>
          <nav aria-label="Broadsheet navigation">
            <a href="#front-page">Front Page</a>
            <a href="#schedule">Scoreboard</a>
            <a href="#watch">Highlights</a>
            <a href="#gallery">Filmstrip</a>
            <a href="#sports">Athletics Index</a>
          </nav>
        </div>
      </header>

      <section id="front-page" className="tpl-mg-hero">
        <div className="container tpl-mg-grid">
          <article className="tpl-mg-lead">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.heroBackdrop} alt={school.name} />
            <span className="tpl-mg-cat">{lead?.category ?? "FEATURE STORY"}</span>
            <h2>{lead?.title ?? `${school.shortName} ${mascotLabel} Ready for Championship Push`}</h2>
            <p>{lead?.summary ?? `Follow every varsity and JV program at ${school.name} this season.`}</p>
          </article>

          <aside id="schedule" className="tpl-mg-wire">
            <h3>SCOREBOARD &amp; FIXTURES</h3>
            <div className="tpl-mg-wire-list">
              {events.slice(0, 5).map((evt) => (
                <div className="tpl-mg-wire-item" key={evt.id}>
                  <small>{evt.sport} · {evt.date}</small>
                  <strong>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</strong>
                  <span>{evt.status === "final" ? `FINAL ${evt.homeScore ?? 0}–${evt.awayScore ?? 0}` : `${evt.time} · ${evt.venue}`}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <SchoolPartnerAdBanner school={school} image={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} />
      <SchoolVideosBlock school={school} heading="VARSITY FILM ARCHIVE" />

      <section id="gallery" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Photo Filmstrip</span><h2>Latest Photo Galleries</h2></div></div>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="sports" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Directory</span><h2>Sports Index</h2></div></div>
          <div className="district-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="district-sport-card" key={s.id}>
                <div className="district-sport-top"><span>{s.season}</span><span>{s.gender}</span></div>
                <h3>{s.name}</h3>
                <p>{s.levels.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <SchoolFooter school={school} />
    </div>
  );
}

/* ============================================================================
   10 · DYNAMIC DIGITAL EXPERIENCE (50/50 Split Reel + Floating Glass Nav)
   ============================================================================ */
export function SchoolDynamicTemplate({ school, events, news }: ExtraProps) {
  const [activeTab, setActiveTab] = useState<"schedule" | "scores" | "news">("schedule");
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;
  const upcoming = events.filter((e) => e.status === "upcoming");
  const finals = events.filter((e) => e.status === "final");

  return (
    <div className="tpl-kn-wrap">
      <header className="tpl-kn-header">
        <div className="container tpl-kn-nav-pill">
          <Link href="/school" className="tpl-kn-brand">
            <TeamCrest school={school} compact />
            <strong>{school.shortName}</strong>
          </Link>
          <nav aria-label="Dynamic navigation">
            <a href="#hub">Match Hub</a>
            <a href="#watch">Highlights</a>
            <a href="#gallery">Gallery</a>
            <a href="#sports">Sports</a>
          </nav>
          <a className="tpl-kn-cta" href="#hub">Tickets ↗</a>
        </div>
      </header>

      <section className="tpl-kn-hero">
        <div className="container tpl-kn-hero-grid">
          <div className="tpl-kn-hero-copy">
            <span className="tpl-kn-kicker">{school.city}, {school.state} · {mascotLabel}</span>
            <h1>BUILT FOR<br /><em>GAME DAY.</em></h1>
            <p>High-tempo coverage of {school.name} athletics — live schedules, varsity scores, video reels, and student-athlete stories.</p>
            <div className="tpl-kn-actions">
              <a className="tpl-kn-btn-solid" href="#hub">Explore Match Hub →</a>
              <a className="tpl-kn-btn-ghost" href="#gallery">Photo Galleries</a>
            </div>
          </div>
          <div className="tpl-kn-hero-media">
            <video src="/videos/football.mp4" poster={mediaSet.heroBackdrop} autoPlay loop muted playsInline />
            <span className="tpl-kn-live-chip">● LIVE SEASON REEL</span>
          </div>
        </div>
      </section>

      <SchoolPartnerAdBanner school={school} image={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} />

      <section id="hub" className="tpl-kn-hub">
        <div className="container">
          <div className="tpl-kn-hub-head">
            <h2>ATHLETICS HUB</h2>
            <div className="tpl-kn-tabs" role="tablist">
              {(["schedule", "scores", "news"] as const).map((t) => (
                <button key={t} type="button" role="tab" aria-selected={activeTab === t} className={activeTab === t ? "is-active" : ""} onClick={() => setActiveTab(t)}>
                  {t === "schedule" ? "Upcoming Schedule" : t === "scores" ? "Recent Scores" : "Latest News"}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "schedule" && (
            <div className="district-events-grid">
              {upcoming.slice(0, 6).map((evt) => (
                <article className="district-event-card" key={evt.id}>
                  <div className="district-event-meta"><span>{evt.sport}</span><span>{evt.date} · {evt.time}</span></div>
                  <h3>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</h3>
                  <p>{evt.venue}</p>
                </article>
              ))}
            </div>
          )}

          {activeTab === "scores" && (
            <div className="district-events-grid">
              {finals.slice(0, 6).map((evt) => (
                <article className="district-event-card" key={evt.id}>
                  <div className="district-event-meta"><span>{evt.sport}</span><span>{evt.date}</span></div>
                  <h3>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</h3>
                  <strong className="district-score-badge">FINAL: {evt.homeScore ?? 0} – {evt.awayScore ?? 0}</strong>
                </article>
              ))}
            </div>
          )}

          {activeTab === "news" && (
            <div className="tpl-gd-news-grid">
              {news.slice(0, 3).map((story, idx) => (
                <article className="tpl-gd-news-card" key={story.id}>
                  <div className="tpl-gd-news-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mediaSet.storyImages[idx % mediaSet.storyImages.length]} alt={story.title} />
                  </div>
                  <div className="tpl-gd-news-body">
                    <small>{story.category} · {story.date}</small>
                    <h3>{story.title}</h3>
                    <p>{story.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <SchoolVideosBlock school={school} heading="STREAMING HIGHLIGHTS" />

      <section id="gallery" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Visuals</span><h2>Photo Galleries</h2></div></div>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="sports" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Programs</span><h2>Varsity &amp; JV Sports</h2></div></div>
          <div className="district-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="district-sport-card" key={s.id}>
                <div className="district-sport-top"><span>{s.season}</span><span>{s.gender}</span></div>
                <h3>{s.name}</h3>
                <p>{s.levels.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <SchoolFooter school={school} />
    </div>
  );
}
