"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { sports, type SportEvent } from "@/lib/data";
import { getSchoolMediaSet, OpponentCrest, TeamCrest } from "@/components/athletics-brand";
import { SchoolGalleryCards } from "@/components/photo-gallery-lightbox";
import {
  SchoolSponsorsAndSocialBlock,
  SchoolTicketModal,
} from "@/components/template-shared-blocks";
import {
  formatEventShortDate,
  getMascotLabel,
  getNextUpcomingEvent,
  SCHOOL_VIDEO_REELS,
  SchoolInfoModal,
} from "@/components/template-data-helpers";
import type { SchoolTplProps } from "@/components/school-templates-a";

/* ============================================================================
   06 · MASCOT NATION
   ============================================================================ */
export function SchoolMascotNationTemplate({ school, districtName, events, news }: SchoolTplProps) {
  const [season, setSeason] = useState<"Fall" | "Winter" | "Spring">("Fall");
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const [infoModal, setInfoModal] = useState<{ title: string; subtitle: string; body: string } | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const seasonSports = useMemo(() => sports.filter((s) => s.season === season), [season]);

  return (
    <div className="t06-wrap">
      <header className="t06-header">
        <div className="container t06-header-inner">
          <nav aria-label="Mascot Nation left"><a href="#t06-spirit">SPIRIT</a><a href="#t06-sports">TEAMS</a><a href="#t06-games">GAMES</a></nav>
          <Link href="/school" className="t06-center-crest">
            <TeamCrest school={school} />
            <strong>{mascot.toUpperCase()} NATION</strong>
          </Link>
          <nav aria-label="Mascot Nation right"><a href="#t06-watch">WATCH</a><a href="#t06-news">NEWS</a><a href="#t06-gallery">PHOTOS</a></nav>
        </div>
      </header>

      <section id="t06-spirit" className="t06-hero">
        <div className="t06-radial" aria-hidden="true" />
        <div className="container t06-hero-inner">
          <span className="t06-pill">{districtName} · {school.city}, {school.state}</span>
          <h1>WE ARE THE <em>{mascot.toUpperCase()}!</em></h1>
          <p>{school.name} athletics — loud stadiums, proud traditions, and relentless school spirit.</p>
          <div className="t06-spirit-dock">
            <button type="button" onClick={() => setTicketEvent(getNextUpcomingEvent(events))}>🎟 Game Tickets</button>
            <button type="button" onClick={() => setInfoModal({ title: "Spirit Store", subtitle: mascot, body: `Official ${mascot} hoodies, jerseys, and fan gear.` })}>🛍 Spirit Store</button>
            <button type="button" onClick={() => setInfoModal({ title: "DragonFly & Physicals", subtitle: school.shortName, body: "Submit athletic physicals and seasonal registration." })}>📋 Registration</button>
            <button type="button" onClick={() => setInfoModal({ title: "Coach Directory", subtitle: school.shortName, body: `Athletics Office · athletics@${school.domain}` })}>👥 Directory</button>
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t06-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Back {mascot} Nation all year.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t06-sports" className="t06-section">
        <div className="container">
          <div className="t06-head">
            <h2>{mascot.toUpperCase()} PROGRAMS</h2>
            <div className="t06-season-tabs">
              {(["Fall", "Winter", "Spring"] as const).map((s) => (
                <button key={s} type="button" className={season === s ? "is-active" : ""} onClick={() => setSeason(s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="t01-sports-grid">
            {seasonSports.map((s) => (
              <div className="t06-sport-card" key={s.id}><span>{s.gender}</span><strong>{s.name}</strong><small>{s.levels.join(" · ")}</small></div>
            ))}
          </div>
        </div>
      </section>

      <section id="t06-games" className="t06-section t06-alt">
        <div className="container">
          <h2 className="t06-sec-title">UPCOMING GAMES &amp; NEWS</h2>
          <div className="t01-schedule-row">
            {events.slice(0, 4).map((evt) => (
              <article className="t01-match-card" key={evt.id}>
                <div className="t01-match-top"><span>{evt.sport}</span><b>{formatEventShortDate(evt.date)}</b></div>
                <h3>{school.shortName} {evt.home ? "VS" : "AT"} {evt.opponent}</h3>
                <p>{evt.venue} · {evt.time}</p>
                {evt.status === "final" ? <span className="t01-final-pill">FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</span> : <button type="button" className="t01-btn-accent" onClick={() => setTicketEvent(evt)}>TICKETS</button>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t06-watch" className="t06-section t06-dark">
        <div className="container">
          <h2 className="t06-sec-title t06-light">VIDEO HIGHLIGHTS</h2>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t01-video-card" key={v.id}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                <div className="t01-video-meta"><small>{v.date}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t06-news" className="t06-section">
        <div className="container">
          <h2 className="t06-sec-title">SPIRIT NEWS</h2>
          <div className="t02-news-stagger">
            {news.slice(0, 3).map((n, i) => (
              <article className="t01-news-row" key={n.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                <div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t06-gallery" className="t06-section t06-alt">
        <div className="container">
          <h2 className="t06-sec-title">PHOTO GALLERIES</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t06-footer"><div className="container"><strong>{school.name} · {mascot} Nation</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
      {infoModal && <SchoolInfoModal {...infoModal} onClose={() => setInfoModal(null)} />}
    </div>
  );
}

/* ============================================================================
   07 · ATHLETIC EDITORIAL
   ============================================================================ */
export function SchoolAthleticEditorialTemplate({ school, districtName, events, news }: SchoolTplProps) {
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);

  return (
    <div className="t07-wrap">
      <header className="t07-header">
        <div className="container t07-header-inner">
          <Link href="/school" className="t07-brand"><TeamCrest school={school} compact /><span>{mascot.toUpperCase()} JOURNAL</span></Link>
          <nav aria-label="Editorial navigation">
            <a href="#t07-cover">COVER</a>
            <a href="#t07-stories">FEATURES</a>
            <a href="#t07-scores">SCORES</a>
            <a href="#t07-gallery">GALLERY</a>
            <a href="#t07-sports">INDEX</a>
          </nav>
          <button type="button" className="t07-btn" onClick={() => setTicketEvent(getNextUpcomingEvent(events))}>TICKETS ↗</button>
        </div>
      </header>

      <section id="t07-cover" className="t07-hero">
        <div className="container t07-cover-grid">
          <div className="t07-cover-main">
            <span className="t07-issue">ISSUE 2027 · {districtName.toUpperCase()}</span>
            <h1>{news[0]?.title ?? `${school.shortName} ${mascot} Chase Conference Glory`}</h1>
            <p>{news[0]?.summary ?? `Inside look at ${school.name} athletics, student-athletes, and championship pursuits.`}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.heroBackdrop} alt={school.name} />
          </div>
          <aside className="t07-cover-rail">
            <h3>THIS WEEK IN ATHLETICS</h3>
            {events.slice(0, 4).map((evt) => (
              <div className="t07-rail-item" key={evt.id}>
                <small>{evt.sport} · {formatEventShortDate(evt.date)}</small>
                <strong>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</strong>
                {evt.status === "final" ? <b>FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</b> : <button type="button" onClick={() => setTicketEvent(evt)}>Get Tickets →</button>}
              </div>
            ))}
          </aside>
        </div>
      </section>

      <section id="t07-stories" className="t07-section">
        <div className="container">
          <h2 className="t07-sec-title">FEATURE STORIES</h2>
          <div className="t07-numbered-grid">
            {news.slice(0, 3).map((n, i) => (
              <article className="t07-num-card" key={n.id}>
                <span className="t07-num">0{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                <small>{n.category} · {n.date}</small>
                <h3>{n.title}</h3>
                <p>{n.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t07-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Partner with {school.shortName}.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t07-scores" className="t07-section t07-dark">
        <div className="container">
          <h2 className="t07-sec-title t07-light">VIDEO DISPATCHES</h2>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t01-video-card" key={v.id}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                <div className="t01-video-meta"><small>{v.date}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t07-gallery" className="t07-section">
        <div className="container">
          <h2 className="t07-sec-title">PHOTOGRAPHY SPREAD</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="t07-sports" className="t07-section t07-alt">
        <div className="container">
          <h2 className="t07-sec-title">ATHLETICS INDEX</h2>
          <div className="t01-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="t01-sport-pill" key={s.id}><span>{s.season}</span><strong>{s.name}</strong><small>{s.gender}</small></div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t07-footer"><div className="container"><strong>{school.name} · Athletic Editorial</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}

/* ============================================================================
   08 · NEON ARENA
   ============================================================================ */
export function SchoolNeonArenaTemplate({ school, events, news }: SchoolTplProps) {
  const [sportFilter, setSportFilter] = useState("All");
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const sportNames = useMemo(() => ["All", ...Array.from(new Set(events.map((e) => e.sport)))], [events]);
  const filtered = useMemo(() => (sportFilter === "All" ? events : events.filter((e) => e.sport === sportFilter)), [events, sportFilter]);

  return (
    <div className="t08-wrap">
      <header className="t08-header">
        <div className="container t08-header-inner">
          <Link href="/school" className="t08-brand"><TeamCrest school={school} compact /><span>{school.shortName.toUpperCase()} ARENA</span></Link>
          <nav aria-label="Neon Arena navigation">
            <a href="#t08-match">MATCH CENTER</a>
            <a href="#t08-watch">STREAMS</a>
            <a href="#t08-gallery">GALLERY</a>
            <a href="#t08-news">NEWS</a>
            <a href="#t08-sports">ROSTERS</a>
          </nav>
          <button type="button" className="t08-btn" onClick={() => setTicketEvent(getNextUpcomingEvent(events))}>TICKETS ↗</button>
        </div>
      </header>

      <section className="t08-hero">
        <div className="t08-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mediaSet.heroBackdrop} alt="" />
        </div>
        <div className="container t08-hero-inner">
          <span className="t08-badge">ARENA LIVE · {mascot.toUpperCase()}</span>
          <h1>{school.shortName.toUpperCase()} <em>{mascot.toUpperCase()}</em></h1>
          <p>High-contrast digital arena for {school.name} — live match center, streams, and photo galleries.</p>
          <div className="t08-stats">
            <div><strong>{sports.length}</strong><span>VARSITY TEAMS</span></div>
            <div><strong>{events.length}</strong><span>GAMES</span></div>
            <div><strong>HD</strong><span>STREAMING</span></div>
          </div>
        </div>
      </section>

      <section id="t08-match" className="t08-section">
        <div className="container">
          <div className="t08-head">
            <h2>LIVE MATCH CENTER</h2>
            <div className="t08-pills">
              {sportNames.slice(0, 5).map((name) => (
                <button key={name} type="button" className={sportFilter === name ? "is-active" : ""} onClick={() => setSportFilter(name)}>{name}</button>
              ))}
            </div>
          </div>
          <div className="t01-schedule-row">
            {filtered.slice(0, 4).map((evt) => (
              <article className="t08-card" key={evt.id}>
                <div className="t08-card-top"><span>{evt.sport}</span><span>{formatEventShortDate(evt.date)}</span></div>
                <h3>{school.shortName} {evt.home ? "VS" : "AT"} {evt.opponent}</h3>
                <p>{evt.venue} · {evt.time}</p>
                {evt.status === "final" ? <b className="t08-final">FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</b> : <button type="button" className="t08-btn" onClick={() => setTicketEvent(evt)}>TICKETS</button>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t08-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Sponsor {school.shortName} Arena.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t08-watch" className="t08-section">
        <div className="container">
          <h2 className="t08-sec-title">ARENA STREAMS</h2>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t08-card" key={v.id}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                <h3>{v.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t08-gallery" className="t08-section">
        <div className="container">
          <h2 className="t08-sec-title">ARENA GALLERY</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="t08-news" className="t08-section">
        <div className="container">
          <h2 className="t08-sec-title">LATEST STORIES</h2>
          <div className="t02-news-stagger">
            {news.slice(0, 3).map((n, i) => (
              <article className="t08-card" key={n.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="t02-news-img" src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                <small>{n.category} · {n.date}</small>
                <h3>{n.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t08-sports" className="t08-section">
        <div className="container">
          <h2 className="t08-sec-title">TEAMS &amp; ROSTERS</h2>
          <div className="t01-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="t08-card" key={s.id}><span>{s.season}</span><strong>{s.name}</strong><small>{s.gender}</small></div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t08-footer"><div className="container"><strong>{school.name} · Neon Arena</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}

/* ============================================================================
   09 · CHAMPIONSHIP CULTURE
   ============================================================================ */
export function SchoolChampionshipCultureTemplate({ school, events, news }: SchoolTplProps) {
  const [season, setSeason] = useState<"Fall" | "Winter" | "Spring">("Winter");
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const seasonSports = useMemo(() => sports.filter((s) => s.season === season), [season]);

  return (
    <div className="t09-wrap">
      <div className="t09-trophy-bar">
        <div className="container t09-trophy-inner">
          <span>🏆 CONFERENCE CHAMPIONS · {school.shortName.toUpperCase()} {mascot.toUpperCase()}</span>
          <span>{sports.length} VARSITY &amp; JV PROGRAMS</span>
        </div>
      </div>

      <header className="t09-header">
        <div className="container t09-header-inner">
          <Link href="/school" className="t09-brand"><TeamCrest school={school} compact /><span>{school.name.toUpperCase()}</span></Link>
          <nav aria-label="Championship navigation">
            <a href="#t09-timeline">SEASONS</a>
            <a href="#t09-schedule">SCHEDULE</a>
            <a href="#t09-watch">REPLAYS</a>
            <a href="#t09-gallery">TROPHY GALLERY</a>
            <a href="#t09-news">NEWS</a>
          </nav>
          <button type="button" className="t09-btn" onClick={() => setTicketEvent(getNextUpcomingEvent(events))}>TICKETS ↗</button>
        </div>
      </header>

      <section className="t09-hero">
        <div className="container t09-hero-inner">
          <span className="t09-kicker">CHAMPIONSHIP CULTURE · {school.city.toUpperCase()}</span>
          <h1>RAISE THE STANDARD.</h1>
          <p>{school.name} celebrates relentless preparation, teamwork, and championship excellence.</p>
        </div>
      </section>

      <section id="t09-timeline" className="t09-timeline-band">
        <div className="container">
          <div className="t09-tabs">
            {(["Fall", "Winter", "Spring"] as const).map((s) => (
              <button key={s} type="button" className={season === s ? "is-active" : ""} onClick={() => setSeason(s)}>{s} Championship Season</button>
            ))}
          </div>
          <div className="t01-sports-grid">
            {seasonSports.slice(0, 4).map((s) => (
              <div className="t09-sport-card" key={s.id}><span>{s.season} · {s.gender}</span><strong>{s.name}</strong><small>{s.levels.join(" · ")}</small></div>
            ))}
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t09-schedule">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Support championship culture.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t09-schedule" className="t09-section">
        <div className="container">
          <h2 className="t09-sec-title">UPCOMING CONTESTS</h2>
          <div className="t01-schedule-row">
            {events.slice(0, 4).map((evt) => (
              <article className="t01-match-card" key={evt.id}>
                <div className="t01-match-top"><span>{evt.sport}</span><b>{formatEventShortDate(evt.date)}</b></div>
                <h3>{school.shortName} {evt.home ? "VS" : "AT"} {evt.opponent}</h3>
                <p>{evt.venue} · {evt.time}</p>
                {evt.status === "final" ? <span className="t01-final-pill">FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</span> : <button type="button" className="t09-btn" onClick={() => setTicketEvent(evt)}>TICKETS</button>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t09-watch" className="t09-section t09-dark">
        <div className="container">
          <h2 className="t09-sec-title t09-light">CHAMPIONSHIP REPLAYS</h2>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t01-video-card" key={v.id}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                <div className="t01-video-meta"><small>{v.date}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t09-gallery" className="t09-section">
        <div className="container">
          <h2 className="t09-sec-title">TROPHY PHOTO GALLERY</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="t09-news" className="t09-section t09-alt">
        <div className="container">
          <h2 className="t09-sec-title">CHAMPIONSHIP NEWS</h2>
          <div className="t02-news-stagger">
            {news.slice(0, 3).map((n, i) => (
              <article className="t01-news-row" key={n.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                <div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t09-footer"><div className="container"><strong>{school.name} · Championship Culture</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}

/* ============================================================================
   10 · PRO ATHLETICS
   ============================================================================ */
export function SchoolProAthleticsTemplate({ school, events, news }: SchoolTplProps) {
  const [fanMode, setFanMode] = useState<"crowd" | "couch">("crowd");
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const featured = getNextUpcomingEvent(events);

  return (
    <div className="t10-wrap">
      <header className="t10-header">
        <div className="container t10-header-inner">
          <Link href="/school" className="t10-brand"><TeamCrest school={school} compact /><span>{school.shortName.toUpperCase()} {mascot.toUpperCase()}</span></Link>
          <nav aria-label="Pro Athletics navigation">
            <a href="#t10-hub">FAN HUB</a>
            <a href="#t10-matrix">SCHEDULE</a>
            <a href="#t10-gallery">GALLERY</a>
            <a href="#t10-news">NEWSROOM</a>
            <a href="#t10-sports">ROSTER</a>
          </nav>
          <button type="button" className="t10-btn" onClick={() => setTicketEvent(featured)}>BOX OFFICE ↗</button>
        </div>
      </header>

      <section className="t10-hero">
        <div className="t10-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mediaSet.heroBackdrop} alt="" />
        </div>
        <div className="container t10-hero-grid">
          <div className="t10-hero-left">
            <TeamCrest school={school} />
            <h1>{school.name.toUpperCase()}</h1>
            <p>PRO-GRADE ATHLETICS · {school.city.toUpperCase()}, {school.state.toUpperCase()}</p>
          </div>
          {featured && (
            <div className="t10-countdown-card">
              <span>{featured.sport} · {featured.team}</span>
              <strong>{formatEventShortDate(featured.date)}</strong>
              <small>{featured.time} · {featured.venue}</small>
              <div className="t10-crests"><TeamCrest school={school} compact /><b>VS</b><OpponentCrest name={featured.opponent} /></div>
              <button type="button" className="t10-btn" onClick={() => setTicketEvent(featured)}>🎟 REQUEST TICKETS</button>
            </div>
          )}
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t10-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Official {school.shortName} franchise partner.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t10-hub" className="t10-section">
        <div className="container">
          <div className="t10-hub-head">
            <h2>FAN EXPERIENCE</h2>
            <div className="t10-toggle">
              <button type="button" className={fanMode === "crowd" ? "is-active" : ""} onClick={() => setFanMode("crowd")}>At the Stadium</button>
              <button type="button" className={fanMode === "couch" ? "is-active" : ""} onClick={() => setFanMode("couch")}>Watch Live Stream</button>
            </div>
          </div>

          {fanMode === "crowd" ? (
            <div id="t10-matrix" className="t01-schedule-row">
              {events.slice(0, 4).map((evt) => (
                <article className="t01-match-card" key={evt.id}>
                  <div className="t01-match-top"><span>{evt.sport}</span><b>{formatEventShortDate(evt.date)}</b></div>
                  <h3>{school.shortName} {evt.home ? "VS" : "AT"} {evt.opponent}</h3>
                  <p>{evt.venue} · {evt.time}</p>
                  {evt.status === "final" ? <span className="t01-final-pill">FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</span> : <button type="button" className="t10-btn" onClick={() => setTicketEvent(evt)}>TICKETS</button>}
                </article>
              ))}
            </div>
          ) : (
            <div className="t01-video-grid">
              {SCHOOL_VIDEO_REELS.map((v) => (
                <article className="t01-video-card" key={v.id}>
                  <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                  <div className="t01-video-meta"><small>{v.date}</small><h3>{v.title}</h3></div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="t10-gallery" className="t10-section t10-alt">
        <div className="container">
          <h2 className="t10-sec-title">FRANCHISE PHOTO ARCHIVE</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="t10-news" className="t10-section">
        <div className="container">
          <h2 className="t10-sec-title">FRANCHISE NEWSROOM</h2>
          <div className="t02-news-stagger">
            {news.slice(0, 3).map((n, i) => (
              <article className="t01-news-row" key={n.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                <div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t10-sports" className="t10-section t10-alt">
        <div className="container">
          <h2 className="t10-sec-title">ALL PROGRAMS</h2>
          <div className="t01-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="t01-sport-pill" key={s.id}><span>{s.season}</span><strong>{s.name}</strong><small>{s.gender}</small></div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t10-footer"><div className="container"><strong>{school.name} · Pro Athletics</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}
