"use client";

import Link from "next/link";
import { useRef } from "react";
import type { NewsArticle, SchoolConfig } from "@/lib/data";
import { getSchoolMediaSet, TeamCrest } from "@/components/athletics-brand";

export function NewsCarousel({
  school,
  stories,
  storyImagesOverride,
}: {
  school: SchoolConfig;
  stories: NewsArticle[];
  storyImagesOverride?: string[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const defaultMedia = getSchoolMediaSet(school);
  const storyImages = storyImagesOverride?.length
    ? storyImagesOverride
    : defaultMedia.storyImages;

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * 380, behavior: "smooth" });
  };

  return (
    <div className="news-carousel-wrap">
      <div className="news-carousel-track" ref={trackRef}>
        {stories.map((story, index) => {
          const src = storyImages[index % storyImages.length];
          return (
            <Link
              className="news-carousel-card"
              href={`/schools/${school.slug}/news/${story.id}`}
              key={story.id}
            >
              <div className="news-carousel-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${school.shortName} ${story.title}`} />
                <span className="news-carousel-crest">
                  <TeamCrest school={school} compact />
                </span>
              </div>
              <div className="news-carousel-meta">
                <span>{story.category}</span>
                <i>·</i>
                <span>{story.date}</span>
              </div>
              <h3>{story.title}</h3>
              <p>{story.summary}</p>
            </Link>
          );
        })}
      </div>

      {stories.length > 1 && (
        <div className="news-carousel-controls" aria-label="News carousel controls">
          <button
            type="button"
            aria-label="Previous news stories"
            onClick={() => scrollByCard(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next news stories"
            onClick={() => scrollByCard(1)}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

