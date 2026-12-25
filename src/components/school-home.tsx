import Link from "next/link";
import { districts, type NewsArticle, type SchoolConfig, type SportEvent } from "@/lib/data";
import type { SchoolMediaOverrides } from "@/lib/admin-demo";
import {
  getSchoolMediaSet,
  getSportMedia,
  OpponentCrest,
  ShopGearGraphic,
  SponsorLogo,
  SportIcon,
  TeamCrest,
  VenuePinIcon,
} from "@/components/athletics-brand";
import { VideoHighlightsGrid } from "@/components/video-highlights";
import { NewsCarousel } from "@/components/news-carousel";

function schoolHref(school: SchoolConfig, path: string) {
  return `/schools/${school.slug}/${path}`;
}

const SHOP_CATEGORIES = [
  {
    kind: "jersey" as const,
    title: "Game Day Tees & Jerseys",
    subtitle: "Breathable sideline tees & fan jerseys",
    tag: "Fan Favorite",
  },
  {
    kind: "hoodie" as const,
    title: "Varsity Fleece & Hoodies",
    subtitle: "Heavyweight spirit wear for chilly nights",
    tag: "New Arrival",
  },
  {
    kind: "cap" as const,
    title: "Headwear & Sideline Gear",
    subtitle: "Structured caps, visors & accessories",
    tag: "Official Gear",
  },
];

function StoryPhoto({
  index,
  school,
  title,
  badge,
  images,
}: {
  index: number;
  school: SchoolConfig;
  title: string;
  badge: string;
  images: string[];
}) {
  const src = images[index % images.length];
  return (
    <span className={`story-artwork story-artwork-${index}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="story-photo" src={src} alt={`${school.shortName} ${title}`} />
      <span className="story-art-shade" aria-hidden="true" />
      <TeamCrest school={school} compact />
      <span className="story-badge">{badge}</span>
    </span>
  );
}

export function SchoolHome({
  school,
  events,
  news,
  mediaOverrides,
  announcementOverride,
  sponsorsOverride,
}: {
  school: SchoolConfig;
  events: SportEvent[];
  news: NewsArticle[];
  mediaOverrides?: SchoolMediaOverrides;
  announcementOverride?: { id: string; title: string; summary: string };
  sponsorsOverride?: Array<{ name: string; tier: string }>;
}) {
  const districtName =
    districts.find((district) => district.id === school.districtId)?.name ?? "Athletics";
  const hasMascot = !/mascot not supplied/i.test(school.mascot);
  const brandWordmark = hasMascot ? school.mascot : school.shortName;
  const mascotLabel = hasMascot ? school.mascot : school.shortName;
  const stories = school.features.news ? news.slice(0, 3) : [];
  const leadStory = stories[0];
  const eventCards = events.slice(0, 4);
  const sections = new Map(
    school.homepageSections.map((section) => [section.id, section.enabled]),
  );
  const enabled = (...ids: string[]) => ids.some((id) => sections.get(id) !== false);
  const storeHref = school.features.onlineStore
    ? "resources"
    : school.features.registration
      ? "registration"
      : "resources";
  const directoryHref = school.features.coachDirectory ? "coaches" : "resources";
  const featuredEvent = events.find((event) => event.status === "upcoming") ?? events[0];
  const announcement = announcementOverride ?? stories[1] ?? stories[0];
  const upcomingEvents = [
    ...events.filter((event) => event.status === "upcoming"),
    ...events.filter((event) => event.status !== "upcoming"),
  ].slice(0, 4);
  const baseMedia = getSchoolMediaSet(school);
  const mediaSet = mediaOverrides
    ? {
      ...baseMedia,
      heroBackdrop: mediaOverrides.heroBackdrop || baseMedia.heroBackdrop,
      storyImages: mediaOverrides.storyImages?.length
        ? mediaOverrides.storyImages
        : baseMedia.storyImages,
      galleryItems: baseMedia.galleryItems.map((item, idx) => ({
        ...item,
        image: mediaOverrides.galleryImages?.[idx] || item.image,
      })),
    }
    : baseMedia;

  return (
    <main id="main-content" className="school-main school-home-v2">
      {/* 2. School Branding Banner (Immersive Full-Width Hero) */}
      <section className="athletics-hero">
        <div className="athletics-hero-art" aria-hidden="true">
          <div className="hero-light hero-light-one" />
          <div className="hero-light hero-light-two" />
          <div className="hero-crest">
            <TeamCrest school={school} />
            <span>{brandWordmark}</span>
            <small>HOME OF THE {hasMascot ? school.mascot.toUpperCase() : "HOME TEAM"}</small>
          </div>
        </div>

        <div className="athletics-hero-inner">
          <div className="hero-stage-grid">
            <div className="hero-copy-col">
              <p className="athletics-overline">
                {school.city}, {school.state} <span>·</span> {districtName}
              </p>
              <p className="athletics-school-name">{school.shortName}</p>
              <h1 className={hasMascot ? "" : "school-athletics-generic"}>
                <span>{brandWordmark}</span>
                <em>Athletics</em>
              </h1>
              <p className="athletics-tagline">
                Pride in every play. Together for {school.shortName}.
              </p>
              <div className="hero-cta-row">
                <Link className="hero-btn hero-btn-primary" href={schoolHref(school, "schedule")}>
                  Explore Schedule <span>→</span>
                </Link>
                <Link className="hero-btn hero-btn-ghost" href={schoolHref(school, "watch")}>
                  Watch Highlights <span>▶</span>
                </Link>
              </div>
              <div className="athletics-hero-links">
                <Link href={schoolHref(school, "sports")}>Teams</Link>
                <i>/</i>
                <Link href={schoolHref(school, "schedule")}>Games</Link>
                <i>/</i>
                <Link href={schoolHref(school, "watch")}>Highlights</Link>
                <i>/</i>
                <Link href={schoolHref(school, "news")}>News</Link>
                <i>/</i>
                <Link href={schoolHref(school, "gallery")}>Photos</Link>
              </div>
            </div>

            <div className="hero-feature-col">
              <Link
                className="athletics-feature-tile"
                href={
                  leadStory
                    ? schoolHref(school, `news/${leadStory.id}`)
                    : schoolHref(school, "news")
                }
              >
                <StoryPhoto
                  index={0}
                  school={school}
                  title={leadStory?.title ?? `${brandWordmark} updates`}
                  badge="Featured Story"
                  images={mediaSet.storyImages}
                />
                <span className="feature-tile-copy">
                  <span className="feature-pill">Season Spotlight</span>
                  <strong>{leadStory?.title ?? `${brandWordmark} updates`}</strong>
                  <small>
                    {leadStory?.summary ??
                      `Latest news, announcements and program updates from ${school.shortName}.`}
                  </small>
                  <span className="feature-read-more">
                    Read full story <b>→</b>
                  </span>
                </span>
              </Link>
            </div>
          </div>

          <div className="athletics-action-grid">
            <Link className="athletics-action-tile" href={schoolHref(school, storeHref)}>
              <span className="action-icon action-icon-store" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M5 12h22v16H5zM10 12V8a6 6 0 0 1 12 0v4M11 19h10" />
                </svg>
              </span>
              <span>
                <strong>
                  {school.features.onlineStore
                    ? "Online spirit store"
                    : school.features.registration
                      ? "Sports registration"
                      : "Athletics resources"}
                </strong>
                <small>Support the program</small>
              </span>
              <b>→</b>
            </Link>
            <Link className="athletics-action-tile" href={schoolHref(school, directoryHref)}>
              <span className="action-icon action-icon-people" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <circle cx="12" cy="10" r="5" />
                  <circle cx="23" cy="12" r="4" />
                  <path d="M3 27c0-6 4-10 9-10s9 4 9 10M20 19c5-1 9 2 9 7" />
                </svg>
              </span>
              <span>
                <strong>Directory &amp; coaches</strong>
                <small>Meet your athletics staff</small>
              </span>
              <b>→</b>
            </Link>
            <Link className="athletics-ad-tile" href={schoolHref(school, "sponsors")}>
              <div>
                <span className="ad-kicker">COMMUNITY PARTNERS</span>
                <strong>Be seen as a district athletics supporter.</strong>
                <small>
                  Explore sponsorship opportunities <b>→</b>
                </small>
              </div>
            </Link>
          </div>
        </div>

        <div className="v1-hero-waves" aria-hidden="true">
          <svg className="v2-wave v2-wave-back" viewBox="0 0 2880 120" preserveAspectRatio="none">
            <path d="M0,48 C240,104 480,-8 720,48 C960,104 1200,-8 1440,48 C1680,104 1920,-8 2160,48 C2400,104 2640,-8 2880,48 L2880,120 L0,120 Z" />
          </svg>
          <svg className="v2-wave v2-wave-mid" viewBox="0 0 2880 120" preserveAspectRatio="none">
            <path d="M0,64 C240,12 480,112 720,64 C960,12 1200,112 1440,64 C1680,12 1920,112 2160,64 C2400,12 2640,112 2880,64 L2880,120 L0,120 Z" />
          </svg>
          <svg className="v1-wave-front" viewBox="0 0 2880 120" preserveAspectRatio="none">
            <path d="M0,74 C240,116 480,32 720,74 C960,116 1200,32 1440,74 C1680,116 1920,32 2160,74 C2400,116 2640,32 2880,74 L2880,120 L0,120 Z" />
          </svg>
        </div>
      </section>

      {/* Advertisement Banner (Below Hero Banner) */}
      <section className="school-top-ad-band" aria-label="Featured advertisement">
        <Link className="school-partner-banner" href={schoolHref(school, "sponsors")}>
          <span className="partner-logo">
            <TeamCrest school={school} compact />
            <b>
              NAS
              <br />
              <small>ATHLETICS</small>
            </b>
          </span>
          <strong>
            Your brand. Every
            <br />
            game. Every screen.
          </strong>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="partner-banner-photo"
            src={getSportMedia("Football").image}
            alt={`${school.shortName} athletics stadium`}
          />
          <span className="partner-copy">
            <b>Support {school.shortName} athletics</b>
            <small>Explore sponsorship packages and local partnerships</small>
            <i>
              View packages <span>→</span>
            </i>
          </span>
        </Link>
      </section>

      {/* 3. Announcements & Featured Events */}
      <section className="school-announcements-section">
        <div className="announcements-section-inner">
          <div className="announcement-panel">
            <span className="section-kicker">From the athletics office</span>
            <h2>Announcements</h2>
            <Link
              href={
                announcement
                  ? schoolHref(school, `news/${announcement.id}`)
                  : schoolHref(school, "news")
              }
            >
              <b>{announcement?.title ?? `${brandWordmark} updates`}</b>
              <small>
                {announcement?.summary ??
                  `New updates from ${school.shortName} athletics.`}
              </small>
              <i>
                Read full update <span>→</span>
              </i>
            </Link>
          </div>
          <div className="featured-event-panel">
            <span className="section-kicker">Featured matchup</span>
            {featuredEvent ? (
              <Link href={schoolHref(school, "schedule")}>
                <span className="featured-event-mark">
                  <TeamCrest school={school} compact />
                </span>
                <span className="featured-event-copy">
                  <small>
                    {featuredEvent.team} {featuredEvent.sport} ·{" "}
                    {featuredEvent.status === "final" ? "Final score" : "Next game"}
                  </small>
                  <b>
                    {school.shortName} <em>vs.</em> {featuredEvent.opponent}
                  </b>
                  <span>
                    {featuredEvent.date} · {featuredEvent.time} · {featuredEvent.venue}
                  </span>
                </span>
                <strong className="featured-event-arrow">→</strong>
              </Link>
            ) : (
              <p>New featured events will appear here.</p>
            )}
          </div>
        </div>
        <div className="upcoming-schedule-strip">
          <div className="schedule-strip-head">
            <div>
              <span className="section-kicker">Mark your calendar</span>
              <h3>Upcoming events</h3>
            </div>
            <Link href={schoolHref(school, "schedule")}>
              Full schedule <b>→</b>
            </Link>
          </div>
          <div className="upcoming-event-list">
            {upcomingEvents.map((event) => {
              const eventDate = new Date(`${event.date}T12:00:00`);
              const monthLabel = eventDate.toLocaleString("en-US", { month: "short" });
              const weekdayLabel = eventDate.toLocaleString("en-US", { weekday: "short" });
              const dayNum = event.date.slice(8, 10);
              return (
                <Link
                  className="upcoming-event-card"
                  href={schoolHref(school, `events/${event.id}`)}
                  key={event.id}
                >
                  <div className="event-card-top">
                    <span className="event-sport-pill">
                      <SportIcon sport={event.sport} />
                      <span>
                        {event.team} {event.sport}
                      </span>
                    </span>
                    <span className={`event-home-pill ${event.home ? "is-home" : "is-away"}`}>
                      {event.home ? "Home" : "Away"}
                    </span>
                  </div>

                  <div className="event-card-datetime">
                    <strong>
                      {weekdayLabel}, {monthLabel} {dayNum}
                    </strong>
                    <span>{event.time}</span>
                  </div>

                  <div className="event-matchup-logos">
                    <div className="event-team-side">
                      <TeamCrest school={school} compact />
                      <span>{school.shortName}</span>
                    </div>
                    <span className="event-vs-badge">VS</span>
                    <div className="event-team-side">
                      <OpponentCrest name={event.opponent} />
                      <span>{event.opponent}</span>
                    </div>
                  </div>

                  <div className="event-venue-bar">
                    <span className="event-venue-info">
                      <VenuePinIcon />
                      <span>
                        <strong>{event.venue}</strong>
                        <small>
                          {event.home ? `${school.city}, ${school.state}` : "Visitor Venue"}
                        </small>
                      </span>
                    </span>
                    <span className="event-venue-arrow" aria-hidden="true">
                      →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Highlights (Editorial Split + 2-Card Video Carousel) */}
      {enabled("games", "watch") && (
        <section className="school-video-section">
          <div className="video-section-inner">
            <VideoHighlightsGrid
              school={school}
              events={eventCards}
              mascotLabel={mascotLabel}
            />
          </div>
        </section>
      )}

      {/* 5. News (Horizontal Editorial Carousel) */}
      {enabled("news") && (
        <section className="school-news-section">
          <div className="news-section-inner">
            <div className="news-section-head">
              <div className="news-wordmark">
                <span className="section-kicker">Editorial &amp; Program Stories</span>
                <h2>
                  <span>{brandWordmark}</span> News
                </h2>
              </div>
              <Link className="section-cta" href={schoolHref(school, "news")}>
                View all news <b>→</b>
              </Link>
            </div>

            <NewsCarousel
              school={school}
              stories={news}
              storyImagesOverride={mediaSet.storyImages}
            />
          </div>
        </section>
      )}

      {/* Team Shop Showcase */}
      <section className="school-shop-section">
        <div className="shop-section-inner">
          <div className="shop-section-head">
            <div>
              <span className="section-kicker">Official Spirit Wear · {school.shortName}</span>
              <h2>
                {mascotLabel} <span>Team Shop</span>
              </h2>
            </div>
            <Link className="section-cta" href={schoolHref(school, storeHref)}>
              Visit team store <b>→</b>
            </Link>
          </div>

          <div className="shop-category-grid">
            {SHOP_CATEGORIES.map((item) => (
              <Link
                className="shop-category-card"
                href={schoolHref(school, storeHref)}
                key={item.kind}
              >
                <div className="shop-card-stage">
                  <span className="shop-card-tag">{item.tag}</span>
                  <ShopGearGraphic kind={item.kind} school={school} />
                </div>
                <div className="shop-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                  <span className="shop-card-cta">
                    Shop collection <b>→</b>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery (Spacious Immersive Photo & Media Showcase) */}
      {enabled("news") && (
        <section className="school-gallery-section">
          <div className="gallery-section-inner">
            <div className="gallery-head">
              <div className="gallery-intro">
                <span className="gallery-camera" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M4 8h3l1.5-2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="14"
                      r="3.2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </span>
                <div>
                  <span className="section-kicker">Visual archives</span>
                  <h2>Latest photo galleries</h2>
                  <p>Explore the play-by-play from {mascotLabel} athletics.</p>
                </div>
              </div>
              <Link className="gallery-all-btn" href={schoolHref(school, "gallery")}>
                View all photos <b>→</b>
              </Link>
            </div>
            <div className="gallery-card-grid">
              {mediaSet.galleryItems.slice(0, 3).map((item, index) => {
                const category = stories[index]?.category ?? item.fallbackCategory;
                return (
                  <Link
                    className={`gallery-card gallery-card-${index}`}
                    href={schoolHref(school, "gallery")}
                    key={item.title}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="gallery-card-photo"
                      src={item.image}
                      alt={`${school.shortName} ${item.title}`}
                    />
                    <span className="gallery-card-overlay">
                      <b>{item.count}</b>
                      <strong>{item.title}</strong>
                      <small>{category} · View collection →</small>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Local Community Partners (Animated Brand Partner Showcase) */}
      <section className="school-advertisements-section">
        <div className="ad-section-head">
          <div>
            <span className="section-kicker">Community powered</span>
            <h2>Official local partners</h2>
          </div>
          <p>Local partners help make every season possible for our student-athletes.</p>
        </div>
        {(() => {
          const basePartners = [
            {
              kind: "bank" as const,
              name: sponsorsOverride?.[0]?.name ?? `${school.city} Community Bank`,
              tier: sponsorsOverride?.[0]?.tier ?? "Presenting partner",
            },
            {
              kind: "medical" as const,
              name: sponsorsOverride?.[1]?.name ?? "Homefield Sports Medicine",
              tier: sponsorsOverride?.[1]?.tier ?? "Official sports medicine",
            },
            {
              kind: "apparel" as const,
              name: sponsorsOverride?.[2]?.name ?? "Game Plan Outfitters",
              tier: sponsorsOverride?.[2]?.tier ?? "Team apparel partner",
            },
            {
              kind: "fitness" as const,
              name: "Summit Performance & Rehab",
              tier: "Athletic training partner",
            },
            {
              kind: "dining" as const,
              name: "Sideline Smokehouse & Grill",
              tier: "Game-day hospitality partner",
            },
            {
              kind: "tech" as const,
              name: "Apex Fiber & Live Media",
              tier: "Official broadcast partner",
            },
          ];
          const extraOverrides =
            sponsorsOverride && sponsorsOverride.length > 3
              ? sponsorsOverride.slice(3).map((s, idx) => ({
                  kind: (["fitness", "dining", "tech"] as const)[idx % 3],
                  name: s.name,
                  tier: s.tier,
                }))
              : [];
          const partners = [...basePartners.slice(0, 3), ...(extraOverrides.length ? extraOverrides : basePartners.slice(3))];
          const marqueeItems = [...partners, ...partners];
          return (
            <div className="local-sponsor-marquee" aria-label="Official local brand partners">
              <div className="local-sponsor-track">
                {marqueeItems.map((partner, idx) => (
                  <Link
                    className={`local-sponsor-card partner-tone-${idx % 3}`}
                    href={schoolHref(school, "sponsors")}
                    key={`${partner.name}-${idx}`}
                  >
                    <span className="sponsor-logo-badge">
                      <SponsorLogo kind={partner.kind} />
                    </span>
                    <div>
                      <b>{partner.name}</b>
                      <small>{partner.tier}</small>
                    </div>
                    <i>
                      OFFICIAL PARTNER <span>↗</span>
                    </i>
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}
        <div className="sponsor-cta-strip">
          <div>
            <strong>Put your business in front of every {school.shortName} fan.</strong>
            <small>Stadium signage, digital scoreboards, and season-long athletic sponsorships.</small>
          </div>
          <Link className="sponsor-cta-btn" href={schoolHref(school, "sponsors")}>
            Become a Partner <span>→</span>
          </Link>
        </div>
      </section>

      {/* Social Community Band (Above Footer) */}
      <section className="school-social-band">
        <div className="social-band-head">
          <div className="social-follow">
            <TeamCrest school={school} compact />
            <div>
              <small>Follow the {mascotLabel}</small>
              <b>the{school.slug.replaceAll("-", "")}athletics</b>
            </div>
          </div>
          <a className="social-follow-button" href={school.socialLinks[0]?.href ?? "#social"}>
            ◎ Follow @{mascotLabel} ↗
          </a>
        </div>
        <div
          className="school-social-mosaic"
          aria-label={`${school.shortName} athletics moments`}
        >
          {mediaSet.socialMoments.map((moment, index) => (
            <span className={`social-tile social-tile-${index}`} key={moment.label}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={moment.image} alt={`${school.shortName} ${moment.label}`} />
              <b>{moment.label}</b>
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
