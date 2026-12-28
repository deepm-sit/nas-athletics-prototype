"use client";

import Link from "next/link";
import { useState } from "react";
import { schoolSports, type Season, type SchoolConfig } from "@/lib/data";
import { SportIcon } from "@/components/athletics-brand";

const seasonFilters: Array<"All" | Season> = ["All", "Fall", "Winter", "Spring"];

export function SportsMenu({ school }: { school: SchoolConfig }) {
  const [open, setOpen] = useState(false);
  const [season, setSeason] = useState<"All" | Season>("All");
  const root = `/schools/${school.slug}`;
  const available = school.features.schedules ? schoolSports(school.id) : [];
  const filtered =
    season === "All"
      ? available
      : available.filter((sport) => sport.season === season);
  const boysAndCoed = filtered.filter(
    (sport) => sport.gender === "Boys" || sport.gender === "Coed",
  );
  const girls = filtered.filter((sport) => sport.gender === "Girls");

  const renderColumn = (title: string, list: typeof filtered) => (
    <div className="sports-mega-col">
      <div className="sports-mega-col-title">{title}</div>
      <div className="sports-mega-rows">
        {list.map((sport) => (
          <div className="sports-mega-row" key={sport.id}>
            <Link
              className="sports-mega-name"
              href={`${root}/sports/${sport.id}`}
              onClick={() => setOpen(false)}
            >
              <span className="sports-mega-icon" aria-hidden="true">
                <SportIcon sport={sport.name} />
              </span>
              <span>
                <strong>{sport.name}</strong>
                <small>
                  {sport.season}
                  {sport.gender === "Coed" ? " · Coed" : ""}
                </small>
              </span>
            </Link>
            <div className="sports-mega-links">
              <Link href={`${root}/schedule`} onClick={() => setOpen(false)}>
                Schedule
              </Link>
              {school.features.coachDirectory && (
                <Link href={`${root}/coaches`} onClick={() => setOpen(false)}>
                  Roster
                </Link>
              )}
              {school.features.news && (
                <Link href={`${root}/news`} onClick={() => setOpen(false)}>
                  News
                </Link>
              )}
              {school.features.tickets && (
                <Link href={`${root}/schedule`} onClick={() => setOpen(false)}>
                  Tickets
                </Link>
              )}
            </div>
          </div>
        ))}
        {!list.length && (
          <p className="sports-mega-empty">No programs listed for this season.</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="sports-menu-wrap">
      <button
        type="button"
        className={`sports-menu-trigger${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="sports-mega-menu"
        onClick={() => setOpen((value) => !value)}
      >
        Sports <span className={`nav-chevron${open ? " is-open" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <section
          className="sports-mega-menu sports-mega-full"
          id="sports-mega-menu"
          aria-label="Browse school sports"
        >
          <div className="container sports-mega-inner">
            <div className="sports-mega-bar">
              <div className="sports-mega-seasons" role="tablist" aria-label="Season filter">
                {seasonFilters.map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={season === value}
                    className={season === value ? "is-active" : ""}
                    onClick={() => setSeason(value)}
                  >
                    {value === "All" ? "All Seasons" : value}
                  </button>
                ))}
              </div>
              <div className="sports-mega-actions">
                <Link href={`${root}/sports`} onClick={() => setOpen(false)}>
                  View all sports directory <b>→</b>
                </Link>
                <button
                  type="button"
                  className="sports-mega-close"
                  aria-label="Close sports menu"
                  onClick={() => setOpen(false)}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="sports-mega-columns">
              {renderColumn("Boys & Coed Sports", boysAndCoed)}
              {renderColumn("Girls Sports", girls)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
