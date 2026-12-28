import Link from "next/link";
export const instant = false;
import { notFound } from "next/navigation";
import {
  getEventsBySchool,
  athleticsBrandName,
  schoolResult,
  publicContentId,
  getSchoolBySlug,
  articles,
  coaches,
  schoolSports,
} from "@/lib/data";
import {
  EventFilters,
} from "@/components/interactive";
import { SchoolHomeLive } from "@/components/school-live-sync";
import { SchoolGalleryView } from "@/components/school-gallery-view";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ schoolSlug: string }>;
}) {
  const { schoolSlug } = await params;
  const school = await getSchoolBySlug(schoolSlug);
  return {
    ...(school?.favicon && {
      icons: {
        icon: { url: school.favicon, type: "image/png", sizes: "32x32" },
        shortcut: school.favicon,
        apple: school.appleIcon,
      },
    }),
    title: school
      ? school.tabTitle
        ? { absolute: school.tabTitle }
        : `${school.shortName} Athletics`
      : "School not found",
    description: school
      ? `${school.name} athletics schedules, scores, teams and news.`
      : "School athletics",
  };
}
const seasons = ["Fall", "Winter", "Spring"] as const;
export default async function SchoolPage({
  params,
}: {
  params: Promise<{ schoolSlug: string; path?: string[] }>;
}) {
  const { schoolSlug, path = [] } = await params;
  const school = await getSchoolBySlug(schoolSlug);
  if (!school) notFound();
  const root = `/schools/${school.slug}`;
  const events = await getEventsBySchool(school.id);
  const news = articles.filter((a) => a.schoolId === school.id);
  const page = path[0] ?? "home";
  const eventId = path[1];
  const event =
    page === "events" && eventId
      ? events.find((e) => publicContentId(e.id) === eventId)
      : undefined;
  if (page === "events" && eventId && !event) notFound();
  if (page === "home") return <SchoolHomeLive school={school} events={events} news={news} />;
  if (page === "gallery") return <SchoolGalleryView school={school} />;
  if (page === "schedule")
    return (
      <main id="main-content" className="school-main schedule-page-main">
        <section className="internal-hero-banner">
          <div className="internal-hero-bg" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/sports/football.jpg" alt="" />
          </div>
          <div className="container internal-hero-inner">
            <div className="breadcrumb internal-breadcrumb">
              <Link href={root}>{school.shortName}</Link>
              <span>/</span>
              <span>Schedule</span>
            </div>
            <p className="eyebrow">Every season. Every matchup.</p>
            <h1 className="internal-title">
              The <em>Schedule.</em>
            </h1>
            <p className="internal-lede">
              Find upcoming games, venues, and final results from {school.shortName} Athletics.
            </p>
          </div>
        </section>
        <section className="container schedule-content-section">
          <EventFilters items={events} />
        </section>
      </main>
    );
  if (page === "events") {
    if (!event) notFound();
    const score = schoolResult(event);
    return (
      <main id="main-content" className="school-main">
        <div className="container internal-page">
          <div className="breadcrumb">
            <Link href={root}>Home</Link>
            <span>/</span>
            <Link href={`${root}/schedule`}>Schedule</Link>
            <span>/</span>
            <span>Event details</span>
          </div>
          <p className="eyebrow">
            {event.team} {event.sport}
          </p>
          <h1 className="internal-title">
            {school.shortName}
            <em>{event.home === false ? " at " : " vs. "}</em>
            {event.opponent}
          </h1>
          <p className="internal-lede">
            {[event.date, event.time, event.venue].filter(Boolean).join(" · ")}
          </p>
          <div className="event-detail-card">
            <span>
              {event.status === "final" ? "FINAL SCORE" : "UPCOMING EVENT"}
            </span>
            {event.status === "final" && (
              <strong>{score ? `${score.school} – ${score.opponent}` : "Score unavailable"}</strong>
            )}
            {event.home != null && <p>{event.home ? "Home game" : "Away game"}</p>}
            <div>
              <a className="button button-primary" href={`${root}/schedule`}>
                View schedule
              </a>
              <a
                className="button button-outline-dark"
                href={`${root}/scores`}
              >
                View results
              </a>
            </div>
          </div>
        </div>
      </main>
    );
  }
  const title =
    page === "sports"
      ? "All sports"
      : page === "scores"
        ? "Scores & results"
        : page === "news"
          ? "Athletics news"
          : page === "coaches"
            ? "Coach directory"
            : page === "registration"
              ? "Sports registration"
              : page === "resources"
                ? "Athletics resources"
                : page === "booster-club"
                  ? "Booster club"
                  : page === "sponsors"
                    ? "Sponsors & partners"
                    : page === "contact"
                      ? "Contact athletics"
                      : page === "watch"
                        ? "Watch the action"
                        : page === "store"
                          ? "Team store"
                          : page
                              .replaceAll("-", " ")
                              .replace(/^./, (x) => x.toUpperCase());
  const article =
    page === "news" && path[1] ? news.find((a) => publicContentId(a.id) === path[1]) : undefined;
  if (page === "news" && path[1] && !article) notFound();
  const sports = schoolSports(school.id);
  const filteredSports =
    page === "sports" && path[1]
      ? sports.filter((s) => s.id === path[1])
      : sports;
  return (
    <main id="main-content" className="school-main">
      <div className="container internal-page">
        <div className="breadcrumb">
          <Link href={root}>{school.shortName}</Link>
          <span>/</span>
          <span>{title}</span>
        </div>
        <p className="eyebrow">{athleticsBrandName(school)} Athletics</p>
        <h1 className="internal-title">
          {article ? (
            article.title
          ) : (
            <>
              {title.split(" ")[0]}{" "}
              <em>{title.split(" ").slice(1).join(" ") || ""}</em>
            </>
          )}
        </h1>
        <p className="internal-lede">
          {article
            ? article.summary
            : `Explore ${title.toLowerCase()} for ${school.name}. Demo content is organized by school and can be replaced with connected services.`}
        </p>
        {page === "sports" ? (
          <div className="season-grid internal-sports">
            {seasons.map((season) => (
              <article key={season}>
                <span className="season-index">SEASON</span>
                <h3>{season}</h3>
                {filteredSports
                  .filter((s) => s.season === season)
                  .map((s) => (
                    <Link key={s.id} href={`${root}/sports/${s.id}`}>
                      <span>{s.name}</span>
                      <small>
                        {s.gender} · {s.levels.join(" / ")}
                      </small>
                      <b>↗</b>
                    </Link>
                  ))}
              </article>
            ))}
          </div>
        ) : page === "schedule" || page === "scores" ? (
          <EventFilters
            items={
              page === "scores"
                ? events.filter((e) => e.status === "final")
                : events
            }
          />
        ) : page === "news" ? (
          <div className="news-grid">
            {(article ? [article] : news).map((a, i) => (
              <article className="news-card" key={a.id}>
                <div className={`news-image news-art-${i % 2}`}>
                  <span>
                    {athleticsBrandName(school).toUpperCase()}
                    <br />
                    <b>ON THE RISE</b>
                  </span>
                  <small>NAS · {a.category}</small>
                </div>
                <div className="news-copy">
                  <span className="eyebrow">
                    {a.category} · {a.date}
                  </span>
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                  <Link href={`${root}/news/${publicContentId(a.id)}`}>Read story ↗</Link>
                </div>
              </article>
            ))}
          </div>
        ) : page === "coaches" ? (
          <div className="coach-grid">
            {coaches
              .filter((c) => c.schoolId === school.id)
              .map((c) => (
                <article key={c.id}>
                  <span className="coach-mark">
                    {c.name
                      .split(" ")
                      .map((x) => x[0])
                      .join("")}
                  </span>
                  <span className="eyebrow">
                    {c.sport} · {c.team}
                  </span>
                  <h3>{c.name}</h3>
                  <p>{c.role}</p>
                  <a href={`mailto:${c.email}`}>{c.email} ↗</a>
                </article>
              ))}
          </div>
        ) : page === "watch" ? (
          <div className="stream-cards">
            <article>
              <span className="eyebrow">UPCOMING BROADCAST · DEMO</span>
              <h2>{school.shortName} vs. Northwest Cabarrus</h2>
              <p>Basketball · Friday, January 9 · 7:00 PM</p>
              <a className="button button-primary" href="#broadcasts">
                Watch live ↗
              </a>
            </article>
            <article>
              <span className="eyebrow">RECENT REPLAY · DEMO</span>
              <h2>Winter sports highlights</h2>
              <p>
                Replay details are examples. Streaming partner is not
                configured.
              </p>
              <a className="button button-outline-dark" href="#broadcasts">
                Watch replay ↗
              </a>
            </article>
          </div>
        ) : page === "registration" ? (
          <div className="registration-panel">
            <h2>Get ready for your next season.</h2>
            <p>
              Registration is a prototype flow. Review season dates and contact
              the athletics office for official forms.
            </p>
            <a
              className="button button-primary"
              href="mailto:athletics@example.edu?subject=Athletics%20registration"
            >
              Ask about registration ↗
            </a>
          </div>
        ) : page === "resources" ? (
          <div className="resource-grid">
            {[
              "Athletics handbook",
              "Forms & clearances",
              "Facilities and directions",
              "Student-athlete support",
            ].map((x, i) => (
              <Link key={x} href={`${root}/resources`}>
                <span>0{i + 1} · RESOURCE</span>
                <strong>{x}</strong>
                <small>Review athletics information ↗</small>
              </Link>
            ))}
          </div>
        ) : page === "sponsors" || page === "booster-club" ? (
          <div className="registration-panel">
            <h2>Community powers every program.</h2>
            <p>
              Learn how local partners and families support {school.shortName}{" "}
              student-athletes.
            </p>
            <a
              className="button button-primary"
              href="mailto:athletics@example.edu?subject=Athletics%20partnership"
            >
              Contact the athletics office ↗
            </a>
          </div>
        ) : (
          <div className="empty-state">
            <h2>Thanks for supporting {athleticsBrandName(school)} Athletics.</h2>
            <p>
              Information for this service is not configured in the prototype.
            </p>
            <Link className="text-link" href={`${root}/schedule`}>
              Return to the schedule ↗
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
