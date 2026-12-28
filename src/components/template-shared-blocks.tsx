"use client";

import type { SchoolConfig, SportEvent } from "@/lib/data";
import { getSchoolMediaSet, SponsorLogo, TeamCrest } from "@/components/athletics-brand";

export function SchoolPartnerAdBanner({
  school,
  image,
  targetHref = "#sports",
}: {
  school: SchoolConfig;
  image: string;
  targetHref?: string;
}) {
  return (
    <section id="sponsors" className="tpl-gd-ad-wrap" aria-label="Featured advertisement">
      <div className="container">
        <a className="v2-partner-banner" href={targetHref}>
          <span className="v2-partner-left">
            <TeamCrest school={school} compact />
            <b>
              CAA
              <small>NAS NETWORK</small>
            </b>
          </span>
          <strong className="v2-partner-headline">
            YOUR BRAND. EVERY
            <br />
            GAME. EVERY SCREEN.
          </strong>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="v2-partner-photo" src={image} alt="Athletics sponsorship" />
          <span className="v2-partner-right">
            <small>Advertise across {school.shortName} athletics all season long.</small>
            <i>VIEW PACKAGES &amp; AVAILABILITY →</i>
          </span>
        </a>
      </div>
    </section>
  );
}

export function SchoolVideosBlock({
  school,
  heading = "CATCH THE ACTION",
}: {
  school: SchoolConfig;
  heading?: string;
}) {
  const mediaSet = getSchoolMediaSet(school);
  const videos = [
    {
      title: `${school.shortName} Varsity Football Highlights`,
      tag: "NFHS NETWORK",
      video: "/videos/football.mp4",
      poster: mediaSet.galleryItems[0]?.image ?? "/images/sports/football.jpg",
      date: "12/22/2026",
    },
    {
      title: `${school.shortName} Basketball Conference Action`,
      tag: "ON DEMAND",
      video: "/videos/basketball.mp4",
      poster: mediaSet.galleryItems[1]?.image ?? "/images/sports/basketball.jpg",
      date: "12/18/2026",
    },
    {
      title: `Spring Track, Field & Stadium Spirit`,
      tag: "REPLAY",
      video: "/videos/track.mp4",
      poster: mediaSet.galleryItems[2]?.image ?? "/images/sports/track.jpg",
      date: "12/15/2026",
    },
  ];

  return (
    <section id="watch" className="tpl-gd-section tpl-gd-dark-band">
      <div className="container">
        <div className="tpl-gd-sec-head tpl-gd-sec-head-light">
          <h2>{heading}</h2>
          <a href="#watch" style={{ color: "#fde047", fontSize: 12, fontWeight: 800 }}>
            NFHS NETWORK ↗
          </a>
        </div>
        <div className="district-video-grid">
          {videos.map((vid) => (
            <article className="district-video-card" key={vid.title}>
              <div className="district-video-frame">
                <video src={vid.video} poster={vid.poster} controls muted playsInline preload="metadata" />
                <span className="district-video-tag">{vid.tag}</span>
              </div>
              <div className="district-video-body">
                <span>{vid.date}</span>
                <h3>{vid.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SchoolSponsorsAndSocialBlock({ school }: { school: SchoolConfig }) {
  const mediaSet = getSchoolMediaSet(school);
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;
  const partners = [
    { name: `${school.shortName} Booster Club`, tier: "Official Athletics Patron" },
    { name: "Atrium Health Sports Medicine", tier: "Medical & Athletic Training Partner" },
    { name: "Carolina First Credit Union", tier: "Presenting Community Sponsor" },
  ];

  return (
    <>
      <section className="partners-pro-band" aria-label="Official community partners">
        <div className="container">
          <div className="partners-pro-head">
            <div>
              <span className="partners-pro-kicker">OFFICIAL SPONSORS</span>
              <h2>OFFICIAL COMMUNITY PARTNERS</h2>
              <p>Powering {school.shortName} {mascotLabel} athletics, facilities, and student-athletes.</p>
            </div>
            <a className="partners-pro-cta" href="#sponsors">
              BECOME A PARTNER ↗
            </a>
          </div>
          <div className="partners-pro-grid">
            {partners.map((partner, idx) => (
              <div className="partners-pro-card" key={partner.name}>
                <div className="partners-pro-logo">
                  <SponsorLogo kind={(["apparel", "medical", "bank"] as const)[idx % 3]} />
                </div>
                <div className="partners-pro-copy">
                  <span className="partners-pro-tier">{partner.tier}</span>
                  <strong>{partner.name}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-social-section" aria-label="Social media">
        <div className="container v2-social-inner">
          <div className="v2-social-left">
            <TeamCrest school={school} compact />
            <div>
              <strong>Follow the {mascotLabel}</strong>
              <div className="v2-social-pills">
                {school.socialLinks.map((s) => (
                  <a key={s.label} href={s.href}>{s.label} ↗</a>
                ))}
              </div>
            </div>
          </div>
          <div className="v2-social-strip">
            {mediaSet.galleryItems.slice(0, 5).map((item) => (
              <a className="v2-social-thumb" href="#gallery" key={item.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.title} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function SchoolTicketModal({
  school,
  event,
  onClose,
}: {
  school: SchoolConfig;
  event: SportEvent;
  onClose: () => void;
}) {
  return (
    <div
      className="photo-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Ticket booking"
      onClick={onClose}
    >
      <div className="ticket-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="photo-lightbox-close"
          onClick={onClose}
          aria-label="Close ticket modal"
        >
          ×
        </button>
        <span className="eyebrow">{school.shortName} E-Tickets</span>
        <h3>{event.sport} · {event.team}</h3>
        <p>{event.home ? "Home vs." : "Away at"} {event.opponent} · {event.date} at {event.time}</p>
        <p className="muted">Venue: {event.venue}</p>
        <div className="ticket-modal-actions">
          <button type="button" className="button button-primary" onClick={onClose}>
            Reserve E-Ticket (\$8)
          </button>
          <button type="button" className="button button-outline-dark" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
