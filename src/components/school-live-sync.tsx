"use client";

import { useEffect, useState } from "react";
import type { NewsArticle, SchoolConfig, SportEvent } from "@/lib/data";
import {
  ADMIN_STORAGE_KEY,
  type AdminDemoStore,
  type SchoolMediaOverrides,
} from "@/lib/admin-demo";
import { SchoolHome } from "@/components/school-home";
import { SchoolHomeShowcase } from "@/components/school-home-v2";
import { LAYOUT_PREF_KEY } from "@/components/school-switch";

function colorBrightness(hex: string) {
  const value = hex.replace("#", "");
  const channels =
    value.length === 3
      ? value.split("").map((channel) => parseInt(channel + channel, 16))
      : [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
  return channels[0] * 0.299 + channels[1] * 0.587 + channels[2] * 0.114;
}

function readAdminStore(): AdminDemoStore | null {
  try {
    const raw = window.localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminDemoStore;
  } catch {
    return null;
  }
}

export function SchoolThemeSync({ schoolId }: { schoolId: string }) {
  useEffect(() => {
    const apply = () => {
      const store = readAdminStore();
      const matched = store?.schools?.find((s) => s.id === schoolId);
      const rootEl = document.querySelector<HTMLElement>(".school-site");
      if (!matched || !rootEl) return;
      const { primaryColor, secondaryColor, accentColor } = matched.theme;
      const pBright = colorBrightness(primaryColor);
      const sBright = colorBrightness(secondaryColor);
      const darkColor = pBright < sBright ? primaryColor : secondaryColor;
      const brandColor = pBright < 35 && sBright > 90 ? secondaryColor : primaryColor;
      rootEl.style.setProperty("--school-primary", brandColor);
      rootEl.style.setProperty("--school-secondary", darkColor);
      rootEl.style.setProperty("--school-dark", darkColor);
      rootEl.style.setProperty("--school-accent", accentColor);
    };
    apply();
    window.addEventListener("storage", apply);
    return () => window.removeEventListener("storage", apply);
  }, [schoolId]);

  return null;
}

export function SchoolHomeLive({
  school,
  events,
  news,
}: {
  school: SchoolConfig;
  events: SportEvent[];
  news: NewsArticle[];
}) {
  const [liveSchool, setLiveSchool] = useState(school);
  const [liveNews, setLiveNews] = useState(news);
  const [liveEvents, setLiveEvents] = useState(events);
  const [announcementOverride, setAnnouncementOverride] = useState<
    { id: string; title: string; summary: string } | undefined
  >(undefined);
  const [sponsorsOverride, setSponsorsOverride] = useState<
    Array<{ name: string; tier: string }> | undefined
  >(undefined);
  const [mediaOverrides, setMediaOverrides] = useState<SchoolMediaOverrides | undefined>(
    undefined,
  );
  const [layoutMode, setLayoutMode] = useState<"classic" | "showcase">(
    school.theme.layout === "showcase" ? "showcase" : "classic",
  );

  useEffect(() => {
    const syncLayout = () => {
      try {
        const pref = window.localStorage.getItem(LAYOUT_PREF_KEY);
        if (pref === "classic" || pref === "showcase") {
          setLayoutMode(pref);
          return;
        }
      } catch { /* ignore */ }
    };
    syncLayout();
    const onLayoutEvent = (e: Event) => {
      const detail = (e as CustomEvent<"classic" | "showcase">).detail;
      if (detail === "classic" || detail === "showcase") setLayoutMode(detail);
    };
    window.addEventListener("nas-layout-change", onLayoutEvent);
    return () => window.removeEventListener("nas-layout-change", onLayoutEvent);
  }, []);

  useEffect(() => {
    const rootEl = document.querySelector<HTMLElement>(".school-site");
    if (rootEl) rootEl.setAttribute("data-layout", layoutMode);
  }, [layoutMode]);

  useEffect(() => {
    const sync = () => {
      const store = readAdminStore();
      if (!store) return;

      const matched = store.schools?.find((s) => s.id === school.id);
      const layoutBlocks = store.layouts?.[school.id];
      const navItems = store.navigation?.filter((n) => n.schoolId === school.id);

      if (matched || layoutBlocks || navItems?.length) {
        setLiveSchool((prev) => ({
          ...(matched ?? prev),
          homepageSections: layoutBlocks
            ? layoutBlocks.map((b) => ({ id: b.id, title: b.heading, enabled: b.enabled }))
            : (matched ?? prev).homepageSections,
          navigation: navItems?.length
            ? navItems
                .filter((n) => n.enabled)
                .sort((a, b) => a.order - b.order)
                .map((n) => ({ label: n.label, href: n.href }))
            : (matched ?? prev).navigation,
        }));
      }

      const schoolContent = store.content?.filter((c) => c.schoolId === school.id) ?? [];

      const managedNews = schoolContent.filter(
        (c) => c.kind === "News" && c.status === "Published",
      );
      if (managedNews.length > 0) {
        setLiveNews(
          managedNews.map((c) => ({
            id: c.id,
            schoolId: c.schoolId,
            category: c.kind,
            title: c.title,
            summary: c.summary,
            date: c.updatedAt,
            image: "",
          })),
        );
      }

      const managedAnnouncement = schoolContent.find(
        (c) => c.kind === "Announcement" && c.status === "Published",
      );
      if (managedAnnouncement) {
        setAnnouncementOverride({
          id: managedAnnouncement.id,
          title: managedAnnouncement.title,
          summary: managedAnnouncement.summary,
        });
      }

      const managedEvents = schoolContent.filter(
        (c) => c.kind === "Event" && (c.status === "Published" || c.status === "Scheduled"),
      );
      if (managedEvents.length > 0) {
        const baseIds = new Set(events.map((e) => e.id));
        const customEvents: SportEvent[] = managedEvents
          .filter((c) => !baseIds.has(c.id))
          .map((c, idx) => ({
            id: c.id,
            schoolId: c.schoolId,
            sport: c.title.split(":")[0]?.trim() || "Athletics",
            team: "Varsity",
            opponent: c.title.replace(/^[^:]+:\s*(vs\.|at)?\s*/i, "").trim() || "Opponent",
            date: `2027-02-${String(10 + idx).padStart(2, "0")}`,
            time: "7:00 PM",
            venue: c.summary || "Home Venue",
            home: !/\bat\b/i.test(c.title),
            status: c.status === "Published" ? "final" : "upcoming",
          }));
        if (customEvents.length > 0) {
          setLiveEvents([...customEvents, ...events]);
        }
      }

      const managedSponsors = schoolContent.filter(
        (c) =>
          (c.kind === "Sponsor" || c.kind === "Advertisement") &&
          (c.status === "Published" || c.status === "Scheduled"),
      );
      if (managedSponsors.length > 0) {
        setSponsorsOverride(
          managedSponsors.slice(0, 3).map((s) => ({
            name: s.title,
            tier: s.summary || "Official community partner",
          })),
        );
      }

      if (store.mediaOverrides?.[school.id]) {
        setMediaOverrides(store.mediaOverrides[school.id]);
      }
      if (matched?.theme?.layout === "showcase") {
        const pref = window.localStorage.getItem(LAYOUT_PREF_KEY);
        if (!pref) setLayoutMode("showcase");
      }
    };
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [events, school.id]);

  if (layoutMode === "showcase") {
    return (
      <SchoolHomeShowcase
        school={liveSchool}
        events={liveEvents}
        news={liveNews}
        mediaOverrides={mediaOverrides}
        announcementOverride={announcementOverride}
      />
    );
  }

  return (
    <SchoolHome
      school={liveSchool}
      events={liveEvents}
      news={liveNews}
      mediaOverrides={mediaOverrides}
      announcementOverride={announcementOverride}
      sponsorsOverride={sponsorsOverride}
    />
  );
}
