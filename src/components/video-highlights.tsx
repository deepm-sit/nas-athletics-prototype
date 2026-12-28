"use client";

import Link from "next/link";
import { useState } from "react";
import { schoolResult, type SchoolConfig, type SportEvent } from "@/lib/data";
import { getSportMedia, SportIcon, TeamCrest } from "@/components/athletics-brand";

export function VideoHighlightsGrid({
  school,
  events,
  mascotLabel,
}: {
  school: SchoolConfig;
  events: SportEvent[];
  mascotLabel: string;
}) {
  const [activeEvent, setActiveEvent] = useState<SportEvent | null>(null);
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = Math.min(2, events.length);
  const maxStart = Math.max(0, events.length - visibleCount);
  const safeStart = Math.min(startIndex, maxStart);
  const visibleEvents = events.slice(safeStart, safeStart + visibleCount);

  return (
    <>
      <div className="video-network-split">
        <div className="video-network-intro">
          <span className="section-kicker">Highlights · moments that matter</span>
          <h2>Catch the {mascotLabel} in action</h2>
          <p>
            Game recaps, standout performances, and school spirit from {school.shortName}{" "}
            Athletics. Hover to preview or click any reel to watch.
          </p>
          <Link className="video-watch-btn" href={`/schools/${school.slug}/watch`}>
            View all videos
          </Link>
          {events.length > 2 && (
            <div className="video-carousel-arrows" aria-label="Highlight carousel controls">
              <button
                type="button"
                aria-label="Previous highlights"
                disabled={safeStart === 0}
                onClick={() => setStartIndex((i) => Math.max(0, i - 1))}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next highlights"
                disabled={safeStart >= maxStart}
                onClick={() => setStartIndex((i) => Math.min(maxStart, i + 1))}
              >
                →
              </button>
            </div>
          )}
        </div>

        <div className="video-network-cards">
          {visibleEvents.map((event) => {
            const media = getSportMedia(event.sport);
            const score = schoolResult(event);
            return (
              <button
                type="button"
                className="video-portrait-card"
                key={event.id}
                onClick={() => setActiveEvent(event)}
                aria-label={`Play ${event.team} ${event.sport} highlights against ${event.opponent}`}
              >
                <video
                  className="video-preview-player"
                  src={media.video}
                  poster={media.image}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onMouseEnter={(e) => {
                    void e.currentTarget.play().catch(() => {});
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                />
                <span className="video-portrait-scrim" aria-hidden="true" />
                <span className="video-team-label">
                  <span className="video-sport-dot" aria-hidden="true">
                    <SportIcon sport={event.sport} />
                  </span>
                  {event.team} {event.sport}
                </span>
                <span className="video-school-logo">
                  <TeamCrest school={school} compact />
                </span>
                <span className="video-center-play" aria-hidden="true">
                  ▶
                </span>
                <span className="video-portrait-footer">
                  <strong>
                    {event.team} {event.sport}: {school.shortName}
                  </strong>
                  <small>
                    {event.status === "final"
                      ? `Final${score ? " " + score.school + "–" + score.opponent : ""} vs. ${event.opponent}`
                      : `Matchup vs. ${event.opponent}`}{" "}
                    · {event.date}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeEvent && (
        <div
          className="video-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEvent.team} ${activeEvent.sport} highlight player`}
          onClick={() => setActiveEvent(null)}
        >
          <div className="video-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal-head">
              <div>
                <span className="section-kicker">
                  {activeEvent.team} {activeEvent.sport} · Highlight Reel
                </span>
                <h3>
                  {school.shortName} vs. {activeEvent.opponent}
                </h3>
              </div>
              <button
                type="button"
                className="video-modal-close"
                onClick={() => setActiveEvent(null)}
                aria-label="Close highlight player"
              >
                ✕
              </button>
            </div>
            <div className="video-modal-player-wrap">
              <video
                src={getSportMedia(activeEvent.sport).video}
                poster={getSportMedia(activeEvent.sport).image}
                controls
                autoPlay
                playsInline
              />
            </div>
            <div className="video-modal-foot">
              <span>
                {activeEvent.date} · {activeEvent.time} · {activeEvent.venue}
              </span>
              <Link href={`/schools/${school.slug}/watch`}>
                Open full Watch hub <b>→</b>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
