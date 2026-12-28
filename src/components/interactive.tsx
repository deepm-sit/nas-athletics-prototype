"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  District,
  SchoolConfig,
  SportEvent,
  schoolResult,
  publicContentId,
  districtHref,
  schools,
} from "@/lib/data";
import {
  OpponentCrest,
  SportIcon,
  TeamCrest,
  VenuePinIcon,
} from "@/components/athletics-brand";

export function DistrictDirectory({ districts }: { districts: District[] }) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("All states");
  const [view, setView] = useState<"grid" | "list">("grid");
  const states = ["All states", "Maryland", "North Carolina", "South Carolina", "Virginia"];
  const result = districts.filter(
    (d) =>
      (state === "All states" || d.state === state) &&
      `${d.name} ${d.city} ${d.state}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="directory-tools">
        <label className="searchbox">
          <span className="search-symbol" aria-hidden="true" />
          <input
            aria-label="Search districts"
            placeholder="Search districts or cities"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="sr-label">
          State
          <select value={state} onChange={(e) => setState(e.target.value)}>
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <div className="view-toggle" aria-label="Directory view">
          <button
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
          >
            Grid
          </button>
          <button
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
          >
            List
          </button>
        </div>
      </div>
      <p className="result-count">
        Showing <strong>{result.length}</strong> district
        {result.length === 1 ? "" : "s"}
        {districts.some((d) => d.demo) ? "  /  One additional sample entry" : ""}
      </p>
      {result.length ? (
        <div className={`district-grid ${view === "list" ? "list-view" : ""}`}>
          {result.map((d) => (
            <article className="district-card" key={d.id}>
              <div className="district-seal" aria-hidden="true">
                {d.name
                  .split(/\s+/)
                  .map((w) => w[0])
                  .slice(0, 3)
                  .join("")}
              </div>
              <div className="district-card-copy">
                <p className="eyebrow">
                  {d.state}
                  {d.demo ? "  /  Sample district" : ""}
                </p>
                <h3>{d.name}</h3>
                <p className="muted">
                  {d.city},{" "}
                  {d.state === "North Carolina"
                    ? "NC"
                    : d.state === "Maryland"
                      ? "MD"
                      : d.state}
                </p>
                <div className="district-stats">
                  <span>
                    <b>{d.schools}</b> schools
                  </span>
                  <span>
                    <b>{d.athletes.toLocaleString()}</b> athletes
                  </span>
                </div>
              </div>
              <Link
                className="text-link"
                href={districtHref(d)}
              >
                Explore district <span>&rarr;</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="eyebrow">No matches</span>
          <h2>We couldn&apos;t find that district.</h2>
          <p>Try another district name or choose a different state.</p>
        </div>
      )}
    </>
  );
}
export function SchoolDirectory({
  schools: items,
  hrefBase = "/schools",
}: {
  schools: SchoolConfig[];
  hrefBase?: string;
}) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All schools");
  const out = items.filter(
    (school) =>
      `${school.name} ${school.mascot}`.toLowerCase().includes(query.toLowerCase()) &&
      (level === "All schools" ||
        (level === "High schools" && school.gradeBand === "high") ||
        (level === "Middle schools" && school.gradeBand === "middle")),
  );
  return (
    <>
      <div className="directory-tools">
        <label className="searchbox">
          <span className="search-symbol" aria-hidden="true" />
          <input
            aria-label="Search schools"
            placeholder="Search schools or mascots"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="filter-pills">
          {["All schools", "High schools", "Middle schools"].map((v) => (
            <button
              key={v}
              onClick={() => setLevel(v)}
              aria-pressed={level === v}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <p className="result-count">
        {out.length} school{out.length === 1 ? "" : "s"}
      </p>
      {out.length ? (
        <div className="school-grid">
          {out.map((s) => (
            <article
              className="school-card"
              key={s.id}
              style={
                {
                  "--school-primary": s.theme.primaryColor,
                  "--school-secondary": s.theme.secondaryColor,
                  "--school-dark":
                    s.theme.secondaryColor.toLowerCase() === "#ffffff"
                      ? s.theme.primaryColor
                      : s.theme.secondaryColor,
                  "--school-accent": s.theme.accentColor,
                } as React.CSSProperties
              }
            >
              <TeamCrest school={s} compact />
              <div>
                <p className="eyebrow">
                  {s.city}, {s.state}
                  {s.demo && <span className="school-sample-tag">Demo tenant</span>}
                </p>
                <h3>{s.name}</h3>
                <p className="muted">{s.mascot}  /  Athletics</p>
              </div>
              <Link
                className="arrow-link"
                href={`${hrefBase}/${s.slug}`}
                aria-label={`Visit ${s.name}`}
              >
                &rarr;
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No schools found</h2>
          <p>Adjust your search and try again.</p>
        </div>
      )}
    </>
  );
}
export function Scoreboard({ items }: { items: SportEvent[] }) {
  const [index, setIndex] = useState(0);
  if (!items.length) return null;
  const item = items[index % items.length];
  const result = schoolResult(item);
  const schoolName =
    schools.find((school) => school.id === item.schoolId)?.shortName ?? "Home team";
  return (
    <section className="scoreboard">
      <div className="scoreboard-label">
        <span className="live-dot" />
        SCHEDULE
        <br />
        <small>DEMO DATA</small>
      </div>
      <article className="score-match">
        <span className="score-sport">
          {item.sport}  /  {item.team}
        </span>
        <div className="score-teams">
          <strong>
            {item.home == null ? "" : item.home ? "HOME" : "AWAY"}{" "}
            <span>
              {schoolName}
            </span>
          </strong>
          <b>
            {item.status === "final"
              ? result ? `${result.school} - ${result.opponent}` : "Final"
              : "VS"}
          </b>
          <strong>
            {item.opponent}{" "}
            <span>{item.home == null ? "" : item.home ? "AWAY" : "HOME"}</span>
          </strong>
        </div>
        <span className="score-date">
          {item.status === "final" ? "FINAL" : `${item.date}  /  ${item.time}`}
        </span>
      </article>
      <div className="score-controls">
        <button
          aria-label="Previous event"
          onClick={() => setIndex((index + items.length - 1) % items.length)}
        >
          &larr;
        </button>
        <button
          aria-label="Next event"
          onClick={() => setIndex((index + 1) % items.length)}
        >
          &rarr;
        </button>
      </div>
    </section>
  );
}
export function SchoolSelector({ current }: { current: string }) {
  const router = useRouter();
  return (
    <label className="school-selector">
      <span>ATHLETICS NETWORK</span>
      <select
        aria-label="Switch school"
        value={current}
        onChange={(e) => router.push(`/schools/${e.target.value}`)}
      >
        {schools.map((s) => (
          <option key={s.id} value={s.slug}>
            {s.shortName}  /  {s.mascot}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Countdown({ date }: { date: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const update = () =>
      setRemaining(new Date(`${date}T19:00:00-05:00`).getTime() - Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [date]);
  const days =
    remaining === null ? "--" : Math.floor(Math.max(remaining, 0) / 86400000);
  const hours =
    remaining === null
      ? "--"
      : Math.floor(Math.max(remaining, 0) / 3600000) % 24;
  const minutes =
    remaining === null
      ? "--"
      : Math.floor(Math.max(remaining, 0) / 60000) % 60;
  const seconds =
    remaining === null ? "--" : Math.floor(Math.max(remaining, 0) / 1000) % 60;
  return (
    <div
      className="countdown"
      aria-label={
        remaining !== null && remaining <= 0
          ? "Event is underway or has passed"
          : "Countdown to featured event"
      }
    >
      {remaining !== null && remaining <= 0 ? (
        <>
          <strong>GAME DAY</strong>
          <span>Tip-off is here</span>
        </>
      ) : (
        <>
          <strong>{days}</strong>
          <span>days to tip-off</span>
          <small>
            {hours}h {minutes}m {seconds}s
          </small>
        </>
      )}
    </div>
  );
}
export function EventFilters({ items }: { items: SportEvent[] }) {
  const [sport, setSport] = useState("All sports");
  const [statusFilter, setStatusFilter] = useState<"all" | "upcoming" | "final">("all");
  const [term, setTerm] = useState("");
  const options = [
    "All sports",
    ...Array.from(new Set(items.map((e) => e.sport))),
  ];
  const result = useMemo(
    () =>
      items.filter(
        (e) =>
          (sport === "All sports" || e.sport === sport) &&
          (statusFilter === "all" || e.status === statusFilter) &&
          `${e.opponent} ${e.venue} ${e.team}`
            .toLowerCase()
            .includes(term.toLowerCase()),
      ),
    [items, sport, statusFilter, term],
  );
  return (
    <div className="schedule-filters-wrap">
      <div className="schedule-toolbar">
        <div className="schedule-status-tabs" role="tablist" aria-label="Filter by game status">
          {(
            [
              { id: "all", label: `All (${items.length})` },
              {
                id: "upcoming",
                label: `Upcoming (${items.filter((e) => e.status === "upcoming").length})`,
              },
              {
                id: "final",
                label: `Final (${items.filter((e) => e.status === "final").length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.id}
              className={statusFilter === tab.id ? "is-active" : ""}
              onClick={() => setStatusFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="directory-tools schedule-tools">
          <label className="searchbox">
            <span className="search-symbol" aria-hidden="true" />
            <input
              placeholder="Find an opponent, team, or venue..."
              aria-label="Search events"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </label>
          <select
            aria-label="Filter by sport"
            value={sport}
            onChange={(e) => setSport(e.target.value)}
          >
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>
      <EventList items={result} />
    </div>
  );
}
export function EventList({ items }: { items: SportEvent[] }) {
  if (!items.length) {
    return (
      <div className="empty-state">
        <span className="eyebrow">No matchups found</span>
        <h2>No events match your current filters.</h2>
        <p>Try clearing your search or switching the sport or status filter.</p>
      </div>
    );
  }
  return (
    <div className="event-list schedule-card-list">
      {items.map((e) => {
        const school = schools.find((s) => s.id === e.schoolId);
        const score = schoolResult(e);
        const eventDate = new Date(`${e.date}T12:00:00`);
        const month = eventDate.toLocaleDateString("en-US", { month: "short" });
        const day = eventDate.toLocaleDateString("en-US", { day: "2-digit" });
        const weekday = eventDate.toLocaleDateString("en-US", { weekday: "short" });
        return (
          <article className="schedule-event-card" key={e.id}>
            <div className="schedule-date-box">
              <span className="schedule-date-month">{month}</span>
              <strong>{day}</strong>
              <span className="schedule-date-day">{weekday}</span>
            </div>

            <div className="schedule-matchup-main">
              <div className="schedule-meta-row">
                <span className="schedule-sport-badge">
                  <SportIcon sport={e.sport} />
                  {e.sport} · {e.team}
                </span>
                <span className={`schedule-status-badge ${e.status === "final" ? "is-final" : e.home ? "is-home" : "is-away"}`}>
                  {e.status === "final"
                    ? score ? `FINAL ${score.school}–${score.opponent}` : "Final · Score unavailable"
                    : e.home
                      ? "HOME"
                      : "AWAY"}
                </span>
              </div>

              <div className="schedule-teams-row">
                {school && <TeamCrest school={school} compact />}
                <h3>
                  {school?.shortName ?? "Home"} <span>{e.home === false ? "at" : "vs."}</span> {e.opponent}
                </h3>
                <OpponentCrest name={e.opponent} />
              </div>

              {(e.venue || e.time) && <div className="schedule-venue-row">
                <VenuePinIcon />
                <span>
                  <strong>{e.venue}</strong>{e.venue && e.time && " · "}{e.time}
                </span>
              </div>}
            </div>

            <Link
              className="schedule-details-btn"
              href={`/schools/${school?.slug ?? "west-cabarrus"}/events/${publicContentId(e.id)}`}
            >
              Details <span>→</span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
export function DismissibleNotice() {
  const [show, setShow] = useState(true);
  return show ? (
    <aside className="notice">
      <span className="notice-icon">!</span>
      <div>
        <span className="eyebrow">Athletics update</span>
        <p>
          For a safer game day, a clear bag policy is in effect at all home
          events.
        </p>
      </div>
      <button aria-label="Dismiss announcement" onClick={() => setShow(false)}>
        x
      </button>
    </aside>
  ) : null;
}
