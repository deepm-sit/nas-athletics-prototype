"use client";

import { useEffect, useState } from "react";
import type { SchoolConfig } from "@/lib/data";
import type { InstagramProfilePayload } from "@/app/api/instagram/route";
import { TeamCrest } from "@/components/athletics-brand";

export function InstagramFollowersSection({
  school,
  instagramUrl,
}: {
  school: SchoolConfig;
  instagramUrl: string;
}) {
  const handle = new URL(instagramUrl).pathname.split("/")[1];
  const [profile, setProfile] = useState<InstagramProfilePayload | null>(null);
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    let active = true;
    fetch(`/api/instagram?handle=${encodeURIComponent(handle)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: InstagramProfilePayload | null) => {
        if (active && data?.username === handle && data.posts?.length > 0) {
          setProfile(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [handle]);

  const allItems =
    profile && profile.posts.length > 0
      ? profile.posts.map((post, idx) => ({
          key: post.shortcode,
          image: post.image,
          href: post.permalink,
          alt: `${profile.fullName} Instagram post ${idx + 1}`,
        }))
      : [];

  const totalPages = Math.max(1, Math.ceil(allItems.length / 6));
  const safePage = pageIndex % totalPages;
  const visibleItems = allItems.slice(safePage * 6, safePage * 6 + 6);
  const paddedItems =
    visibleItems.length < 6 && allItems.length >= 6
      ? allItems.slice(allItems.length - 6)
      : visibleItems;

  const displayName = profile?.fullName || `${school.shortName} Athletics`;
  return (
    <div className="v2-social-right">
      <div className="v2-social-profile-bar">
        <div className="v2-social-profile-id">
          <span className="v2-ig-avatar-ring">
            {profile?.profilePicUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                className="v2-ig-avatar-img"
                src={profile.profilePicUrl}
                alt={displayName}
              />
            ) : (
              <TeamCrest school={school} compact />
            )}
          </span>
          <div>
            <b>{profile?.username ?? handle}</b>
            <small>
              {displayName}
              {profile?.followers != null &&
                " · " + profile.followers.toLocaleString() + " followers"}
              {profile?.postsCount != null &&
                " · " + profile.postsCount.toLocaleString() + " posts"}
            </small>
          </div>
        </div>
        <a
          className="v2-ig-outline-btn"
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="12"
              cy="12"
              r="4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
          </svg>
          <span>View on Instagram</span>
        </a>
      </div>

      {paddedItems.length > 0 && (
        <div className="v2-ig-strip-wrap">
          <div className="v2-social-strip v2-ig-ref-strip">
            {paddedItems.map((item) => (
              <a
                className="v2-social-photo v2-ig-ref-photo"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                key={item.key}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.alt} />
              </a>
            ))}
          </div>
          {totalPages > 1 ? (
            <button
              type="button"
              className="v2-ig-next-btn"
              onClick={() => setPageIndex((p) => (p + 1) % totalPages)}
              aria-label="Next Instagram posts"
            >
              ›
            </button>
          ) : (
            <a
              className="v2-ig-next-btn"
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View more Instagram posts"
            >
              ›
            </a>
          )}
        </div>
      )}
    </div>
  );
}
