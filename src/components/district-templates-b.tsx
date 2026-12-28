"use client";

import { useState } from "react";
import { PhotoGalleryGrid } from "@/components/photo-gallery-lightbox";
import {
  DISTRICT_ACHIEVEMENTS,
  DISTRICT_DEPARTMENTS,
  DISTRICT_EVENTS,
  DISTRICT_GALLERY,
  DISTRICT_NEWS,
  DISTRICT_QUICK_LINKS,
  DISTRICT_VIDEOS,
} from "@/components/template-data-helpers";
import type { DistrictTplProps } from "@/components/district-templates-a";

function DistrictBanner({ districtName, initials }: { districtName: string; initials: string }) {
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
   06 · MASCOT NATION (District)
   ============================================================================ */
export function DistrictMascotNationTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t06-wrap">
      <header className="t06-header">
        <div className="container t06-header-inner">
          <nav><a href="#d-portals">PORTALS</a><a href="#d-depts">PROGRAMS</a></nav>
          <a href="#top" className="t06-center-crest"><span className="district-web-seal">{initials}</span><strong>{district.name.toUpperCase()}</strong></a>
          <nav><a href="#d-gallery">PHOTOS</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section className="t06-hero">
        <div className="t06-radial" aria-hidden="true" />
        <div className="container t06-hero-inner">
          <span className="t06-pill">{district.city}, {district.state}</span>
          <h1>ONE DISTRICT. <em>UNSTOPPABLE.</em></h1>
          <p>{district.name} unites {schools.length || district.schools} campuses and {district.athletes.toLocaleString()}+ student-athletes.</p>
        </div>
      </section>

      <DistrictBanner districtName={district.name} initials={initials} />

      <section id="d-portals" className="t06-section">
        <div className="container">
          <h2 className="t06-sec-title">FAMILY PORTALS</h2>
          <div className="district-quick-grid">
            {DISTRICT_QUICK_LINKS.map((q) => (<div className="district-quick-card" key={q.title}><div><h3>{q.title}</h3><p>{q.desc}</p></div></div>))}
          </div>
        </div>
      </section>

      <section id="d-depts" className="t06-section t06-alt">
        <div className="container">
          <h2 className="t06-sec-title">DEPARTMENTS &amp; NEWS</h2>
          <div className="t01-sports-grid" style={{ marginBottom: 24 }}>
            {DISTRICT_DEPARTMENTS.map((d) => (<div className="t06-sport-card" key={d.title}><span>{d.code}</span><strong>{d.title}</strong><small>{d.desc}</small></div>))}
          </div>
          <div className="t02-news-stagger">
            {DISTRICT_NEWS.map((n) => (
              <article className="t01-news-row" key={n.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.image} alt={n.title} />
                <div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d-gallery" className="t06-section">
        <div className="container"><h2 className="t06-sec-title">PHOTO HIGHLIGHTS</h2><PhotoGalleryGrid items={DISTRICT_GALLERY} /></div>
      </section>

      <section id="d-schools" className="t06-section t06-alt">
        <div className="container">
          <h2 className="t06-sec-title">DISTRICT SCHOOLS</h2>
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

      <footer className="t06-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}

/* ============================================================================
   07 · ATHLETIC EDITORIAL (District)
   ============================================================================ */
export function DistrictAthleticEditorialTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t07-wrap">
      <header className="t07-header">
        <div className="container t07-header-inner">
          <a href="#top" className="t07-brand"><span className="district-web-seal">{initials}</span><span>{district.name.toUpperCase()} JOURNAL</span></a>
          <nav><a href="#d-cover">COVER</a><a href="#d-stories">HEADLINES</a><a href="#d-gallery">GALLERY</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section id="d-cover" className="t07-hero">
        <div className="container t07-cover-grid">
          <div className="t07-cover-main">
            <span className="t07-issue">2027 EDITION · {district.city.toUpperCase()}</span>
            <h1>{DISTRICT_NEWS[0].title}</h1>
            <p>{DISTRICT_NEWS[0].summary}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery/nano-football.jpg" alt={district.name} />
          </div>
          <aside className="t07-cover-rail">
            <h3>DISTRICT CALENDAR</h3>
            {DISTRICT_EVENTS.map((e) => (
              <div className="t07-rail-item" key={e.title}><small>{e.month} {e.day}</small><strong>{e.title}</strong><span>{e.detail}</span></div>
            ))}
          </aside>
        </div>
      </section>

      <section id="d-stories" className="t07-section">
        <div className="container">
          <h2 className="t07-sec-title">FEATURED UPDATES</h2>
          <div className="t07-numbered-grid">
            {DISTRICT_NEWS.map((n, i) => (
              <article className="t07-num-card" key={n.title}>
                <span className="t07-num">0{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.image} alt={n.title} />
                <small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DistrictBanner districtName={district.name} initials={initials} />

      <section id="d-gallery" className="t07-section">
        <div className="container"><h2 className="t07-sec-title">PHOTOGRAPHY SPREAD</h2><PhotoGalleryGrid items={DISTRICT_GALLERY} /></div>
      </section>

      <section id="d-schools" className="t07-section t07-alt">
        <div className="container">
          <h2 className="t07-sec-title">MEMBER SCHOOLS</h2>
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

      <footer className="t07-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}

/* ============================================================================
   08 · NEON ARENA (District)
   ============================================================================ */
export function DistrictNeonArenaTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t08-wrap">
      <header className="t08-header">
        <div className="container t08-header-inner">
          <a href="#top" className="t08-brand"><span className="district-web-seal">{initials}</span><span>{district.name.toUpperCase()}</span></a>
          <nav><a href="#d-portals">PORTALS</a><a href="#d-videos">STREAMS</a><a href="#d-gallery">GALLERY</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section className="t08-hero">
        <div className="t08-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/gallery/nano-football.jpg" alt="" />
        </div>
        <div className="container t08-hero-inner">
          <span className="t08-badge">{district.city.toUpperCase()}, {district.state.toUpperCase()}</span>
          <h1>{district.name.toUpperCase()}</h1>
          <p>Digital athletics and campus network.</p>
          <div className="t08-stats">
            {DISTRICT_ACHIEVEMENTS.slice(0, 3).map((a) => (<div key={a.label}><strong>{a.value}</strong><span>{a.label}</span></div>))}
          </div>
        </div>
      </section>

      <section id="d-portals" className="t08-section">
        <div className="container">
          <h2 className="t08-sec-title">FAMILY PORTALS</h2>
          <div className="t01-schedule-row">
            {DISTRICT_QUICK_LINKS.slice(0, 4).map((q) => (<div className="t08-card" key={q.title}><h3>{q.title}</h3><p>{q.desc}</p></div>))}
          </div>
        </div>
      </section>

      <DistrictBanner districtName={district.name} initials={initials} />

      <section id="d-videos" className="t08-section">
        <div className="container">
          <h2 className="t08-sec-title">DISTRICT STREAMS</h2>
          <div className="t01-video-grid">
            {DISTRICT_VIDEOS.map((v) => (
              <article className="t08-card" key={v.title}>
                <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.tag}</span></div>
                <h3>{v.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d-gallery" className="t08-section">
        <div className="container"><h2 className="t08-sec-title">ARENA GALLERY</h2><PhotoGalleryGrid items={DISTRICT_GALLERY} /></div>
      </section>

      <section id="d-schools" className="t08-section">
        <div className="container">
          <h2 className="t08-sec-title">DISTRICT SCHOOLS</h2>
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

      <footer className="t08-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}

/* ============================================================================
   09 · CHAMPIONSHIP CULTURE (District)
   ============================================================================ */
export function DistrictChampionshipCultureTemplate({ district, schools, initials }: DistrictTplProps) {
  return (
    <div className="t09-wrap">
      <div className="t09-trophy-bar">
        <div className="container t09-trophy-inner">
          <span>🏆 {district.name.toUpperCase()} · {district.athletes.toLocaleString()}+ STUDENT-ATHLETES</span>
          <span>{schools.length || district.schools} CAMPUSES</span>
        </div>
      </div>

      <header className="t09-header">
        <div className="container t09-header-inner">
          <a href="#top" className="t09-brand"><span className="district-web-seal">{initials}</span><span>{district.name.toUpperCase()}</span></a>
          <nav><a href="#d-events">CALENDAR</a><a href="#d-videos">VIDEOS</a><a href="#d-gallery">GALLERY</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section className="t09-hero">
        <div className="container t09-hero-inner">
          <span className="t09-kicker">{district.city.toUpperCase()}, {district.state.toUpperCase()}</span>
          <h1>RAISE THE STANDARD.</h1>
          <p>{district.name} celebrates academic rigor, campus safety, and championship extracurriculars.</p>
        </div>
      </section>

      <section id="d-events" className="t09-timeline-band">
        <div className="container">
          <div className="t01-sports-grid">
            {DISTRICT_EVENTS.map((e) => (<div className="t09-sport-card" key={e.title}><span>{e.month} {e.day}</span><strong>{e.title}</strong><small>{e.detail}</small></div>))}
          </div>
        </div>
      </section>

      <DistrictBanner districtName={district.name} initials={initials} />

      <section id="d-videos" className="t09-section t09-dark">
        <div className="container">
          <h2 className="t09-sec-title t09-light">DISTRICT VIDEO SPOTLIGHT</h2>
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

      <section id="d-gallery" className="t09-section">
        <div className="container"><h2 className="t09-sec-title">PHOTO HIGHLIGHTS</h2><PhotoGalleryGrid items={DISTRICT_GALLERY} /></div>
      </section>

      <section id="d-schools" className="t09-section t09-alt">
        <div className="container">
          <h2 className="t09-sec-title">DISTRICT SCHOOLS</h2>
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

      <footer className="t09-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}

/* ============================================================================
   10 · PRO ATHLETICS (District)
   ============================================================================ */
export function DistrictProAthleticsTemplate({ district, schools, initials }: DistrictTplProps) {
  const [mode, setMode] = useState<"portals" | "media">("portals");

  return (
    <div className="t10-wrap">
      <header className="t10-header">
        <div className="container t10-header-inner">
          <a href="#top" className="t10-brand"><span className="district-web-seal">{initials}</span><span>{district.name.toUpperCase()}</span></a>
          <nav><a href="#d-hub">HUB</a><a href="#d-gallery">PHOTOS</a><a href="#d-news">NEWS</a><a href="#d-schools">SCHOOLS</a></nav>
        </div>
      </header>

      <section className="t10-hero">
        <div className="t10-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/gallery/nano-football.jpg" alt="" />
        </div>
        <div className="container t10-hero-grid">
          <div className="t10-hero-left">
            <span className="district-web-seal" style={{ width: 64, height: 64, fontSize: 22 }}>{initials}</span>
            <h1>{district.name.toUpperCase()}</h1>
            <p>{district.city.toUpperCase()}, {district.state.toUpperCase()} · {schools.length || district.schools} CAMPUSES</p>
          </div>
          <div className="t10-countdown-card">
            <span>NEXT DISTRICT EVENT</span>
            <strong>{DISTRICT_EVENTS[1].month} {DISTRICT_EVENTS[1].day}</strong>
            <small>{DISTRICT_EVENTS[1].title}</small>
            <a className="t10-btn" href="#d-news">VIEW CALENDAR</a>
          </div>
        </div>
      </section>

      <DistrictBanner districtName={district.name} initials={initials} />

      <section id="d-hub" className="t10-section">
        <div className="container">
          <div className="t10-hub-head">
            <h2>DISTRICT PORTAL HUB</h2>
            <div className="t10-toggle">
              <button type="button" className={mode === "portals" ? "is-active" : ""} onClick={() => setMode("portals")}>Quick Links</button>
              <button type="button" className={mode === "media" ? "is-active" : ""} onClick={() => setMode("media")}>Video Spotlight</button>
            </div>
          </div>

          {mode === "portals" ? (
            <div className="district-quick-grid">
              {DISTRICT_QUICK_LINKS.map((q) => (<div className="district-quick-card" key={q.title}><div><h3>{q.title}</h3><p>{q.desc}</p></div></div>))}
            </div>
          ) : (
            <div className="t01-video-grid">
              {DISTRICT_VIDEOS.map((v) => (
                <article className="t01-video-card" key={v.title}>
                  <div className="t01-video-box"><video src={v.video} poster={v.poster} controls muted playsInline preload="metadata" /><span>{v.tag}</span></div>
                  <div className="t01-video-meta"><small>{v.duration}</small><h3>{v.title}</h3></div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="d-gallery" className="t10-section t10-alt">
        <div className="container"><h2 className="t10-sec-title">PHOTO HIGHLIGHTS</h2><PhotoGalleryGrid items={DISTRICT_GALLERY} /></div>
      </section>

      <section id="d-news" className="t10-section">
        <div className="container">
          <h2 className="t10-sec-title">DISTRICT NEWS</h2>
          <div className="t02-news-stagger">
            {DISTRICT_NEWS.map((n) => (
              <article className="t01-news-row" key={n.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.image} alt={n.title} />
                <div><small>{n.category} · {n.date}</small><h3>{n.title}</h3><p>{n.summary}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d-schools" className="t10-section t10-alt">
        <div className="container">
          <h2 className="t10-sec-title">DISTRICT SCHOOLS</h2>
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

      <footer className="t10-footer"><div className="container"><strong>{district.name}</strong><span>{district.city}, {district.state}</span></div></footer>
    </div>
  );
}
