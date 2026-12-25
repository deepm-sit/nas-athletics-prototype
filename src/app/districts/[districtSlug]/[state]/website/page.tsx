import Link from "next/link";
import { notFound } from "next/navigation";
import { districts, districtHref, schools } from "@/lib/data";
import { DistrictHeroSlider } from "@/components/district-hero-slider";

export const instant = false;

function DistrictQuickIcon({ kind }: { kind: string }) {
  if (kind === "enroll") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        <path d="M9 7h7M9 11h5" />
      </svg>
    );
  }
  if (kind === "portal") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    );
  }
  if (kind === "nutrition") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3v8a3 3 0 0 0 6 0V3M10 3v18M17 3v18M17 11h3V3" />
      </svg>
    );
  }
  if (kind === "bus") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="14" rx="3" />
        <path d="M4 11h16M8 18v2M16 18v2" />
        <circle cx="8" cy="14.5" r="1" />
        <circle cx="16" cy="14.5" r="1" />
      </svg>
    );
  }
  if (kind === "careers") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </svg>
  );
}

function DepartmentGraphic({ kind }: { kind: "stem" | "arts" | "cte" | "support" }) {
  if (kind === "stem") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(35 24 24)" />
        <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(-35 24 24)" />
        <circle cx="24" cy="24" r="3.5" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "arts") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M18 34V12l18-4v22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="34" r="4.5" fill="currentColor" />
        <circle cx="32" cy="30" r="4.5" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "cte") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M14 34 32 16M26 12l10 10-4 4-10-10zM10 30l8 8-6 2-2-2z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 40s-14-8.4-14-18a8 8 0 0 1 14-5.2A8 8 0 0 1 38 22c0 9.6-14 18-14 18Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M24 18v12M18 24h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

const QUICK_LINKS = [
  {
    kind: "enroll",
    title: "Student Enrollment",
    desc: "New student registration, school assignment & zoning maps.",
  },
  {
    kind: "portal",
    title: "Parent & Student Portal",
    desc: "Access Infinite Campus, NCEdCloud, grades & attendance.",
  },
  {
    kind: "nutrition",
    title: "School Nutrition & Menus",
    desc: "Monthly cafeteria menus, meal accounts & free/reduced forms.",
  },
  {
    kind: "bus",
    title: "Bus & Transportation",
    desc: "Route schedules, stop lookup & daily transportation updates.",
  },
  {
    kind: "careers",
    title: "Staff Directory & Careers",
    desc: "Explore teaching, coaching & district support openings.",
  },
  {
    kind: "records",
    title: "Transcripts & Records",
    desc: "Request official student transcripts & public records.",
  },
];

const DISTRICT_VIDEOS = [
  {
    title: "2027 District Showcase & Campus Spirit",
    tag: "District Spotlight",
    video: "/videos/football.mp4",
    poster: "/images/sports/football.jpg",
    duration: "0:05 · HD",
  },
  {
    title: "Student-Athlete Academic & Court Excellence",
    tag: "Athletics & Academics",
    video: "/videos/basketball.mp4",
    poster: "/images/sports/basketball.jpg",
    duration: "0:05 · HD",
  },
  {
    title: "Spring Track, Field & Community Pride",
    tag: "Campus Life",
    video: "/videos/track.mp4",
    poster: "/images/sports/track.jpg",
    duration: "0:05 · HD",
  },
];

const DEPARTMENTS = [
  {
    kind: "stem" as const,
    title: "Curriculum & STEM",
    desc: "Advanced placement, robotics labs, and 21st-century classroom innovation.",
  },
  {
    kind: "arts" as const,
    title: "Fine Arts & Music",
    desc: "Award-winning marching bands, choral ensembles, and visual arts showcases.",
  },
  {
    kind: "cte" as const,
    title: "Career & Technical Ed",
    desc: "Industry certifications, engineering pathways, and local apprenticeships.",
  },
  {
    kind: "support" as const,
    title: "Student Support Services",
    desc: "Dedicated counselors, wellness resources, and family engagement specialists.",
  },
];

const DISTRICT_NEWS = [
  {
    category: "Superintendent Update",
    date: "January 14, 2027",
    title: "Preparing Future-Ready Students Across Every Campus",
    summary:
      "District leadership highlights new STEM labs, literacy initiatives, and expanded student-athlete academic support.",
    image: "/images/gallery/nano-volleyball.jpg",
  },
  {
    category: "Academic Calendar",
    date: "January 10, 2027",
    title: "2027 Spring Semester & Testing Schedule Released",
    summary:
      "Families can review upcoming teacher workdays, early release dates, and spring athletics registration deadlines.",
    image: "/images/gallery/nano-tennis.jpg",
  },
  {
    category: "District Athletics",
    date: "January 06, 2027",
    title: "Winter Conference Championships & Student Recognition",
    summary:
      "Celebrating varsity and middle school teams representing our district with sportsmanship and academic excellence.",
    image: "/images/gallery/nano-baseball.jpg",
  },
];

const DISTRICT_ACHIEVEMENTS = [
  { value: "140+", label: "AP & Dual-Enrollment Courses", detail: "College credit pathways on campus" },
  { value: "85+", label: "Varsity & Middle School Teams", detail: "Fall, Winter & Spring competition" },
  { value: "$18.4M", label: "Scholarships Awarded", detail: "Class of 2026 academic & athletic awards" },
  { value: "60+", label: "Community & Booster Partners", detail: "Supporting classrooms and stadiums" },
];

const DISTRICT_STRATEGIC_PILLARS = [
  {
    code: "01",
    title: "Academic Rigor & STEM",
    detail: "1:1 student devices, robotics labs, and personalized literacy coaching.",
  },
  {
    code: "02",
    title: "Safe & Supportive Campuses",
    detail: "Dedicated counselors, modern security systems, and whole-child wellness.",
  },
  {
    code: "03",
    title: "Championship Extracurriculars",
    detail: "Competitive athletics, marching bands, JROTC, and visual arts showcases.",
  },
];

const DISTRICT_GALLERY_HIGHLIGHTS = [
  {
    image: "/images/gallery/nano-football.jpg",
    title: "Friday Night Stadium Action",
    tag: "Varsity Football",
  },
  {
    image: "/images/gallery/nano-baseball.jpg",
    title: "Spring Diamond Playoffs",
    tag: "Baseball",
  },
  {
    image: "/images/gallery/nano-volleyball.jpg",
    title: "Packed Home Gymnasiums",
    tag: "Volleyball",
  },
  {
    image: "/images/gallery/nano-tennis.jpg",
    title: "Conference Court Finals",
    tag: "Tennis",
  },
];

const DISTRICT_EVENTS = [
  {
    month: "JAN",
    day: "18",
    title: "Martin Luther King Jr. Holiday",
    detail: "No school for students & staff · District offices closed",
  },
  {
    month: "JAN",
    day: "25",
    title: "Board of Education Regular Meeting",
    detail: "6:00 PM · District Central Office Boardroom",
  },
  {
    month: "FEB",
    day: "02",
    title: "Spring Sports & Physicals Deadline",
    detail: "All High & Middle School Athletics Programs",
  },
  {
    month: "FEB",
    day: "14",
    title: "Teacher Workday / Early Release",
    detail: "Check campus bell schedules for dismissal times",
  },
];

export default async function DistrictWebsitePage({
  params,
}: {
  params: Promise<{ districtSlug: string; state: string }>;
}) {
  const { districtSlug, state } = await params;
  const district = districts.find((item) => item.slug === districtSlug);
  if (!district || districtHref(district).split("/").at(-1) !== state) notFound();

  const zoneHref = districtHref(district);
  const members = schools.filter((item) => item.districtId === district.id);
  const featuredSchools = members;
  const initials = district.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <main id="main-content" className="district-web-main">
      {/* District Sub-Header */}
      <div className="district-web-topbar">
        <div className="container district-web-topbar-inner">
          <div className="district-web-brand">
            <span className="district-web-seal">{initials}</span>
            <div>
              <strong>{district.name}</strong>
              <small>Your Future. Our Focus.</small>
            </div>
          </div>
          <nav className="district-web-nav" aria-label={`${district.name} navigation`}>
            <a href="#quick-links">Quick Links</a>
            <a href="#district-videos">Videos</a>
            <a href="#departments">Departments</a>
            <a href="#district-news">News &amp; Events</a>
            <a href="#district-schools">Schools</a>
            <Link className="district-zone-pill" href={zoneHref}>
              Athletics Zone ↗
            </Link>
          </nav>
        </div>
      </div>

      {/* Animated District Announcement Ticker */}
      <div className="district-ticker-bar" aria-label="District announcements">
        <span className="district-ticker-badge">LIVE UPDATES</span>
        <div className="district-ticker-track">
          <div className="district-ticker-items">
            <span>2027–28 Student Enrollment &amp; School Choice Open</span>
            <i>•</i>
            <span>Board of Education Meeting: Jan 25 at 6:00 PM</span>
            <i>•</i>
            <span>Spring Sports Physicals &amp; Eligibility Deadline: Feb 2</span>
            <i>•</i>
            <span>Explore Live Athletics Schedules &amp; Photo Galleries</span>
            <i>•</i>
            <span>2027–28 Student Enrollment &amp; School Choice Open</span>
            <i>•</i>
            <span>Board of Education Meeting: Jan 25 at 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* Animated Multi-Image District Hero Banner */}
      <DistrictHeroSlider
        districtName={district.name}
        city={district.city}
        state={district.state}
        zoneHref={zoneHref}
        campusCount={members.length || district.schools}
        athleteCount={district.athletes}
      />

      {/* District Achievement Strip */}
      <section className="district-impact-strip" aria-label="District achievements">
        <div className="container district-impact-grid">
          {DISTRICT_ACHIEVEMENTS.map((item) => (
            <div className="district-impact-card" key={item.label}>
              <strong>{item.value}</strong>
              <b>{item.label}</b>
              <small>{item.detail}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links Hub */}
      <section id="quick-links" className="district-web-section">
        <div className="container">
          <div className="district-web-head">
            <div>
              <span className="eyebrow">Portals &amp; Services</span>
              <h2>Quick Links Hub</h2>
            </div>
            <p>
              Direct access to essential portals for students, parents, educators,
              and families across {district.name}.
            </p>
          </div>
          <div className="district-quick-grid">
            {QUICK_LINKS.map((item) => (
              <a className="district-quick-card" href="#district-news" key={item.title}>
                <span className="district-quick-icon">
                  <DistrictQuickIcon kind={item.kind} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className="district-quick-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* District Video Spotlight Section */}
      <section id="district-videos" className="district-video-band">
        <div className="container">
          <div className="district-web-head district-web-head-light">
            <div>
              <span className="eyebrow">Inside Our Schools</span>
              <h2>District Video Spotlight</h2>
            </div>
            <p>
              Watch stories of student achievement, campus spirit, and athletic
              excellence across {district.name}.
            </p>
          </div>
          <div className="district-video-grid">
            {DISTRICT_VIDEOS.map((vid) => (
              <article className="district-video-card" key={vid.title}>
                <div className="district-video-frame">
                  <video
                    src={vid.video}
                    poster={vid.poster}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                  />
                  <span className="district-video-tag">{vid.tag}</span>
                </div>
                <div className="district-video-body">
                  <span>{vid.duration}</span>
                  <h3>{vid.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Departments & Academic Graphics */}
      <section id="departments" className="district-web-section">
        <div className="container">
          <div className="district-web-head">
            <div>
              <span className="eyebrow">Programs &amp; Innovation</span>
              <h2>Academic Departments</h2>
            </div>
            <p>
              Comprehensive pathways supporting every learner from elementary
              foundations through graduation.
            </p>
          </div>
          <div className="district-dept-grid">
            {DEPARTMENTS.map((dept) => (
              <div className="district-dept-card" key={dept.title}>
                <span className="district-dept-graphic">
                  <DepartmentGraphic kind={dept.kind} />
                </span>
                <h3>{dept.title}</h3>
                <p>{dept.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Superintendent Message & Mission Band */}
      <section id="mission" className="district-web-mission">
        <div className="container district-mission-grid">
          <div className="district-mission-copy">
            <span className="eyebrow">Vision &amp; Strategic Plan</span>
            <h2>Empowering Every Student, Every Day.</h2>
            <p>
              &ldquo;Through strong partnerships between families, educators,
              coaches, and community leaders, {district.name} champions academic
              rigor, campus safety, and extracurricular excellence across every
              grade band.&rdquo;
            </p>
            <div className="district-pillars-list">
              {DISTRICT_STRATEGIC_PILLARS.map((pillar) => (
                <div className="district-pillar-item" key={pillar.code}>
                  <span>{pillar.code}</span>
                  <div>
                    <strong>{pillar.title}</strong>
                    <small>{pillar.detail}</small>
                  </div>
                </div>
              ))}
            </div>
            <div className="district-mission-badges">
              <span>21st-Century Learning</span>
              <span>Student Safety First</span>
              <span>Championship Athletics</span>
            </div>
          </div>
          <div className="district-mission-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/gallery/nano-football.jpg"
              alt={`${district.name} campus and stadium`}
            />
          </div>
        </div>
      </section>

      {/* District News & Upcoming Calendar */}
      <section id="district-news" className="district-web-section district-web-news-band">
        <div className="container district-news-cal-grid">
          <div>
            <div className="district-web-head">
              <div>
                <span className="eyebrow">District Headlines</span>
                <h2>News &amp; Announcements</h2>
              </div>
            </div>
            <div className="district-news-stack">
              {DISTRICT_NEWS.map((story) => (
                <article className="district-news-card" key={story.title}>
                  <div className="district-news-thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={story.image} alt={story.title} />
                  </div>
                  <div className="district-news-copy">
                    <span className="district-news-meta">
                      {story.category} · {story.date}
                    </span>
                    <h3>{story.title}</h3>
                    <p>{story.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="district-calendar-panel">
            <span className="eyebrow">Mark Your Calendar</span>
            <h2>District Events</h2>
            <div className="district-calendar-list">
              {DISTRICT_EVENTS.map((evt) => (
                <div className="district-cal-item" key={evt.title}>
                  <span className="district-cal-date">
                    <small>{evt.month}</small>
                    <strong>{evt.day}</strong>
                  </span>
                  <div>
                    <strong>{evt.title}</strong>
                    <small>{evt.detail}</small>
                  </div>
                </div>
              ))}
            </div>
            <Link className="button district-cal-btn" href={zoneHref}>
              View Athletics Schedules <span>→</span>
            </Link>
          </aside>
        </div>
      </section>

      {/* District Campus Gallery Highlights */}
      <section className="district-gallery-strip">
        <div className="container">
          <div className="district-web-head">
            <div>
              <span className="eyebrow">Campus &amp; Stadium Life</span>
              <h2>District Photo Highlights</h2>
            </div>
            <Link className="text-link" href={featuredSchools[0] ? `/schools/${featuredSchools[0].slug}/gallery` : zoneHref}>
              Open full school galleries <span>→</span>
            </Link>
          </div>
          <div className="district-gallery-grid">
            {DISTRICT_GALLERY_HIGHLIGHTS.map((item) => (
              <Link
                key={item.title}
                className="district-gallery-tile"
                href={featuredSchools[0] ? `/schools/${featuredSchools[0].slug}/gallery` : zoneHref}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.title} />
                <span className="district-gallery-scrim" aria-hidden="true" />
                <div className="district-gallery-copy">
                  <small>{item.tag}</small>
                  <strong>{item.title}</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* District Schools & Athletics Websites */}
      <section id="district-schools" className="district-web-section">
        <div className="container">
          <div className="district-web-head">
            <div>
              <span className="eyebrow">Our Campuses</span>
              <h2>District Schools</h2>
            </div>
            <Link className="text-link" href={zoneHref}>
              View full school directory <span>→</span>
            </Link>
          </div>
          <div className="district-schools-grid">
            {featuredSchools.map((s) => (
              <Link
                className="district-school-card"
                href={`/schools/${s.slug}`}
                key={s.id}
              >
                <span
                  className="district-school-swatch"
                  style={{ background: s.theme.primaryColor }}
                >
                  {s.shortName.slice(0, 1)}
                </span>
                <div>
                  <strong>{s.name}</strong>
                  <small>
                    {s.city}, {s.state} ·{" "}
                    {/mascot not supplied/i.test(s.mascot) ? "Athletics" : s.mascot}
                  </small>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* District Footer */}
      <footer className="district-web-footer">
        <div className="container district-web-footer-grid">
          <div>
            <div className="district-web-brand district-web-brand-light">
              <span className="district-web-seal">{initials}</span>
              <div>
                <strong>{district.name}</strong>
                <small>Your Future. Our Focus.</small>
              </div>
            </div>
            <p>
              Central Administrative Office · {district.city}, {district.state}
              <br />
              Dedicated to excellence in academics, arts, and athletics.
            </p>
          </div>
          <div>
            <span className="eyebrow">District</span>
            <a href="#quick-links">Family Portals</a>
            <a href="#departments">Departments</a>
            <a href="#mission">Board &amp; Mission</a>
            <a href="#district-news">News &amp; Calendar</a>
          </div>
          <div>
            <span className="eyebrow">Athletics &amp; Schools</span>
            <Link href={zoneHref}>District Athletics Zone</Link>
            <a href="#district-schools">Campus Websites</a>
            <Link href="/our-districts">All Partner Districts</Link>
          </div>
        </div>
        <div className="container district-web-footer-bottom">
          <span>© 2026 {district.name} · All rights reserved</span>
          <span>Accessibility · Non-Discrimination Notice · Privacy</span>
        </div>
      </footer>
    </main>
  );
}
