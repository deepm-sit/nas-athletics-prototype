"use client";

import { useState } from "react";
import type { District, SchoolConfig } from "@/lib/data";
import { PhotoGalleryGrid } from "@/components/photo-gallery-lightbox";

interface DistrictExtraProps {
  district: District;
  schools: SchoolConfig[];
  initials: string;
}

const QUICK_LINKS = [
  { title: "Student Enrollment", desc: "New student registration, school assignment & zoning maps." },
  { title: "Parent & Student Portal", desc: "Access Infinite Campus, NCEdCloud, grades & attendance." },
  { title: "School Nutrition & Menus", desc: "Monthly cafeteria menus, meal accounts & free/reduced forms." },
  { title: "Bus & Transportation", desc: "Route schedules, stop lookup & daily transportation updates." },
  { title: "Staff Directory & Careers", desc: "Explore teaching, coaching & district support openings." },
  { title: "Transcripts & Records", desc: "Request official student transcripts & public records." },
];

const DISTRICT_VIDEOS = [
  { title: "2027 District Showcase & Campus Spirit", tag: "District Spotlight", video: "/videos/football.mp4", poster: "/images/sports/football.jpg" },
  { title: "Student-Athlete Academic & Court Excellence", tag: "Athletics & Academics", video: "/videos/basketball.mp4", poster: "/images/sports/basketball.jpg" },
  { title: "Spring Track, Field & Community Pride", tag: "Campus Life", video: "/videos/track.mp4", poster: "/images/sports/track.jpg" },
];

const DISTRICT_NEWS = [
  { category: "Superintendent Update", date: "January 14, 2027", title: "Preparing Future-Ready Students Across Every Campus", summary: "District leadership highlights new STEM labs, literacy initiatives, and expanded student-athlete academic support.", image: "/images/gallery/nano-volleyball.jpg" },
  { category: "Academic Calendar", date: "January 10, 2027", title: "2027 Spring Semester & Testing Schedule Released", summary: "Families can review upcoming teacher workdays, early release dates, and spring athletics registration deadlines.", image: "/images/gallery/nano-tennis.jpg" },
  { category: "District Athletics", date: "January 06, 2027", title: "Winter Conference Championships & Student Recognition", summary: "Celebrating varsity and middle school teams representing our district with sportsmanship and academic excellence.", image: "/images/gallery/nano-baseball.jpg" },
];

const DISTRICT_GALLERY = [
  { image: "/images/gallery/nano-football.jpg", title: "Friday Night Stadium Action", tag: "Varsity Football" },
  { image: "/images/gallery/nano-baseball.jpg", title: "Spring Diamond Playoffs", tag: "Baseball" },
  { image: "/images/gallery/nano-volleyball.jpg", title: "Packed Home Gymnasiums", tag: "Volleyball" },
  { image: "/images/gallery/nano-tennis.jpg", title: "Conference Court Finals", tag: "Tennis" },
];

const DISTRICT_EVENTS = [
  { month: "JAN", day: "18", title: "Martin Luther King Jr. Holiday", detail: "No school · District offices closed" },
  { month: "JAN", day: "25", title: "Board of Education Meeting", detail: "6:00 PM · Central Office Boardroom" },
  { month: "FEB", day: "02", title: "Spring Sports Physicals Deadline", detail: "All High & Middle School Programs" },
  { month: "FEB", day: "14", title: "Teacher Workday / Early Release", detail: "Check campus bell schedules" },
];

function DistrictPartnerBanner({ districtName, initials }: { districtName: string; initials: string }) {
  return (
    <section className="tpl-gd-ad-wrap" aria-label="Featured advertisement">
      <div className="container">
        <a className="v2-partner-banner" href="#district-schools">
          <span className="v2-partner-left">
            <span className="district-web-seal">{initials}</span>
            <b>CAA<small>NAS NETWORK</small></b>
          </span>
          <strong className="v2-partner-headline">
            YOUR BRAND. EVERY<br />GAME. EVERY SCREEN.
          </strong>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="v2-partner-photo" src="/images/gallery/nano-football.jpg" alt="District sponsorship" />
          <span className="v2-partner-right">
            <small>Advertise across {districtName} platforms all season long.</small>
            <i>VIEW PACKAGES &amp; AVAILABILITY →</i>
          </span>
        </a>
      </div>
    </section>
  );
}

function DistrictSimpleFooter({ district }: { district: District }) {
  return (
    <footer className="district-web-footer">
      <div className="container district-web-footer-bottom">
        <span>© 2026 {district.name} · {district.city}, {district.state}</span>
        <span>Accessibility · Non-Discrimination Notice · Privacy</span>
      </div>
    </footer>
  );
}

/* ============================================================================
   05 · KINETIC SPLIT-SCREEN (District)
   ============================================================================ */
export function DistrictDynamicTemplate({ district, schools, initials }: DistrictExtraProps) {
  const [tab, setTab] = useState<"portals" | "news" | "calendar">("portals");

  return (
    <div className="tpl-kn-wrap">
      <header className="tpl-kn-header">
        <div className="container tpl-kn-nav-pill">
          <a href="#top" className="tpl-kn-brand">
            <span className="district-web-seal">{initials}</span>
            <strong>{district.name}</strong>
          </a>
          <nav aria-label="District kinetic navigation">
            <a href="#hub">District Hub</a>
            <a href="#district-videos">Videos</a>
            <a href="#district-gallery">Photos</a>
            <a href="#district-schools">Schools</a>
          </nav>
          <a className="tpl-kn-cta" href="#hub">Portals →</a>
        </div>
      </header>

      <section className="tpl-kn-hero">
        <div className="container tpl-kn-hero-grid">
          <div className="tpl-kn-hero-copy">
            <span className="tpl-kn-kicker">{district.city}, {district.state} · Public Schools</span>
            <h1>YOUR FUTURE.<br /><em>OUR FOCUS.</em></h1>
            <p>{district.name} empowers {district.athletes.toLocaleString()}+ student-athletes and learners across {schools.length || district.schools} campuses.</p>
            <div className="tpl-kn-actions">
              <a className="tpl-kn-btn-solid" href="#hub">Explore District Hub →</a>
              <a className="tpl-kn-btn-ghost" href="#district-schools">Browse Campuses</a>
            </div>
          </div>
          <div className="tpl-kn-hero-media">
            <video src="/videos/football.mp4" poster="/images/gallery/nano-football.jpg" autoPlay loop muted playsInline />
            <span className="tpl-kn-live-chip">● DISTRICT SHOWCASE</span>
          </div>
        </div>
      </section>

      <DistrictPartnerBanner districtName={district.name} initials={initials} />

      <section id="hub" className="tpl-kn-hub">
        <div className="container">
          <div className="tpl-kn-hub-head">
            <h2>DISTRICT HUB</h2>
            <div className="tpl-kn-tabs" role="tablist">
              <button type="button" className={tab === "portals" ? "is-active" : ""} onClick={() => setTab("portals")}>Quick Links</button>
              <button type="button" className={tab === "news" ? "is-active" : ""} onClick={() => setTab("news")}>News &amp; Updates</button>
              <button type="button" className={tab === "calendar" ? "is-active" : ""} onClick={() => setTab("calendar")}>Events Calendar</button>
            </div>
          </div>

          {tab === "portals" && (
            <div className="district-quick-grid">
              {QUICK_LINKS.map((item) => (
                <div className="district-quick-card" key={item.title}>
                  <div><h3>{item.title}</h3><p>{item.desc}</p></div>
                </div>
              ))}
            </div>
          )}

          {tab === "news" && (
            <div className="tpl-gd-news-grid">
              {DISTRICT_NEWS.map((story) => (
                <article className="tpl-gd-news-card" key={story.title}>
                  <div className="tpl-gd-news-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={story.image} alt={story.title} />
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

          {tab === "calendar" && (
            <div className="district-events-grid">
              {DISTRICT_EVENTS.map((evt) => (
                <div className="district-event-card" key={evt.title}>
                  <div className="district-event-meta"><span>{evt.month} {evt.day}</span></div>
                  <h3>{evt.title}</h3>
                  <p>{evt.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="district-gallery" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Gallery</span><h2>District Photo Highlights</h2></div></div>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <section id="district-schools" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Campuses</span><h2>District Schools</h2></div></div>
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

      <DistrictSimpleFooter district={district} />
    </div>
  );
}

/* ============================================================================
   06 · VARSITY BROADSHEET (District)
   ============================================================================ */
export function DistrictRetroTemplate({ district, schools, initials }: DistrictExtraProps) {
  const lead = DISTRICT_NEWS[0];
  return (
    <div className="tpl-mg-wrap">
      <header className="tpl-mg-masthead">
        <div className="container tpl-mg-mast-top">
          <span>{district.city.toUpperCase()}, {district.state.toUpperCase()}</span>
          <span className="district-web-seal">{initials}</span>
          <span>2026–27 EDITION</span>
        </div>
        <div className="container tpl-mg-mast-title">
          <h1>{district.name.toUpperCase()} DISPATCH</h1>
          <nav aria-label="District broadsheet navigation">
            <a href="#front-page">Headlines</a>
            <a href="#district-calendar">Calendar</a>
            <a href="#district-gallery">Photos</a>
            <a href="#district-schools">Schools</a>
          </nav>
        </div>
      </header>

      <section id="front-page" className="tpl-mg-hero">
        <div className="container tpl-mg-grid">
          <article className="tpl-mg-lead">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery/nano-football.jpg" alt={district.name} />
            <span className="tpl-mg-cat">{lead.category}</span>
            <h2>{lead.title}</h2>
            <p>{lead.summary}</p>
          </article>
          <aside id="district-calendar" className="tpl-mg-wire">
            <h3>DISTRICT CALENDAR</h3>
            <div className="tpl-mg-wire-list">
              {DISTRICT_EVENTS.map((evt) => (
                <div className="tpl-mg-wire-item" key={evt.title}>
                  <small>{evt.month} {evt.day}</small>
                  <strong>{evt.title}</strong>
                  <span>{evt.detail}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <DistrictPartnerBanner districtName={district.name} initials={initials} />

      <section id="district-gallery" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Photo Filmstrip</span><h2>District Photo Highlights</h2></div></div>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <section id="district-schools" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Directory</span><h2>District Schools</h2></div></div>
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

      <DistrictSimpleFooter district={district} />
    </div>
  );
}

/* ============================================================================
   07 · NEON ARENA (District)
   ============================================================================ */
export function DistrictCinematicTemplate({ district, schools, initials }: DistrictExtraProps) {
  return (
    <div className="tpl-cy-wrap">
      <header className="tpl-cy-header">
        <div className="container tpl-cy-header-inner">
          <a href="#top" className="tpl-cy-brand">
            <span className="district-web-seal">{initials}</span>
            <span>{district.name.toUpperCase()}</span>
          </a>
          <nav aria-label="District arena navigation">
            <a href="#quick-links">Portals</a>
            <a href="#district-gallery">Photos</a>
            <a href="#district-schools">Schools</a>
          </nav>
        </div>
      </header>

      <section className="tpl-cy-hero">
        <div className="tpl-cy-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/gallery/nano-football.jpg" alt="" />
        </div>
        <div className="container tpl-cy-hero-inner">
          <span className="tpl-cy-badge">{district.city.toUpperCase()}, {district.state.toUpperCase()}</span>
          <h1>{district.name.toUpperCase()}</h1>
          <p>Connected campuses, championship athletics, and family portals.</p>
          <div className="tpl-cy-stats">
            <div><strong>{schools.length || district.schools}</strong><span>Campuses</span></div>
            <div><strong>{district.athletes.toLocaleString()}+</strong><span>Student-Athletes</span></div>
            <div><strong>94.8%</strong><span>Graduation Rate</span></div>
          </div>
        </div>
      </section>

      <section id="quick-links" className="tpl-cy-section">
        <div className="container">
          <div className="tpl-cy-head"><h2>FAMILY PORTALS &amp; SERVICES</h2></div>
          <div className="district-events-grid">
            {QUICK_LINKS.map((item) => (
              <div className="tpl-cy-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DistrictPartnerBanner districtName={district.name} initials={initials} />

      <section id="district-gallery" className="tpl-cy-section">
        <div className="container">
          <div className="tpl-cy-head"><h2>DISTRICT PHOTO HIGHLIGHTS</h2></div>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <section id="district-schools" className="tpl-cy-section">
        <div className="container">
          <div className="tpl-cy-head"><h2>DISTRICT SCHOOLS</h2></div>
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

      <DistrictSimpleFooter district={district} />
    </div>
  );
}

/* ============================================================================
   08 · CAMPUS MOSAIC (District)
   ============================================================================ */
export function DistrictCampusTemplate({ district, schools, initials }: DistrictExtraProps) {
  return (
    <div className="tpl-ms-wrap">
      <header className="tpl-ms-header">
        <div className="container tpl-ms-header-inner">
          <a href="#top" className="tpl-ms-brand">
            <span className="district-web-seal">{initials}</span>
            <strong>{district.name}</strong>
          </a>
          <nav aria-label="District mosaic navigation">
            <a href="#quick-links">Portals</a>
            <a href="#district-news">News</a>
            <a href="#district-gallery">Photos</a>
            <a href="#district-schools">Schools</a>
          </nav>
        </div>
      </header>

      <section className="tpl-ms-hero">
        <div className="container tpl-ms-mosaic-grid">
          <div className="tpl-ms-hero-main">
            <span className="eyebrow">{district.city}, {district.state}</span>
            <h1>{district.name}</h1>
            <p>Empowering every student across {schools.length || district.schools} connected campuses.</p>
            <a className="button button-primary" href="#quick-links">Explore Family Portals →</a>
          </div>
          <div className="tpl-ms-tile-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery/nano-football.jpg" alt="Stadium" />
          </div>
          <div className="tpl-ms-tile-stat">
            <strong>94.8%</strong>
            <span>Graduation Rate</span>
          </div>
          <div className="tpl-ms-tile-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery/nano-volleyball.jpg" alt="Gymnasium" />
          </div>
        </div>
      </section>

      <DistrictPartnerBanner districtName={district.name} initials={initials} />

      <section id="quick-links" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Services</span><h2>Quick Links</h2></div></div>
          <div className="district-quick-grid">
            {QUICK_LINKS.map((item) => (
              <div className="district-quick-card" key={item.title}>
                <div><h3>{item.title}</h3><p>{item.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="district-gallery" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Gallery</span><h2>District Photo Highlights</h2></div></div>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <section id="district-schools" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Campuses</span><h2>District Schools</h2></div></div>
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

      <DistrictSimpleFooter district={district} />
    </div>
  );
}

/* ============================================================================
   09 · CHAMPIONSHIP TIMELINE (District)
   ============================================================================ */
export function DistrictStreetTemplate({ district, schools, initials }: DistrictExtraProps) {
  return (
    <div className="tpl-tl-wrap">
      <header className="tpl-tl-header">
        <div className="container tpl-tl-header-inner">
          <nav aria-label="Left nav"><a href="#events">Calendar</a><a href="#district-news">News</a></nav>
          <a href="#top" className="tpl-tl-center-crest">
            <span className="district-web-seal">{initials}</span>
            <span>{district.name}</span>
          </a>
          <nav aria-label="Right nav"><a href="#district-gallery">Photos</a><a href="#district-schools">Schools</a></nav>
        </div>
      </header>

      <section className="tpl-tl-hero">
        <div className="container tpl-tl-hero-inner">
          <span className="eyebrow">{district.city.toUpperCase()}, {district.state.toUpperCase()}</span>
          <h1>YOUR FUTURE. OUR FOCUS.</h1>
          <p>{district.name} — {schools.length || district.schools} Campuses · {district.athletes.toLocaleString()}+ Student-Athletes.</p>
        </div>
      </section>

      <section id="events" className="tpl-tl-strip">
        <div className="container">
          <div className="district-events-grid">
            {DISTRICT_EVENTS.map((evt) => (
              <div className="district-event-card" key={evt.title}>
                <div className="district-event-meta"><span>{evt.month} {evt.day}</span></div>
                <h3>{evt.title}</h3>
                <p>{evt.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DistrictPartnerBanner districtName={district.name} initials={initials} />

      <section id="district-gallery" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Gallery</span><h2>District Photo Highlights</h2></div></div>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <section id="district-schools" className="tpl-ed-section">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Campuses</span><h2>District Schools</h2></div></div>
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

      <DistrictSimpleFooter district={district} />
    </div>
  );
}

/* ============================================================================
   10 · HERITAGE PREP (District)
   ============================================================================ */
export function DistrictAcademicTemplate({ district, schools, initials }: DistrictExtraProps) {
  const [tab, setTab] = useState<"portals" | "news" | "schools">("portals");

  return (
    <div className="tpl-at-wrap">
      <header className="tpl-at-header">
        <div className="container tpl-at-header-inner">
          <a href="#top" className="tpl-at-brand">
            <span className="district-web-seal">{initials}</span>
            <div>
              <strong>{district.name}</strong>
              <small>Public School System · {district.city}, {district.state}</small>
            </div>
          </a>
          <nav aria-label="District heritage navigation">
            <a href="#showcase">Directory</a>
            <a href="#district-gallery">Photos</a>
          </nav>
        </div>
      </header>

      <section className="tpl-at-hero">
        <div className="container tpl-at-frame">
          <div className="tpl-at-frame-copy">
            <span className="eyebrow">Vision &amp; Excellence</span>
            <h1>{district.name}</h1>
            <p>Empowering every student with STEM innovation, fine arts, and championship athletics.</p>
          </div>
          <div className="tpl-at-frame-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/gallery/nano-football.jpg" alt={district.name} />
          </div>
        </div>
      </section>

      <DistrictPartnerBanner districtName={district.name} initials={initials} />

      <section id="showcase" className="tpl-ed-section">
        <div className="container">
          <div className="tpl-kn-hub-head">
            <h2>DISTRICT DIRECTORY</h2>
            <div className="tpl-kn-tabs" role="tablist">
              <button type="button" className={tab === "portals" ? "is-active" : ""} onClick={() => setTab("portals")}>Quick Links</button>
              <button type="button" className={tab === "news" ? "is-active" : ""} onClick={() => setTab("news")}>News</button>
              <button type="button" className={tab === "schools" ? "is-active" : ""} onClick={() => setTab("schools")}>Schools</button>
            </div>
          </div>

          {tab === "portals" && (
            <div className="district-quick-grid">
              {QUICK_LINKS.map((item) => (
                <div className="district-quick-card" key={item.title}>
                  <div><h3>{item.title}</h3><p>{item.desc}</p></div>
                </div>
              ))}
            </div>
          )}

          {tab === "news" && (
            <div className="tpl-gd-news-grid">
              {DISTRICT_NEWS.map((story) => (
                <article className="tpl-gd-news-card" key={story.title}>
                  <div className="tpl-gd-news-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={story.image} alt={story.title} />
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

          {tab === "schools" && (
            <div className="district-schools-grid">
              {schools.map((s) => (
                <div className="district-school-card" key={s.id}>
                  <span className="district-school-swatch" style={{ background: s.theme.primaryColor }}>{s.shortName.slice(0, 1)}</span>
                  <div><strong>{s.name}</strong><small>{s.city}, {s.state}</small></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="district-gallery" className="tpl-ed-section district-web-news-band">
        <div className="container">
          <div className="district-web-head"><div><span className="eyebrow">Gallery</span><h2>District Photo Highlights</h2></div></div>
          <PhotoGalleryGrid items={DISTRICT_GALLERY} />
        </div>
      </section>

      <DistrictSimpleFooter district={district} />
    </div>
  );
}
