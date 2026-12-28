"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  schools as allSchools,
  sports,
  type NewsArticle,
  type SchoolConfig,
  type SportEvent,
} from "@/lib/data";
import { getSchoolMediaSet, OpponentCrest, SponsorLogo, TeamCrest } from "@/components/athletics-brand";
import { SchoolGalleryCards } from "@/components/photo-gallery-lightbox";
import {
  SchoolSponsorsAndSocialBlock,
  SchoolTicketModal,
} from "@/components/template-shared-blocks";
import {
  formatEventShortDate,
  getMascotLabel,
  getNextUpcomingEvent,
  getSchoolPartners,
  SCHOOL_VIDEO_REELS,
  SchoolInfoModal,
} from "@/components/template-data-helpers";

export interface SchoolTplProps {
  school: SchoolConfig;
  districtName: string;
  events: SportEvent[];
  news: NewsArticle[];
}

/* ============================================================================
   01 · STADIUM THUNDER
   ============================================================================ */
export function SchoolStadiumThunderTemplate({ school, districtName, events, news }: SchoolTplProps) {
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const [infoModal, setInfoModal] = useState<{ title: string; subtitle: string; body: string } | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const nextEvent = getNextUpcomingEvent(events);
  const peers = useMemo(() => allSchools.filter((s) => s.districtId === school.districtId).slice(0, 6), [school.districtId]);

  return (
    <div className="t01-wrap">
      <header className="t01-header">
        <div className="container t01-header-top">
          <Link href="/school" className="t01-brand">
            <TeamCrest school={school} compact />
            <div>
              <strong>{school.shortName.toUpperCase()}</strong>
              <small>{mascot.toUpperCase()} ATHLETICS</small>
            </div>
          </Link>
          <nav aria-label="Stadium Thunder navigation">
            <a href="#t01-schedule">SCHEDULE</a>
            <a href="#t01-videos">HIGHLIGHTS</a>
            <a href="#t01-news">NEWS</a>
            <a href="#t01-gallery">PHOTOS</a>
            <a href="#t01-sports">SPORTS</a>
          </nav>
          <div className="t01-ctas">
            <button type="button" className="t01-btn-outline" onClick={() => setTicketEvent(nextEvent)}>TICKETS</button>
            <a className="t01-btn-accent" href="#t01-videos">▶ WATCH</a>
          </div>
        </div>
        <div className="t01-zone-strip">
          <div className="container t01-zone-inner">
            <span>{districtName.toUpperCase()} ZONE</span>
            <div className="t01-zone-crests">
              {peers.map((p) => (
                <span key={p.id} title={p.name}><TeamCrest school={p} compact /></span>
              ))}
            </div>
            <small>{school.name}</small>
          </div>
        </div>
      </header>

      <section className="t01-hero">
        <div className="t01-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mediaSet.heroBackdrop} alt="" />
        </div>
        <div className="t01-thunder-slash" aria-hidden="true" />
        <div className="container t01-hero-grid">
          <div className="t01-hero-copy">
            <span className="t01-eyebrow">{school.city}, {school.state} · CHAMPIONSHIP STADIUM</span>
            <h1>{school.shortName.toUpperCase()}<br /><em>{mascot.toUpperCase()}</em></h1>
            <div className="t01-hero-links">
              <a href="#t01-schedule">GAMES</a><span>/</span>
              <a href="#t01-videos">HIGHLIGHTS</a><span>/</span>
              <a href="#t01-news">NEWS</a><span>/</span>
              <a href="#t01-gallery">PHOTOS</a>
            </div>
            <div className="t01-dock">
              <button type="button" className="t01-dock-btn" onClick={() => setInfoModal({ title: "Online Spirit Store", subtitle: school.shortName, body: `Official ${mascot} jerseys, varsity hoodies, and game-day sideline gear.` })}>
                <strong>Online Spirit Store</strong><small>Official Gear →</small>
              </button>
              <button type="button" className="t01-dock-btn" onClick={() => setInfoModal({ title: "Directory & Contacts", subtitle: school.shortName, body: `Athletics Director & Coaching Staff · athletics@${school.domain}` })}>
                <strong>Directory / Contacts</strong><small>Coaches &amp; Staff →</small>
              </button>
              <button type="button" className="t01-dock-btn" onClick={() => setInfoModal({ title: "DragonFly Registration", subtitle: school.shortName, body: `Complete athletic physicals, eligibility forms, and seasonal registration.` })}>
                <strong>DragonFly</strong><small>Clearance &amp; Forms →</small>
              </button>
            </div>
          </div>
          <div className="t01-hero-crest">
            <TeamCrest school={school} />
            {news[0] && (
              <div className="t01-lead-card">
                <span>{news[0].category}</span>
                <strong>{news[0].title}</strong>
                <p>{news[0].summary}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t01-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Advertise across {school.shortName} athletics all season.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t01-schedule" className="t01-schedule-band">
        <div className="container">
          <div className="t01-sec-head"><h2>UPCOMING SCHEDULE &amp; SCORES</h2><a href="#t01-schedule">ALL EVENTS →</a></div>
          <div className="t01-schedule-row">
            {events.slice(0, 4).map((evt) => (
              <article className="t01-match-card" key={evt.id}>
                <div className="t01-match-top"><span>{evt.sport}</span><b>{formatEventShortDate(evt.date)}</b></div>
                <div className="t01-match-teams">
                  <TeamCrest school={school} compact />
                  <span>{evt.home ? "VS" : "AT"}</span>
                  <OpponentCrest name={evt.opponent} />
                </div>
                <h3>{evt.opponent}</h3>
                <p>{evt.venue} · {evt.time}</p>
                {evt.status === "final" ? (
                  <span className="t01-final-pill">FINAL {evt.homeScore ?? 0} – {evt.awayScore ?? 0}</span>
                ) : (
                  <button type="button" className="t01-btn-accent" onClick={() => setTicketEvent(evt)}>TICKETS ↗</button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t01-videos" className="t01-video-theater">
        <div className="container">
          <div className="t01-sec-head t01-sec-head-light"><h2>WATCH ON NFHS · HIGHLIGHTS</h2><span>HD REPLAYS</span></div>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t01-video-card" key={v.id}>
                <div className="t01-video-box">
                  <video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" />
                  <span>{v.sport}</span>
                </div>
                <div className="t01-video-meta"><small>{v.date}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t01-news" className="t01-split-media">
        <div className="container t01-split-grid">
          <div>
            <div className="t01-sec-head"><h2>{mascot.toUpperCase()} NEWS</h2></div>
            <div className="t01-news-stack">
              {news.slice(0, 3).map((n, i) => (
                <article className="t01-news-row" key={n.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                  <div>
                    <small>{n.category} · {n.date}</small>
                    <h3>{n.title}</h3>
                    <p>{n.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div id="t01-gallery">
            <div className="t01-sec-head"><h2>LATEST PHOTO GALLERIES</h2></div>
            <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
          </div>
        </div>
      </section>

      <section id="t01-sports" className="t01-sports-ribbon">
        <div className="container">
          <div className="t01-sec-head"><h2>VARSITY &amp; JV PROGRAMS</h2></div>
          <div className="t01-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="t01-sport-pill" key={s.id}><span>{s.season}</span><strong>{s.name}</strong><small>{s.gender}</small></div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t01-footer">
        <div className="container t01-footer-inner">
          <div><strong>{school.name}</strong><small>{school.city}, {school.state} · {districtName}</small></div>
          <div><a href="#t01-schedule">Schedule</a> · <a href="#t01-videos">Watch</a> · <a href="#t01-news">News</a> · <a href="#t01-gallery">Photos</a></div>
        </div>
      </footer>

      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
      {infoModal && <SchoolInfoModal {...infoModal} onClose={() => setInfoModal(null)} />}
    </div>
  );
}

/* ============================================================================
   02 · STREET LEAGUE
   ============================================================================ */
export function SchoolStreetLeagueTemplate({ school, districtName, events, news }: SchoolTplProps) {
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const [infoModal, setInfoModal] = useState<{ title: string; subtitle: string; body: string } | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const nextEvent = getNextUpcomingEvent(events);

  return (
    <div className="t02-wrap">
      <div className="t02-tape">
        <span>{school.shortName.toUpperCase()} STREET LEAGUE</span><i>★</i>
        <span>{mascot.toUpperCase()} NATION</span><i>★</i>
        <span>{districtName.toUpperCase()}</span><i>★</i>
        <span>GAME DAY ENERGY</span>
      </div>

      <header className="t02-header">
        <div className="container t02-header-inner">
          <Link href="/school" className="t02-brand"><TeamCrest school={school} compact /><span>{school.shortName.toUpperCase()}</span></Link>
          <nav aria-label="Street League navigation">
            <a href="#t02-games">GAMES</a>
            <a href="#t02-zine">NEWS</a>
            <a href="#t02-gallery">ZINE</a>
            <a href="#t02-reels">REELS</a>
            <a href="#t02-sports">TEAMS</a>
          </nav>
          <button type="button" className="t02-sticker-btn" onClick={() => setTicketEvent(nextEvent)}>GET PASS ↗</button>
        </div>
      </header>

      <section className="t02-hero">
        <div className="container t02-hero-grid">
          <div className="t02-hero-left">
            <span className="t02-sticker-tag">DROP 2027 · {school.city.toUpperCase()}</span>
            <h1>{mascot.toUpperCase()}<br /><span>UNLEASHED.</span></h1>
            <p>Street-level athletic culture from {school.name}. Matchups, hype reels, photo zines, and spirit gear.</p>
            <div className="t02-quick-stickers">
              <button type="button" onClick={() => setInfoModal({ title: "Spirit Store", subtitle: "Street Drop", body: `Official ${mascot} hoodies, tees, and sideline caps.` })}>Spirit Store ↗</button>
              <button type="button" onClick={() => setInfoModal({ title: "DragonFly", subtitle: "Clearance", body: `Register for upcoming ${school.shortName} tryouts and physicals.` })}>DragonFly ↗</button>
              <button type="button" onClick={() => setInfoModal({ title: "Directory", subtitle: "Staff", body: `Athletics Office · athletics@${school.domain}` })}>Contacts ↗</button>
            </div>
          </div>
          <div className="t02-hero-collage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="t02-img-main" src={mediaSet.heroBackdrop} alt={school.name} />
            <div className="t02-collage-badge"><TeamCrest school={school} compact /><strong>{sports.length} TEAMS</strong></div>
          </div>
        </div>
      </section>

      <section id="t02-games" className="t02-section">
        <div className="container">
          <h2 className="t02-heading">MATCHUP DECK</h2>
          <div className="t02-deck-row">
            {events.slice(0, 4).map((evt) => (
              <article className="t02-hard-card" key={evt.id}>
                <span className="t02-card-tag">{evt.sport}</span>
                <h3>{school.shortName} {evt.home ? "VS" : "AT"} {evt.opponent}</h3>
                <p>{formatEventShortDate(evt.date)} · {evt.time} · {evt.venue}</p>
                {evt.status === "final" ? (
                  <strong className="t02-score">FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</strong>
                ) : (
                  <button type="button" className="t02-sticker-btn" onClick={() => setTicketEvent(evt)}>TICKETS ↗</button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t02-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Back {school.shortName} athletics.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t02-zine" className="t02-section t02-halftone">
        <div className="container">
          <h2 className="t02-heading">NEWS &amp; DROPS</h2>
          <div className="t02-news-stagger">
            {news.slice(0, 3).map((n, i) => (
              <article className="t02-hard-card" key={n.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="t02-news-img" src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                <span className="t02-card-tag">{n.category}</span>
                <h3>{n.title}</h3>
                <p>{n.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t02-reels" className="t02-section t02-dark">
        <div className="container">
          <h2 className="t02-heading t02-heading-light">HYPE REELS</h2>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t02-hard-card t02-hard-card-dark" key={v.id}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                <h3>{v.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t02-gallery" className="t02-section">
        <div className="container">
          <h2 className="t02-heading">PHOTO ZINE</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="t02-sports" className="t02-section t02-halftone">
        <div className="container">
          <h2 className="t02-heading">SPORTS ROSTER WALL</h2>
          <div className="t02-tag-wall">
            {sports.slice(0, 10).map((s) => (
              <div className="t02-sport-tag" key={s.id}><b>{s.season}</b> {s.name} ({s.gender})</div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t02-footer"><div className="container"><strong>{school.name} · {mascot}</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
      {infoModal && <SchoolInfoModal {...infoModal} onClose={() => setInfoModal(null)} />}
    </div>
  );
}

/* ============================================================================
   03 · SPORTS BROADCAST
   ============================================================================ */
export function SchoolSportsBroadcastTemplate({ school, districtName, events, news }: SchoolTplProps) {
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const nextEvent = getNextUpcomingEvent(events);

  return (
    <div className="t03-wrap">
      <div className="t03-chyron">
        <div className="container t03-chyron-inner">
          <span className="t03-live-pill">● LIVE NETWORK</span>
          <div className="t03-chyron-scroll">
            {events.slice(0, 4).map((e) => (
              <span key={e.id}><b>{e.sport}:</b> {school.shortName} {e.home ? "vs" : "at"} {e.opponent} ({e.status === "final" ? `${e.homeScore ?? 0}-${e.awayScore ?? 0}` : e.date})</span>
            ))}
          </div>
        </div>
      </div>

      <header className="t03-header">
        <div className="container t03-header-inner">
          <Link href="/school" className="t03-brand"><TeamCrest school={school} compact /><span>{school.shortName.toUpperCase()} <em>TV</em></span></Link>
          <nav aria-label="Broadcast navigation">
            <a href="#t03-desk">LIVE DESK</a>
            <a href="#t03-replays">REPLAYS</a>
            <a href="#t03-wire">NEWS WIRE</a>
            <a href="#t03-gallery">GALLERY</a>
            <a href="#t03-sports">PROGRAMS</a>
          </nav>
          <button type="button" className="t03-ticket-btn" onClick={() => setTicketEvent(nextEvent)}>BOX OFFICE ↗</button>
        </div>
      </header>

      <section id="t03-desk" className="t03-desk-hero">
        <div className="container t03-desk-grid">
          <div className="t03-main-feed">
            <video src="/videos/football.mp4" poster={mediaSet.heroBackdrop} controls muted playsInline />
            <div className="t03-feed-caption">
              <span>FEATURED BROADCAST · {districtName}</span>
              <h1>{school.name} {mascot} Network</h1>
              <p>{news[0]?.title ?? "Live coverage, replays, and championship highlights."}</p>
            </div>
          </div>
          <aside className="t03-desk-queue">
            <h3>UPCOMING BROADCAST QUEUE</h3>
            <div className="t03-queue-list">
              {events.slice(0, 4).map((evt) => (
                <div className="t03-queue-item" key={evt.id}>
                  <div><small>{evt.sport} · {formatEventShortDate(evt.date)}</small><strong>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</strong></div>
                  {evt.status === "final" ? <b>FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</b> : <button type="button" onClick={() => setTicketEvent(evt)}>TICKETS</button>}
                </div>
              ))}
            </div>
            <div className="t03-desk-links">
              <a href="#t03-replays">Spirit Store &amp; Resources</a>
              <a href="#t03-sports">DragonFly &amp; Directory</a>
            </div>
          </aside>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t03-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Sponsor {school.shortName} broadcasts.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t03-replays" className="t03-section">
        <div className="container">
          <h2 className="t03-sec-title">ON-DEMAND REPLAYS</h2>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t03-replay-card" key={v.id}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                <div className="t03-replay-body"><small>{v.date}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t03-wire" className="t03-section t03-alt">
        <div className="container t03-wire-grid">
          <div>
            <h2 className="t03-sec-title">NEWS WIRE</h2>
            <div className="t01-news-stack">
              {news.slice(0, 3).map((n, i) => (
                <article className="t01-news-row" key={n.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaSet.storyImages[i % mediaSet.storyImages.length]} alt={n.title} />
                  <div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div id="t03-gallery">
            <h2 className="t03-sec-title">PHOTO WIRE</h2>
            <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
          </div>
        </div>
      </section>

      <section id="t03-sports" className="t03-section">
        <div className="container">
          <h2 className="t03-sec-title">NETWORK COVERAGE · ALL SPORTS</h2>
          <div className="t01-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="t01-sport-pill" key={s.id}><span>{s.season}</span><strong>{s.name}</strong><small>{s.gender}</small></div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t03-footer"><div className="container"><strong>{school.shortName} Athletics Broadcast Network</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}

/* ============================================================================
   04 · VARSITY HERITAGE
   ============================================================================ */
export function SchoolVarsityHeritageTemplate({ school, districtName, events, news }: SchoolTplProps) {
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);
  const partners = getSchoolPartners(school);

  return (
    <div className="t04-wrap">
      <header className="t04-header">
        <div className="container t04-top-meta">
          <span>{districtName.toUpperCase()}</span>
          <span>{school.city.toUpperCase()}, {school.state.toUpperCase()}</span>
        </div>
        <div className="container t04-mast">
          <TeamCrest school={school} compact />
          <div><h1>{school.name.toUpperCase()}</h1><small>HOME OF THE {mascot.toUpperCase()}</small></div>
        </div>
        <nav className="container t04-nav" aria-label="Heritage navigation">
          <a href="#t04-ledger">SCHEDULE LEDGER</a>
          <a href="#t04-pennants">SPORTS</a>
          <a href="#t04-videos">FILM ARCHIVE</a>
          <a href="#t04-gallery">GALLERY</a>
          <a href="#t04-partners">PATRONS</a>
        </nav>
      </header>

      <section className="t04-hero">
        <div className="container t04-hero-frame">
          <div className="t04-hero-copy">
            <span className="t04-pennant-tag">EST. TRADITION &amp; PRIDE</span>
            <h2>{mascot.toUpperCase()} VARSITY ATHLETICS</h2>
            <p>Celebrating {sports.length} athletic programs, championship banners, and student-athlete excellence.</p>
            <div className="t04-hero-actions">
              <button type="button" className="t04-btn" onClick={() => setTicketEvent(getNextUpcomingEvent(events))}>RESERVE TICKETS ↗</button>
              <a className="t04-btn-ghost" href="#t04-ledger">VIEW LEDGER</a>
            </div>
          </div>
          <div className="t04-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.heroBackdrop} alt={school.name} />
          </div>
        </div>
      </section>

      <section id="t04-pennants" className="t04-pennant-strip">
        <div className="container t04-pennant-row">
          {sports.slice(0, 6).map((s) => (
            <div className="t04-pennant" key={s.id}><span>{s.season}</span><strong>{s.name}</strong></div>
          ))}
        </div>
      </section>

      <section id="t04-ledger" className="t04-section">
        <div className="container t04-ledger-grid">
          <div className="t04-ledger-box">
            <h3>OFFICIAL SCHEDULE LEDGER</h3>
            {events.slice(0, 5).map((evt) => (
              <div className="t04-ledger-row" key={evt.id}>
                <div><small>{evt.sport} · {formatEventShortDate(evt.date)}</small><strong>{school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}</strong></div>
                {evt.status === "final" ? <b>{evt.homeScore ?? 0}–{evt.awayScore ?? 0}</b> : <button type="button" onClick={() => setTicketEvent(evt)}>Tickets</button>}
              </div>
            ))}
          </div>
          <div className="t04-feature-news">
            <h3>CHRONICLE HEADLINES</h3>
            {news.slice(0, 3).map((n) => (
              <article className="t04-news-item" key={n.id}>
                <small>{n.category} · {n.date}</small>
                <h4>{n.title}</h4>
                <p>{n.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t04-partners">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Support {school.shortName} tradition.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t04-videos" className="t04-section t04-dark">
        <div className="container">
          <h2 className="t04-sec-head-light">GAME FILM ARCHIVE</h2>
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

      <section id="t04-gallery" className="t04-section">
        <div className="container">
          <h2 className="t04-sec-head">VARSITY PHOTO ARCHIVE</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="t04-partners" className="t04-section t04-patrons">
        <div className="container">
          <h2 className="t04-sec-head">ATHLETIC PATRONS &amp; SPONSORS</h2>
          <div className="partners-pro-grid">
            {partners.map((p) => (
              <div className="t04-patron-card" key={p.name}><SponsorLogo kind={p.kind} /><div><strong>{p.name}</strong><small>{p.tier}</small></div></div>
            ))}
          </div>
        </div>
      </section>

      <footer className="t04-footer"><div className="container"><strong>{school.name} · Varsity Heritage</strong><span>{school.socialLinks.map((s) => s.label).join(" · ")}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}

/* ============================================================================
   05 · VELOCITY
   ============================================================================ */
export function SchoolVelocityTemplate({ school, districtName, events, news }: SchoolTplProps) {
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const mediaSet = useMemo(() => getSchoolMediaSet(school), [school]);
  const mascot = getMascotLabel(school);

  return (
    <div className="t05-wrap">
      <header className="t05-header">
        <div className="container t05-header-inner">
          <Link href="/school" className="t05-brand"><TeamCrest school={school} compact /><span>{school.shortName.toUpperCase()}</span></Link>
          <nav aria-label="Velocity navigation">
            <a href="#t05-rail">SCHEDULE</a>
            <a href="#t05-media">HIGHLIGHTS</a>
            <a href="#t05-gallery">PHOTOS</a>
            <a href="#t05-sports">SPORTS</a>
          </nav>
          <button type="button" className="t05-skew-btn" onClick={() => setTicketEvent(getNextUpcomingEvent(events))}>TICKETS ↗</button>
        </div>
      </header>

      <section className="t05-hero">
        <div className="t05-speed-lines" aria-hidden="true" />
        <div className="container t05-hero-grid">
          <div className="t05-hero-copy">
            <span className="t05-kicker">{districtName} · FULL SPEED</span>
            <h1>FAST.<br /><em>RELENTLESS.</em><br />{mascot.toUpperCase()}.</h1>
            <p>{school.name} athletics — built for speed, competition, and championship momentum.</p>
            <div className="t05-actions">
              <a className="t05-skew-btn" href="#t05-rail">RACE TO SCHEDULE →</a>
              <a className="t05-skew-outline" href="#t05-media">WATCH REELS</a>
            </div>
          </div>
          <div className="t05-hero-cut">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaSet.heroBackdrop} alt={school.name} />
          </div>
        </div>
      </section>

      <section id="sponsors" className="t01-ad-band">
        <div className="container">
          <a className="v2-partner-banner" href="#t05-sports">
            <span className="v2-partner-left"><TeamCrest school={school} compact /><b>CAA<small>NAS NETWORK</small></b></span>
            <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="v2-partner-photo" src={mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg"} alt="Partner" />
            <span className="v2-partner-right"><small>Partner with {school.shortName}.</small><i>VIEW PACKAGES →</i></span>
          </a>
        </div>
      </section>

      <section id="t05-rail" className="t05-section">
        <div className="container">
          <h2 className="t05-title">SCHEDULE &amp; RESULTS RAIL</h2>
          <div className="t01-schedule-row">
            {events.slice(0, 4).map((evt) => (
              <article className="t05-slant-card" key={evt.id}>
                <span>{evt.sport} · {formatEventShortDate(evt.date)}</span>
                <h3>{school.shortName} {evt.home ? "VS" : "AT"} {evt.opponent}</h3>
                <p>{evt.venue} · {evt.time}</p>
                {evt.status === "final" ? <b>FINAL {evt.homeScore ?? 0}–{evt.awayScore ?? 0}</b> : <button type="button" className="t05-skew-btn" onClick={() => setTicketEvent(evt)}>TICKETS</button>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="t05-media" className="t05-section t05-dark">
        <div className="container">
          <h2 className="t05-title t05-title-light">VELOCITY HIGHLIGHTS &amp; NEWS</h2>
          <div className="t01-video-grid">
            {SCHOOL_VIDEO_REELS.map((v) => (
              <article className="t01-video-card" key={v.id}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.sport}</span></div>
                <div className="t01-video-meta"><small>{v.date}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
          <div className="t05-news-strip">
            {news.slice(0, 3).map((n) => (
              <div className="t05-news-tile" key={n.id}><small>{n.category} · {n.date}</small><h3>{n.title}</h3></div>
            ))}
          </div>
        </div>
      </section>

      <section id="t05-gallery" className="t05-section">
        <div className="container">
          <h2 className="t05-title">ACTION GALLERY</h2>
          <SchoolGalleryCards variant="showcase" schoolShortName={school.shortName} items={mediaSet.galleryItems} />
        </div>
      </section>

      <section id="t05-sports" className="t05-section t05-alt">
        <div className="container">
          <h2 className="t05-title">ALL PROGRAMS</h2>
          <div className="t01-sports-grid">
            {sports.slice(0, 8).map((s) => (
              <div className="t01-sport-pill" key={s.id}><span>{s.season}</span><strong>{s.name}</strong><small>{s.gender}</small></div>
            ))}
          </div>
        </div>
      </section>

      <SchoolSponsorsAndSocialBlock school={school} />
      <footer className="t05-footer"><div className="container"><strong>{school.name} · Velocity Athletics</strong><span>{school.city}, {school.state}</span></div></footer>
      {ticketEvent && <SchoolTicketModal school={school} event={ticketEvent} onClose={() => setTicketEvent(null)} />}
    </div>
  );
}
