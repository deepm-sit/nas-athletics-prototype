"use client";

import type { District, SchoolConfig } from "@/lib/data";
import { DistrictHeroSlider } from "@/components/district-hero-slider";
import { PhotoGalleryGrid } from "@/components/photo-gallery-lightbox";
import {
  DISTRICT_ACHIEVEMENTS,
  DISTRICT_DEPARTMENTS,
  DISTRICT_EVENTS,
  DISTRICT_GALLERY,
  DISTRICT_NEWS,
  DISTRICT_PILLARS,
  DISTRICT_QUICK_LINKS,
  DISTRICT_VIDEOS,
} from "@/components/template-data-helpers";

export interface DistrictTplProps {
  district: District;
  schools: SchoolConfig[];
  initials: string;
}

function DistrictAd({ districtName, initials }: { districtName: string; initials: string }) {
  return (
    <section className="t01-ad-band" aria-label="Featured advertisement">
      <div className="container">
        <a className="v2-partner-banner" href="#d-schools">
          <span className="v2-partner-left"><span className="district-web-seal">{initials}</span><b>CAA<small>NAS NETWORK</small></b></span>
          <strong className="v2-partner-headline">YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.</strong>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="v2-partner-photo" src="/images/gallery/nano-football.jpg" alt="Partner" />
          <span className="v2-partner-right"><small>Advertise across {districtName} platforms.</small><i>VIEW PACKAGES →</i></span>
        </a>
      </div>
    </section>
  );
}

/* ============================================================================
   01 · STADIUM THUNDER (District)
   ============================================================================ */
export function DistrictStadiumThunderTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t01-wrap">
      <header className="t01-header">
        <div className="container t01-header-top">
          <a href="#top" className="t01-brand">
            <span className="district-web-seal">{initials}</span>
            <div><strong>{district.name.toUpperCase()}</strong><small>YOUR FUTURE. OUR FOCUS.</small></div>
          </a>
          <nav aria-label="District navigation">
            <a href="#d-portals">PORTALS</a>
            <a href="#d-videos">VIDEOS</a>
            <a href="#d-depts">DEPARTMENTS</a>
            <a href="#d-news">NEWS</a>
            <a href="#d-gallery">PHOTOS</a>
            <a href="#d-schools">SCHOOLS</a>
          </nav>
        </div>
      </header>

      <div className="district-ticker-bar">
        <span className="district-ticker-badge">LIVE UPDATES</span>
        <div className="district-ticker-track">
          <div className="district-ticker-items">
            <span>2027–28 Student Enrollment Open</span><i>•</i>
            <span>Board Meeting: Jan 25 at 6:00 PM</span><i>•</i>
            <span>Spring Sports Physicals Deadline: Feb 2</span>
          </div>
        </div>
      </div>

      <DistrictHeroSlider
        districtName={district.name}
        city={district.city}
        state={district.state}
        zoneHref="#d-schools"
        campusCount={schools.length || district.schools}
        athleteCount={district.athletes}
      />

      <section className="district-impact-strip">
        <div className="container district-impact-grid">
          {DISTRICT_ACHIEVEMENTS.map((a) => (
            <div className="district-impact-card" key={a.label}><strong>{a.value}</strong><b>{a.label}</b><small>{a.detail}</small></div>
          ))}
        </div>
      </section>

      <DistrictAd districtName={district.name} initials={initials} />

      <section id="d-portals" className="t01-schedule-band">
        <div className="container">
          <div className="t01-sec-head"><h2>QUICK LINKS HUB</h2></div>
          <div className="district-quick-grid">
            {DISTRICT_QUICK_LINKS.map((q) => (
              <a className="district-quick-card" href="#d-news" key={q.title}><div><h3>{q.title}</h3><p>{q.desc}</p></div></a>
            ))}
          </div>
        </div>
      </section>

      <section id="d-videos" className="t01-video-theater">
        <div className="container">
          <div className="t01-sec-head t01-sec-head-light"><h2>DISTRICT VIDEO SPOTLIGHT</h2></div>
          <div className="t01-video-grid">
            {DISTRICT_VIDEOS.map((v) => (
              <article className="t01-video-card" key={v.title}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.tag}</span></div>
                <div className="t01-video-meta"><small>{v.duration}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d-depts" className="t01-sports-ribbon">
        <div className="container">
          <div className="t01-sec-head"><h2>ACADEMIC DEPARTMENTS &amp; STRATEGIC PLAN</h2></div>
          <div className="t01-sports-grid">
            {DISTRICT_DEPARTMENTS.map((d) => (
              <div className="t01-sport-pill" key={d.title}><span>{d.code}</span><strong>{d.title}</strong><small>{d.desc}</small></div>
            ))}
          </div>
          <div className="t01-sports-grid" style={{ marginTop: 18 }}>
            {DISTRICT_PILLARS.map((p) => (
              <div className="t01-sport-pill" key={p.code}><span>PILLAR {p.code}</span><strong>{p.title}</strong><small>{p.detail}</small></div>
            ))}
          </div>
        </div>
      </section>

      <section id="d-news" className="t01-split-media">
        <div className="container t01-split-grid">
          <div>
            <div className="t01-sec-head"><h2>NEWS &amp; CALENDAR</h2></div>
            <div className="t01-news-stack">
              {DISTRICT_NEWS.map((n) => (
                <article className="t01-news-row" key={n.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={n.image} alt={n.title} />
                  <div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div id="d-gallery">
            <div className="t01-sec-head"><h2>DISTRICT PHOTO HIGHLIGHTS</h2></div>
            <PhotoGalleryGrid items={DISTRICT_GALLERY} />
          </div>
        </div>
      </section>

      <section id="d-schools" className="t01-schedule-band">
        <div className="container">
          <div className="t01-sec-head"><h2>DISTRICT SCHOOLS</h2></div>
          <div className="district-schools-grid">
            {schools.map((s) => (
              <div className="district-school-card" key={s.id}>
                <span className="district-school-swatch" style={{ background: s.theme.primaryColor }}>{s.shortName.slice(0, 1)}</span>
                <div><strong>{s.name}</strong><small>{s.city}, {s.state}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="t01-footer">
        <div className="container t01-footer-inner">
          <div><strong>{district.name}</strong><small>{district.city}, {district.state}</small></div>
          <div><a href="#d-portals">Portals</a> · <a href="#d-videos">Videos</a> · <a href="#d-news">News</a> · <a href="#d-schools">Schools</a></div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
   02 · STREET LEAGUE (District)
   ============================================================================ */
export function DistrictStreetLeagueTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t02-wrap">
      <div className="t02-tape"><span>{district.name.toUpperCase()}</span><i>★</i><span>{schools.length || district.schools} CAMPUSES</span><i>★</i><span>{district.athletes.toLocaleString()}+ ATHLETES</span></div>
      <header className="t02-header">
        <div className="container t02-header-inner">
          <a href="#top" className="t02-brand"><span className="district-web-seal">{initials}</span><span>{district.name.toUpperCase()}</span></a>
          <nav aria-label="District Street navigation"><a href="#d-portals">PORTALS</a><a href="#d-news">NEWS</a><a href="#d-gallery">ZINE</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section className="t02-hero">
        <div className="container t02-hero-grid">
          <div className="t02-hero-left">
            <span className="t02-sticker-tag">{district.city.toUpperCase()}, {district.state.toUpperCase()}</span>
            <h1>YOUR FUTURE.<br /><span>OUR FOCUS.</span></h1>
            <p>{district.name} connects every campus, classroom, and stadium with relentless energy.</p>
          </div>
          <div className="t02-hero-collage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="t02-img-main" src="/images/gallery/nano-football.jpg" alt={district.name} />
            <div className="t02-collage-badge"><strong>{schools.length || district.schools} SCHOOLS</strong></div>
          </div>
        </div>
      </section>

      <DistrictAd districtName={district.name} initials={initials} />

      <section id="d-portals" className="t02-section">
        <div className="container">
          <h2 className="t02-heading">PORTALS &amp; SERVICES</h2>
          <div className="t02-deck-row">
            {DISTRICT_QUICK_LINKS.map((q) => (
              <div className="t02-hard-card" key={q.title}><h3>{q.title}</h3><p>{q.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="d-news" className="t02-section t02-halftone">
        <div className="container">
          <h2 className="t02-heading">HEADLINES &amp; EVENTS</h2>
          <div className="t02-news-stagger">
            {DISTRICT_NEWS.map((n) => (
              <article className="t02-hard-card" key={n.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="t02-news-img" src={n.image} alt={n.title} />
                <span className="t02-card-tag">{n.category}</span>
                <h3>{n.title}</h3><p>{n.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d-gallery" className="t02-section">
        <div className="container">
          <h2 className="t02-heading">DISTRICT PHOTO ZINE</h2>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <section id="d-schools" className="t02-section t02-halftone">
        <div className="container">
          <h2 className="t02-heading">PARTICIPATING SCHOOLS</h2>
          <div className="t02-tag-wall">
            {schools.map((s) => (<div className="t02-sport-tag" key={s.id}>{s.name}</div>))}
          </div>
        </div>
      </section>

      <footer className="t02-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}

/* ============================================================================
   03 · SPORTS BROADCAST (District)
   ============================================================================ */
export function DistrictSportsBroadcastTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t03-wrap">
      <div className="t03-chyron">
        <div className="container t03-chyron-inner">
          <span className="t03-live-pill">● DISTRICT NETWORK</span>
          <div className="t03-chyron-scroll">
            {DISTRICT_EVENTS.map((e) => (<span key={e.title}><b>{e.month} {e.day}:</b> {e.title}</span>))}
          </div>
        </div>
      </div>

      <header className="t03-header">
        <div className="container t03-header-inner">
          <a href="#top" className="t03-brand"><span className="district-web-seal">{initials}</span><span>{district.name.toUpperCase()} <em>TV</em></span></a>
          <nav aria-label="Broadcast navigation"><a href="#d-desk">DESK</a><a href="#d-videos">REPLAYS</a><a href="#d-gallery">PHOTOS</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section id="d-desk" className="t03-desk-hero">
        <div className="container t03-desk-grid">
          <div className="t03-main-feed">
            <video src="/videos/football.mp4" poster="/images/gallery/nano-football.jpg" controls muted playsInline />
            <div className="t03-feed-caption">
              <span>DISTRICT SHOWCASE</span>
              <h1>{district.name}</h1>
              <p>Empowering every student across {schools.length || district.schools} campuses.</p>
            </div>
          </div>
          <aside className="t03-desk-queue">
            <h3>DISTRICT CALENDAR WIRE</h3>
            <div className="t03-queue-list">
              {DISTRICT_EVENTS.map((e) => (
                <div className="t03-queue-item" key={e.title}><div><small>{e.month} {e.day}</small><strong>{e.title}</strong></div><b>{e.detail}</b></div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <DistrictAd districtName={district.name} initials={initials} />

      <section id="d-videos" className="t03-section">
        <div className="container">
          <h2 className="t03-sec-title">VIDEO SPOTLIGHT</h2>
          <div className="t01-video-grid">
            {DISTRICT_VIDEOS.map((v) => (
              <article className="t03-replay-card" key={v.title}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.tag}</span></div>
                <div className="t03-replay-body"><small>{v.duration}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d-gallery" className="t03-section t03-alt">
        <div className="container">
          <h2 className="t03-sec-title">PHOTO WIRE</h2>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <section id="d-schools" className="t03-section">
        <div className="container">
          <h2 className="t03-sec-title">DISTRICT SCHOOLS</h2>
          <div className="district-schools-grid">
            {schools.map((s) => (
              <div className="district-school-card" key={s.id}>
                <span className="district-school-swatch" style={{ background: s.theme.primaryColor }}>{s.shortName.slice(0, 1)}</span>
                <div><strong>{s.name}</strong><small>{s.city}, {s.state}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="t03-footer"><div className="container"><strong>{district.name} Broadcast</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}

/* ============================================================================
   04 · VARSITY HERITAGE (District)
   ============================================================================ */
export function DistrictVarsityHeritageTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t04-wrap">
      <header className="t04-header">
        <div className="container t04-top-meta"><span>{district.city.toUpperCase()}, {district.state.toUpperCase()}</span><span>{schools.length || district.schools} CAMPUSES</span></div>
        <div className="container t04-mast"><span className="district-web-seal">{initials}</span><div><h1>{district.name.toUpperCase()}</h1><small>YOUR FUTURE. OUR FOCUS.</small></div></div>
        <nav className="container t04-nav"><a href="#d-ledger">CALENDAR</a><a href="#d-depts">DEPARTMENTS</a><a href="#d-gallery">GALLERY</a><a href="#d-schools">SCHOOLS</a></nav>
      </header>

      <section className="t04-hero">
        <div className="container t04-hero-frame">
          <div className="t04-hero-copy">
            <span className="t04-pennant-tag">STRATEGIC EXCELLENCE</span>
            <h2>CHAMPIONING EVERY STUDENT</h2>
            <p>Serving {district.athletes.toLocaleString()}+ student-athletes and learners across {district.name}.</p>
          </div>
          <div className="t04-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery/nano-football.jpg" alt={district.name} />
          </div>
        </div>
      </section>

      <section id="d-depts" className="t04-pennant-strip">
        <div className="container t04-pennant-row">
          {DISTRICT_DEPARTMENTS.map((d) => (<div className="t04-pennant" key={d.title}><span>{d.code}</span><strong>{d.title}</strong></div>))}
        </div>
      </section>

      <DistrictAd districtName={district.name} initials={initials} />

      <section id="d-ledger" className="t04-section">
        <div className="container t04-ledger-grid">
          <div className="t04-ledger-box">
            <h3>DISTRICT CALENDAR LEDGER</h3>
            {DISTRICT_EVENTS.map((e) => (
              <div className="t04-ledger-row" key={e.title}><div><small>{e.month} {e.day}</small><strong>{e.title}</strong></div><b>{e.detail}</b></div>
            ))}
          </div>
          <div className="t04-feature-news">
            <h3>DISTRICT HEADLINES</h3>
            {DISTRICT_NEWS.map((n) => (<article className="t04-news-item" key={n.title}><small>{n.category} · {n.date}</small><h4>{n.title}</h4><p>{n.summary}</p></article>))}
          </div>
        </div>
      </section>

      <section id="d-gallery" className="t04-section">
        <div className="container"><h2 className="t04-sec-head">DISTRICT PHOTO ARCHIVE</h2><PhotoGalleryGrid items={DISTRICT_GALLERY} /></div>
      </section>

      <section id="d-schools" className="t04-section t04-patrons">
        <div className="container">
          <h2 className="t04-sec-head">MEMBER CAMPUSES</h2>
          <div className="district-schools-grid">
            {schools.map((s) => (
              <div className="district-school-card" key={s.id}>
                <span className="district-school-swatch" style={{ background: s.theme.primaryColor }}>{s.shortName.slice(0, 1)}</span>
                <div><strong>{s.name}</strong><small>{s.city}, {s.state}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="t04-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}

/* ============================================================================
   05 · VELOCITY (District)
   ============================================================================ */
export function DistrictVelocityTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t05-wrap">
      <header className="t05-header">
        <div className="container t05-header-inner">
          <a href="#top" className="t05-brand"><span className="district-web-seal">{initials}</span><span>{district.name.toUpperCase()}</span></a>
          <nav aria-label="Velocity navigation"><a href="#d-rail">PORTALS</a><a href="#d-media">VIDEOS</a><a href="#d-gallery">PHOTOS</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section className="t05-hero">
        <div className="t05-speed-lines" aria-hidden="true" />
        <div className="container t05-hero-grid">
          <div className="t05-hero-copy">
            <span className="t05-kicker">{district.city}, {district.state}</span>
            <h1>FORWARD.<br /><em>FAST.</em><br />FOCUSED.</h1>
            <p>{district.name} — {schools.length || district.schools} campuses moving student achievement forward.</p>
          </div>
          <div className="t05-hero-cut">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery/nano-tennis.jpg" alt={district.name} />
          </div>
        </div>
      </section>

      <DistrictAd districtName={district.name} initials={initials} />

      <section id="d-rail" className="t05-section">
        <div className="container">
          <h2 className="t05-title">QUICK LINKS</h2>
          <div className="t01-schedule-row">
            {DISTRICT_QUICK_LINKS.slice(0, 4).map((q) => (<article className="t05-slant-card" key={q.title}><h3>{q.title}</h3><p>{q.desc}</p></article>))}
          </div>
        </div>
      </section>

      <section id="d-media" className="t05-section t05-dark">
        <div className="container">
          <h2 className="t05-title t05-title-light">DISTRICT VIDEO SPOTLIGHT</h2>
          <div className="t01-video-grid">
            {DISTRICT_VIDEOS.map((v) => (
              <article className="t01-video-card" key={v.title}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.tag}</span></div>
                <div className="t01-video-meta"><small>{v.duration}</small><h3>{v.title}</h3></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d-gallery" className="t05-section">
        <div className="container"><h2 className="t05-title">PHOTO HIGHLIGHTS</h2><PhotoGalleryGrid items={DISTRICT_GALLERY} /></div>
      </section>

      <section id="d-schools" className="t05-section t05-alt">
        <div className="container">
          <h2 className="t05-title">DISTRICT SCHOOLS</h2>
          <div className="district-schools-grid">
            {schools.map((s) => (
              <div className="district-school-card" key={s.id}>
                <span className="district-school-swatch" style={{ background: s.theme.primaryColor }}>{s.shortName.slice(0, 1)}</span>
                <div><strong>{s.name}</strong><small>{s.city}, {s.state}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="t05-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}
