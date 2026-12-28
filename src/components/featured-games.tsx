"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { featuredEvents, schools } from "@/lib/data";
import { OpponentCrest, SportIcon, TeamCrest, VenuePinIcon } from "./athletics-brand";

function Countdown({ startsAt }: { startsAt: string }) {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    const start = Date.parse(startsAt);
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((start - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) clearInterval(timer);
    };
    const timer = setInterval(tick, 1000);
    tick();
    return () => clearInterval(timer);
  }, [startsAt]);

  if (seconds === 0) return <p>Scheduled start time has passed.</p>;
  const time = seconds ?? 0;
  const values = [Math.floor(time / 86400), Math.floor(time / 3600) % 24, Math.floor(time / 60) % 60, time % 60];
  return (
    <div className="game-countdown" role="timer" aria-label="Time until tipoff">
      {["Days", "Hours", "Minutes", "Seconds"].map((unit, index) => (
        <div key={unit}>
          <strong>{seconds === null ? "–" : String(values[index]).padStart(2, "0")}</strong>
          {unit}
        </div>
      ))}
    </div>
  );
}

export function FeaturedGames({ schoolId }: { schoolId?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const school = schools.find((item) => item.id === schoolId);
  const games = featuredEvents.filter((event) => event.schoolId === schoolId);
  const next = games.find((event) => event.status === "upcoming");
  const finals = games.filter((event) => event.status === "final");
  if (!school || !games.length) return null;
  const root = `/schools/${school.slug}`;

  function scroll(direction: number) {
    const row = track.current;
    if (!row) return;
    const end = row.scrollWidth - row.clientWidth;
    const [first, second] = row.children;
    if (!second || !end) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const left = direction > 0 && row.scrollLeft >= end - 1 ? 0
      : direction < 0 && row.scrollLeft <= 1 ? end : row.scrollLeft + direction * step;
    row.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section className="athletics-container featured-games" aria-label={`${school.shortName} featured games`}>
      {next && (
        <div className="featured-match">
          <div>
            <span className="match-kicker">Featured event · {school.shortName}</span>
            <div className="match-sport"><SportIcon sport={next.sport} />{next.team} {next.sport}</div>
            <h2 className="athletics-section-title">{next.opponent}</h2>
            <time dateTime={next.startsAt}>
              {new Date(next.date + "T12:00:00").toLocaleDateString("en-US", {
                weekday: "long", month: "short", day: "numeric",
              })} at {next.time}
            </time>
            <div className="match-venue"><VenuePinIcon />{next.venue}</div>
          </div>
          {next.startsAt && <Countdown startsAt={next.startsAt} />}
          <div className="featured-actions">
            <Link href={`${root}/events/${next.id}`}>Game Details</Link>
            <Link href={`${root}/schedule`}>View Schedule</Link>
          </div>
        </div>
      )}
      {finals.length > 0 && (
        <>
          <div className="results-heading">
            <h2 className="athletics-section-title">{school.shortName} Results</h2>
            <Link href={`${root}/scores`}>All scores →</Link>
            <button aria-label="Previous results" onClick={() => scroll(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
            </button>
            <button aria-label="Next results" onClick={() => scroll(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
            </button>
          </div>
          <div className="results-track" ref={track}>
            {finals.map((event) => {
              const schoolWon = Boolean(
                event.result && event.result.school > event.result.opponent,
              );
              const oppWon = Boolean(
                event.result && event.result.opponent > event.result.school,
              );
              return (
                <Link
                  className="result-card"
                  key={event.id}
                  href={`${root}/events/${event.id}`}
                >
                  <span className="result-stripe result-stripe-top" aria-hidden="true" />
                  <span className="result-stripe result-stripe-bottom" aria-hidden="true" />

                  <div className="result-crests-row">
                    <div className="result-crest-wrap" data-winner={schoolWon}>
                      <TeamCrest school={school} compact />
                    </div>
                    <div className="result-crest-wrap" data-winner={oppWon}>
                      <OpponentCrest name={event.opponent} />
                    </div>
                  </div>

                  <div className="result-score-hero">
                    <span className="result-final-kicker">FINAL</span>
                    <div className="result-big-score">
                      <span data-winner={schoolWon}>
                        {event.result?.school ?? "—"}
                      </span>
                      <i>-</i>
                      <span data-winner={oppWon}>
                        {event.result?.opponent ?? "—"}
                      </span>
                    </div>
                  </div>

                  <div className="result-teams-caption">
                    <span data-winner={schoolWon}>{school.shortName}</span>
                    <span data-winner={oppWon}>{event.opponent}</span>
                  </div>

                  <div className="result-footer-meta">
                    <div className="result-sport-line">
                      <SportIcon sport={event.sport} />
                      <span>
                        {event.team} {event.sport}
                      </span>
                    </div>
                    <div className="result-date">
                      <time dateTime={event.date}>
                        {new Date(event.date + "T12:00:00").toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </time>
                      <span>
                        {event.result ? "Game details" : "Score unavailable"} →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
