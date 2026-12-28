"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { SchoolConfig, Sport, SportEvent } from "@/lib/data";

const DISTRICT_SPONSORS = [
  { name: "Atrium Health Sports Medicine", tier: "Official Medical & Athletic Training Partner" },
  { name: "Carolina First Credit Union", tier: "Presenting Academic & Athletics Sponsor" },
  { name: "BSN Sports & Nike Team", tier: "Official District Apparel & Equipment Partner" },
  { name: "Concord Regional Auto Group", tier: "Championship Transportation & Stadium Partner" },
];

const DISTRICT_NEWSLETTERS = [
  {
    issue: "Winter 2027 Edition",
    title: "Conference Playoff Preview & Academic All-Conference Honors",
    date: "January 2027",
    summary: "Highlights from winter basketball, wrestling, swimming, and indoor track across all district high schools.",
  },
  {
    issue: "Fall 2026 Recap",
    title: "Championship Recap & Spring Physicals Checklist",
    date: "December 2026",
    summary: "End-of-season standings, scholar-athlete GPA leaders, and registration dates for spring sports.",
  },
];

const DISTRICT_RESOURCES = [
  { title: "Student-Athlete Eligibility & Physical Form (NCHSAA)", category: "Forms & Clearance" },
  { title: "District Athletics Handbook & Code of Conduct", category: "Policies" },
  { title: "Concussion Awareness & Return-to-Play Protocol", category: "Health & Safety" },
  { title: "Activity Bus & Travel Release Guidelines", category: "Transportation" },
];

export function DistrictAthleticsHub({
  districtName,
  city,
  state,
  schools,
  sports,
  events,
}: {
  districtName: string;
  city: string;
  state: string;
  schools: SchoolConfig[];
  sports: Sport[];
  events: SportEvent[];
}) {
  const [seasonFilter, setSeasonFilter] = useState<"All" | "Fall" | "Winter" | "Spring">("All");
  const [schoolFilter, setSchoolFilter] = useState<string>("All");
  const [sportFilter, setSportFilter] = useState<string>("All");
  const [tab, setTab] = useState<"schedules" | "scores">("schedules");
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredSports = useMemo(
    () => (seasonFilter === "All" ? sports : sports.filter((s) => s.season === seasonFilter)),
    [seasonFilter, sports],
  );

  const schoolMap = useMemo(() => {
    const map = new Map<string, SchoolConfig>();
    for (const s of schools) map.set(s.id, s);
    return map;
  }, [schools]);

  const sportNames = useMemo(
    () => Array.from(new Set(events.map((e) => e.sport))).sort(),
    [events],
  );

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (tab === "schedules" && e.status !== "upcoming") return false;
      if (tab === "scores" && e.status !== "final") return false;
      if (schoolFilter !== "All" && e.schoolId !== schoolFilter) return false;
      if (sportFilter !== "All" && e.sport !== sportFilter) return false;
      return true;
    });
  }, [events, tab, schoolFilter, sportFilter]);

  return (
    <>
      {/* District Sports Categories & Participating Schools */}
      <section id="district-sports" className="district-web-section">
        <div className="container">
          <div className="district-web-head">
            <div>
              <span className="eyebrow">Athletics Programs</span>
              <h2>District Sports &amp; Participating Schools</h2>
            </div>
            <div className="district-filter-pills" role="tablist" aria-label="Filter sports by season">
              {(["All", "Fall", "Winter", "Spring"] as const).map((season) => (
                <button
                  key={season}
                  type="button"
                  role="tab"
                  aria-selected={seasonFilter === season}
                  className={`district-filter-pill ${seasonFilter === season ? "is-active" : ""}`}
                  onClick={() => setSeasonFilter(season)}
                >
                  {season}
                </button>
              ))}
            </div>
          </div>
          <div className="district-sports-grid">
            {filteredSports.slice(0, 12).map((sport) => (
              <div className="district-sport-card" key={sport.id}>
                <div className="district-sport-top">
                  <span className="district-sport-season">{sport.season}</span>
                  <span className="district-sport-gender">{sport.gender}</span>
                </div>
                <h3>{sport.name}</h3>
                <p>
                  {sport.levels.join(" · ")} · {schools.length} participating schools
                </p>
                <Link className="district-sport-link" href="/school#sports">
                  View Team Portal →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* District Schedules, Scores & Tickets */}
      <section id="district-schedules" className="district-web-section district-web-news-band">
        <div className="container">
          <div className="district-web-head">
            <div>
              <span className="eyebrow">Live Calendars &amp; Results</span>
              <h2>Schedules, Scores &amp; Tickets</h2>
            </div>
            <div className="district-filter-pills" id="district-scores">
              <button
                type="button"
                className={`district-filter-pill ${tab === "schedules" ? "is-active" : ""}`}
                onClick={() => setTab("schedules")}
              >
                Schedules &amp; Tickets
              </button>
              <button
                type="button"
                className={`district-filter-pill ${tab === "scores" ? "is-active" : ""}`}
                onClick={() => setTab("scores")}
              >
                Scores &amp; Results
              </button>
            </div>
          </div>

          <div className="district-schedule-filters">
            <label>
              <span>School</span>
              <select
                value={schoolFilter}
                onChange={(e) => setSchoolFilter(e.target.value)}
                aria-label="Filter by school"
              >
                <option value="All">All District Schools</option>
                {schools.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortName}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Sport</span>
              <select
                value={sportFilter}
                onChange={(e) => setSportFilter(e.target.value)}
                aria-label="Filter by sport"
              >
                <option value="All">All Sports</option>
                {sportNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="district-events-table-wrap">
            {filteredEvents.length === 0 ? (
              <p className="district-empty-note">
                No {tab === "schedules" ? "upcoming events" : "final scores"} match the selected filters.
              </p>
            ) : (
              <div className="district-events-grid">
                {filteredEvents.slice(0, 8).map((evt) => {
                  const hostSchool = schoolMap.get(evt.schoolId);
                  return (
                    <article className="district-event-card" key={evt.id}>
                      <div className="district-event-meta">
                        <span>{evt.sport} · {evt.team}</span>
                        <span>{evt.date} · {evt.time}</span>
                      </div>
                      <h3>
                        {hostSchool?.shortName ?? "District"} {evt.home ? "vs." : "at"} {evt.opponent}
                      </h3>
                      <p>{evt.venue}</p>
                      <div className="district-event-actions">
                        {evt.status === "final" ? (
                          <strong className="district-score-badge">
                            FINAL: {evt.homeScore ?? 0} – {evt.awayScore ?? 0}
                          </strong>
                        ) : (
                          <button
                            type="button"
                            className="button district-cal-btn"
                            onClick={() => setTicketEvent(evt)}
                          >
                            Tickets ↗
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sponsors, Newsletters, Resources & Contact */}
      <section id="district-sponsors" className="district-web-section">
        <div className="container">
          <div className="district-web-head">
            <div>
              <span className="eyebrow">Community Support</span>
              <h2>Sponsors &amp; Partners</h2>
            </div>
          </div>
          <div className="district-dept-grid">
            {DISTRICT_SPONSORS.map((sp) => (
              <div className="district-dept-card" key={sp.name}>
                <h3>{sp.name}</h3>
                <p>{sp.tier}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="district-newsletters" className="district-web-section district-web-news-band">
        <div className="container district-news-cal-grid">
          <div>
            <div className="district-web-head">
              <div>
                <span className="eyebrow">District Publications</span>
                <h2>Athletics Newsletters</h2>
              </div>
            </div>
            <div className="district-news-stack">
              {DISTRICT_NEWSLETTERS.map((nl) => (
                <article className="district-news-card" key={nl.issue}>
                  <div className="district-news-copy">
                    <span className="district-news-meta">
                      {nl.issue} · {nl.date}
                    </span>
                    <h3>{nl.title}</h3>
                    <p>{nl.summary}</p>
                  </div>
                </article>
              ))}
            </div>
            <form
              className="district-newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) setSubscribed(true);
              }}
            >
              <input
                type="email"
                placeholder="Enter email for monthly district athletics newsletter"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  setSubscribed(false);
                }}
                aria-label="Email address for district newsletter"
              />
              <button type="submit" className="button district-cal-btn">
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>

          <aside id="district-resources" className="district-calendar-panel">
            <span className="eyebrow">Policies &amp; Forms</span>
            <h2>Athletics Resources</h2>
            <div className="district-calendar-list">
              {DISTRICT_RESOURCES.map((res) => (
                <div className="district-cal-item" key={res.title}>
                  <div>
                    <strong>{res.title}</strong>
                    <small>{res.category}</small>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section id="district-contact" className="district-web-section">
        <div className="container district-contact-box">
          <div>
            <span className="eyebrow">Get In Touch</span>
            <h2>District Athletics Contact</h2>
            <p>
              {districtName} Central Athletics Office · {city}, {state}
            </p>
          </div>
          <div className="district-contact-details">
            <div>
              <strong>Office Phone</strong>
              <span>(704) 555-0140</span>
            </div>
            <div>
              <strong>Athletics Email</strong>
              <span>athletics@district.edu</span>
            </div>
            <div>
              <strong>Office Hours</strong>
              <span>Mon–Fri · 8:00 AM – 4:30 PM</span>
            </div>
          </div>
        </div>
      </section>

      {ticketEvent && (
        <div
          className="photo-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Ticket booking"
          onClick={() => setTicketEvent(null)}
        >
          <div className="ticket-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="photo-lightbox-close"
              onClick={() => setTicketEvent(null)}
              aria-label="Close ticket modal"
            >
              ×
            </button>
            <span className="eyebrow">Official District Ticketing</span>
            <h3>
              {ticketEvent.sport} · {ticketEvent.team}
            </h3>
            <p>
              vs. {ticketEvent.opponent} · {ticketEvent.date} at {ticketEvent.time}
            </p>
            <p className="muted">Venue: {ticketEvent.venue}</p>
            <div className="ticket-modal-actions">
              <button
                type="button"
                className="button district-cal-btn"
                onClick={() => setTicketEvent(null)}
              >
                Reserve General Admission (\$8)
              </button>
              <button
                type="button"
                className="button button-outline-dark"
                onClick={() => setTicketEvent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
