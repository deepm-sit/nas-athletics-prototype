"use client";

import { useMemo, useState } from "react";
import type { Coach, SchoolConfig, SportEvent } from "@/lib/data";

const SCHOOL_RESOURCES = [
  {
    title: "Athletic Physical & Medical Clearance Form",
    category: "Required Before Tryouts",
    detail: "Submit signed physician clearance before Fall, Winter, or Spring participation.",
  },
  {
    title: "Online Sports Registration Portal",
    category: "Student-Athlete Sign-Up",
    detail: "Complete parent consent, emergency contacts, and insurance verification.",
  },
  {
    title: "Student-Athlete Handbook & Code of Conduct",
    category: "Policies & Eligibility",
    detail: "Academic eligibility standards, attendance expectations, and sportsmanship rules.",
  },
  {
    title: "Booster Club & Volunteer Interest Form",
    category: "Community",
    detail: "Join game-day concessions, spirit wear, and scholarship fundraising committees.",
  },
];

export function SchoolExtrasSections({
  school,
  events,
  coaches,
}: {
  school: SchoolConfig;
  events: SportEvent[];
  coaches: Coach[];
}) {
  const [tab, setTab] = useState<"schedules" | "scores">("schedules");
  const [sportFilter, setSportFilter] = useState("All");
  const [ticketEvent, setTicketEvent] = useState<SportEvent | null>(null);

  const sportNames = useMemo(
    () => Array.from(new Set(events.map((e) => e.sport))).sort(),
    [events],
  );

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (tab === "schedules" && e.status !== "upcoming") return false;
      if (tab === "scores" && e.status !== "final") return false;
      if (sportFilter !== "All" && e.sport !== sportFilter) return false;
      return true;
    });
  }, [events, tab, sportFilter]);

  return (
    <>
      {/* Schedules, Scores & Tickets */}
      <section id="schedule" className="school-section">
        <div className="container">
          <div className="school-section-head" id="scores">
            <div>
              <span className="eyebrow">Calendar &amp; Results</span>
              <h2>Schedules, Scores &amp; Tickets</h2>
            </div>
            <div className="district-filter-pills">
              <button
                type="button"
                className={`district-filter-pill ${tab === "schedules" ? "is-active" : ""}`}
                onClick={() => setTab("schedules")}
              >
                Upcoming Schedule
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
              <span>Filter by Sport</span>
              <select
                value={sportFilter}
                onChange={(e) => setSportFilter(e.target.value)}
                aria-label="Filter school events by sport"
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

          <div className="district-events-grid">
            {filteredEvents.slice(0, 6).map((evt) => (
              <article className="district-event-card" key={evt.id}>
                <div className="district-event-meta">
                  <span>{evt.sport} · {evt.team}</span>
                  <span>{evt.date} · {evt.time}</span>
                </div>
                <h3>
                  {school.shortName} {evt.home ? "vs." : "at"} {evt.opponent}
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
                      className="button button-small button-primary"
                      onClick={() => setTicketEvent(evt)}
                    >
                      Book Tickets ↗
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches & Staff */}
      <section id="coaches" className="school-section">
        <div className="container">
          <div className="school-section-head">
            <div>
              <span className="eyebrow">Leadership</span>
              <h2>Coaches &amp; Athletics Staff</h2>
            </div>
          </div>
          <div className="district-dept-grid">
            {coaches.map((coach) => (
              <div className="district-dept-card" key={coach.id}>
                <span className="district-news-meta">{coach.sport} · {coach.team}</span>
                <h3>{coach.name}</h3>
                <p>{coach.role}</p>
                <small className="muted">{coach.email}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Resources */}
      <section id="resources" className="school-section">
        <div className="container">
          <div className="school-section-head">
            <div>
              <span className="eyebrow">Forms &amp; Registration</span>
              <h2>School Athletics Resources</h2>
            </div>
          </div>
          <div className="district-quick-grid">
            {SCHOOL_RESOURCES.map((res) => (
              <div className="district-quick-card" key={res.title}>
                <div>
                  <span className="district-news-meta">{res.category}</span>
                  <h3>{res.title}</h3>
                  <p>{res.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us */}
      <section id="contact" className="school-section">
        <div className="container district-contact-box">
          <div>
            <span className="eyebrow">Athletics Office</span>
            <h2>Contact {school.shortName} Athletics</h2>
            <p>
              {school.name} · {school.city}, {school.state}
            </p>
          </div>
          <div className="district-contact-details">
            <div>
              <strong>Athletic Director</strong>
              <span>athletics@{school.domain}</span>
            </div>
            <div>
              <strong>Main Office</strong>
              <span>(704) 555-0192</span>
            </div>
            <div>
              <strong>Stadium &amp; Gym</strong>
              <span>{school.city}, {school.state}</span>
            </div>
          </div>
        </div>
      </section>

      {ticketEvent && (
        <div
          className="photo-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="School ticket booking"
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
            <span className="eyebrow">{school.shortName} Ticketing</span>
            <h3>
              {ticketEvent.sport} · {ticketEvent.team}
            </h3>
            <p>
              {ticketEvent.home ? "Home vs." : "Away at"} {ticketEvent.opponent} · {ticketEvent.date} at {ticketEvent.time}
            </p>
            <p className="muted">Venue: {ticketEvent.venue}</p>
            <div className="ticket-modal-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => setTicketEvent(null)}
              >
                Reserve Tickets (\$8)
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
