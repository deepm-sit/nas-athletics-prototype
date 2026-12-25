"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { SchoolConfig } from "@/lib/data";
import { getSchoolMediaSet } from "@/components/athletics-brand";
import { ADMIN_STORAGE_KEY, type AdminDemoStore } from "@/lib/admin-demo";

type GalleryPhoto = {
  image: string;
  title: string;
  count: string;
  fallbackCategory: string;
  season: string;
  subtitle: string;
};

const SEASON_FILTERS = ["All", "Fall", "Winter", "Spring"] as const;

export function SchoolGalleryView({ school }: { school: SchoolConfig }) {
  const root = `/schools/${school.slug}`;
  const baseMedia = useMemo(() => getSchoolMediaSet(school), [school]);
  const [overrideImages, setOverrideImages] = useState<string[] | null>(null);
  const [activeSeason, setActiveSeason] =
    useState<(typeof SEASON_FILTERS)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const syncOverrides = () => {
      try {
        const raw = window.localStorage.getItem(ADMIN_STORAGE_KEY);
        if (!raw) {
          setOverrideImages(null);
          return;
        }
        const store = JSON.parse(raw) as AdminDemoStore;
        const imgs = store.mediaOverrides?.[school.id]?.galleryImages;
        setOverrideImages(imgs && imgs.length > 0 ? imgs : null);
      } catch {
        setOverrideImages(null);
      }
    };
    syncOverrides();
    window.addEventListener("storage", syncOverrides);
    return () => window.removeEventListener("storage", syncOverrides);
  }, [school.id]);

  const allPhotos: GalleryPhoto[] = useMemo(() => {
    return baseMedia.allGalleryItems.map((item, idx) => ({
      ...item,
      image: overrideImages?.[idx] || item.image,
    }));
  }, [baseMedia.allGalleryItems, overrideImages]);

  const filteredPhotos = useMemo(() => {
    if (activeSeason === "All") return allPhotos;
    return allPhotos.filter((p) => p.season === activeSeason);
  }, [activeSeason, allPhotos]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <main id="main-content" className="school-main gallery-page-main">
      <section className="gallery-hero-banner">
        <div className="gallery-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={baseMedia.heroBackdrop} alt="" />
        </div>
        <div className="gallery-hero-scrim" aria-hidden="true" />
        <div className="container gallery-hero-inner">
          <div className="breadcrumb internal-breadcrumb">
            <Link href={root}>{school.shortName}</Link>
            <span>/</span>
            <span>Photo Gallery</span>
          </div>
          <p className="eyebrow">{school.mascot} Visual Archives</p>
          <h1 className="internal-title">
            Photo <em>Gallery.</em>
          </h1>
          <p className="internal-lede">
            Explore game-day photography, championship moments, and campus
            spirit across {school.name}.
          </p>
          <div className="gallery-hero-stats">
            <div>
              <strong>{allPhotos.length}</strong>
              <span>Featured Photos</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Athletic Seasons</span>
            </div>
            <div>
              <strong>{school.mascot}</strong>
              <span>{school.shortName}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container gallery-archive-section">
        <div className="gallery-filter-bar">
          <div className="gallery-filter-pills" role="tablist" aria-label="Filter gallery by season">
            {SEASON_FILTERS.map((season) => {
              const count =
                season === "All"
                  ? allPhotos.length
                  : allPhotos.filter((p) => p.season === season).length;
              return (
                <button
                  key={season}
                  type="button"
                  role="tab"
                  aria-selected={activeSeason === season}
                  className={`gallery-filter-btn ${activeSeason === season ? "is-active" : ""}`}
                  onClick={() => {
                    setActiveSeason(season);
                    setLightboxIndex(null);
                  }}
                >
                  <span>{season}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>
          <Link className="gallery-back-link" href={root}>
            ← Back to {school.shortName} Home
          </Link>
        </div>

        <div className="gallery-page-grid">
          {filteredPhotos.map((item, index) => (
            <button
              key={`${item.image}-${item.title}`}
              type="button"
              className={`gallery-page-card ${index === 0 || index === 5 ? "is-featured" : ""}`}
              onClick={() => setLightboxIndex(index)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.title} loading={index < 4 ? "eager" : "lazy"} />
              <span className="gallery-page-scrim" aria-hidden="true" />
              <span className="gallery-page-top">
                <span className="gallery-page-cat">{item.fallbackCategory}</span>
                <span className="gallery-page-season">{item.season}</span>
              </span>
              <span className="gallery-page-copy">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
                <small>
                  View photo <b>↗</b>
                </small>
              </span>
            </button>
          ))}
        </div>
      </section>

      {activePhoto && lightboxIndex !== null ? (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="gallery-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(null)}
            >
              ✕
            </button>
            <div className="gallery-lightbox-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={activePhoto.image} alt={activePhoto.title} />
              <button
                type="button"
                className="gallery-lightbox-nav is-prev"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredPhotos.length) %
                      filteredPhotos.length,
                  )
                }
              >
                ‹
              </button>
              <button
                type="button"
                className="gallery-lightbox-nav is-next"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                }
              >
                ›
              </button>
            </div>
            <div className="gallery-lightbox-meta">
              <div>
                <span className="gallery-lightbox-badges">
                  <b>{activePhoto.fallbackCategory}</b>
                  <i>{activePhoto.season}</i>
                </span>
                <h3>{activePhoto.title}</h3>
                <p>{activePhoto.subtitle}</p>
              </div>
              <span className="gallery-lightbox-counter">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

