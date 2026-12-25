"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const HERO_SLIDES = [
  {
    image: "/images/gallery/nano-football.jpg",
    caption: "Championship Athletics & Friday Night Spirit",
    tag: "Athletics & Pride",
  },
  {
    image: "/images/gallery/nano-volleyball.jpg",
    caption: "Packed Gymnasiums & Student Leadership",
    tag: "Campus Life",
  },
  {
    image: "/images/gallery/nano-tennis.jpg",
    caption: "Spring Conference Courts & Academic Excellence",
    tag: "Student-Athletes",
  },
  {
    image: "/images/gallery/gallery-01.jpg",
    caption: "Community-Supported Arenas & Facilities",
    tag: "District Facilities",
  },
];

export function DistrictHeroSlider({
  districtName,
  city,
  state,
  zoneHref,
  campusCount,
  athleteCount,
}: {
  districtName: string;
  city: string;
  state: string;
  zoneHref: string;
  campusCount: number;
  athleteCount: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="district-web-hero">
      <div className="district-web-hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`district-web-hero-slide ${idx === activeIndex ? "is-active" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt="" />
          </div>
        ))}
      </div>
      <div className="district-web-hero-orb district-orb-one" aria-hidden="true" />
      <div className="district-web-hero-orb district-orb-two" aria-hidden="true" />

      <div className="container district-web-hero-inner">
        <div className="district-web-hero-copy">
          <div className="district-hero-badge-row">
            <span className="district-live-dot" aria-hidden="true" />
            <span className="eyebrow">
              {city}, {state} · Public School System
            </span>
          </div>
          <h1>
            Your Future. <em>Our Focus.</em>
          </h1>
          <p>
            {districtName} empowers every student with innovative STEM
            classrooms, fine arts, career pathways, and championship athletics
            across a connected community of learners.
          </p>
          <div className="district-web-hero-actions">
            <a className="button district-btn-amber" href="#quick-links">
              Family &amp; Student Portals <span>→</span>
            </a>
            <Link className="button button-outline-light" href={zoneHref}>
              Explore Athletics Zone <span>↗</span>
            </Link>
          </div>
        </div>

        <div className="district-hero-right-panel">
          <div className="district-web-hero-stats">
            <div>
              <strong>{campusCount}</strong>
              <span>District Campuses</span>
            </div>
            <div>
              <strong>{athleteCount.toLocaleString()}+</strong>
              <span>Student-Athletes</span>
            </div>
            <div>
              <strong>94.8%</strong>
              <span>Graduation Rate</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Connected Community</span>
            </div>
          </div>

          <div className="district-hero-slide-controls">
            <div className="district-slide-caption">
              <small>{currentSlide.tag}</small>
              <span>{currentSlide.caption}</span>
            </div>
            <div className="district-slide-dots" role="tablist" aria-label="Hero background slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.image}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show slide ${idx + 1}: ${slide.tag}`}
                  className={`district-slide-dot ${idx === activeIndex ? "is-active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <svg
        className="district-hero-curve"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="district-hero-curve-accent"
          d="M0,42 C380,108 1040,-14 1440,50 L1440,96 L0,96 Z"
        />
        <path
          className="district-hero-curve-base"
          d="M0,54 C360,110 1060,0 1440,62 L1440,96 L0,96 Z"
        />
      </svg>
    </section>
  );
}

