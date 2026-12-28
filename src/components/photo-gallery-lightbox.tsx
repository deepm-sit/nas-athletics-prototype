"use client";

import { useEffect, useState } from "react";

export interface GalleryPhotoItem {
  image: string;
  title: string;
  tag: string;
  subtitle?: string;
}

export function PhotoLightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: GalleryPhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;
  if (!activeItem) return null;

  return (
    <div
      className="photo-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={onClose}
    >
      <div
        className="photo-lightbox-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="photo-lightbox-close"
          onClick={onClose}
          aria-label="Close photo preview"
        >
          ×
        </button>
        <div className="photo-lightbox-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={activeItem.image} alt={activeItem.title} />
        </div>
        <div className="photo-lightbox-meta">
          <div>
            <span className="photo-lightbox-tag">{activeItem.tag}</span>
            <h3>{activeItem.title}</h3>
            {activeItem.subtitle && <p>{activeItem.subtitle}</p>}
          </div>
          <div className="photo-lightbox-nav">
            <button
              type="button"
              onClick={() =>
                onChangeIndex(
                  ((activeIndex ?? 0) - 1 + items.length) % items.length,
                )
              }
              aria-label="Previous photo"
            >
              ← Prev
            </button>
            <span>
              {(activeIndex ?? 0) + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() =>
                onChangeIndex(((activeIndex ?? 0) + 1) % items.length)
              }
              aria-label="Next photo"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhotoGalleryGrid({
  items,
  gridClassName = "district-gallery-grid",
  tileClassName = "district-gallery-tile",
}: {
  items: GalleryPhotoItem[];
  gridClassName?: string;
  tileClassName?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className={gridClassName}>
        {items.map((item, idx) => (
          <button
            key={`${item.title}-${idx}`}
            type="button"
            className={`${tileClassName} gallery-clickable-tile`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Preview photo: ${item.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.title} />
            <span className="district-gallery-scrim" aria-hidden="true" />
            <div className="district-gallery-copy">
              <small>{item.tag}</small>
              <strong>{item.title}</strong>
              {item.subtitle && <span className="gallery-tile-sub">{item.subtitle}</span>}
            </div>
            <span className="gallery-zoom-badge" aria-hidden="true">
              Preview ⤢
            </span>
          </button>
        ))}
      </div>

      <PhotoLightboxModal
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}

export function SchoolGalleryCards({
  items,
  variant = "classic",
  schoolShortName,
}: {
  items: Array<{
    image: string;
    title: string;
    count: string;
    season?: string;
    subtitle?: string;
    category?: string;
  }>;
  variant?: "classic" | "showcase";
  schoolShortName: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxItems: GalleryPhotoItem[] = items.map((item) => ({
    image: item.image,
    title: item.title,
    tag: item.category ?? item.season ?? item.count,
    subtitle: item.subtitle ?? `${item.count} · ${schoolShortName} Athletics`,
  }));

  if (variant === "showcase") {
    return (
      <>
        <div className="v2-gallery-cards-6">
          {items.map((item, idx) => (
            <button
              type="button"
              className="v2-gallery-card gallery-clickable-tile"
              key={item.title}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Preview photo: ${item.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.title} />
              <span className="v2-gallery-scrim" aria-hidden="true" />
              <span className="v2-gallery-card-top">
                <span className="v2-gallery-pill">{item.count}</span>
                {item.season && <span className="v2-gallery-season">{item.season}</span>}
              </span>
              <span className="v2-gallery-card-content">
                <strong>{item.title}</strong>
                {item.subtitle && <small>{item.subtitle}</small>}
              </span>
            </button>
          ))}
        </div>
        <PhotoLightboxModal
          items={lightboxItems}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChangeIndex={setActiveIndex}
        />
      </>
    );
  }

  return (
    <>
      <div className="gallery-card-grid">
        {items.map((item, index) => (
          <button
            type="button"
            className={`gallery-card gallery-card-${index} gallery-clickable-tile`}
            key={item.title}
            onClick={() => setActiveIndex(index)}
            aria-label={`Preview photo: ${item.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="gallery-card-photo"
              src={item.image}
              alt={`${schoolShortName} ${item.title}`}
            />
            <span className="gallery-card-overlay">
              <b>{item.count}</b>
              <strong>{item.title}</strong>
              <small>{item.category ?? "Athletics"} · Preview photo →</small>
            </span>
          </button>
        ))}
      </div>
      <PhotoLightboxModal
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
