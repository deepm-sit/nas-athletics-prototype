"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { zoneLogos } from "@/lib/athletic-zone";
import type { SchoolConfig } from "@/lib/data";
import { TeamCrest } from "./athletics-brand";

export function AthleticZoneLogos({ school }: { school: SchoolConfig }) {
  const strip = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  const [label, setLabel] = useState<{ name: string; left: number } | null>(null);

  useEffect(() => {
    const container = strip.current;
    const logos = row.current;
    if (!container || !logos) return;
    const observer = new ResizeObserver(() => {
      setLabel(null);
      setScrollable(logos.scrollWidth > container.clientWidth);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    const logos = row.current;
    if (!logos) return;
    setLabel(null);
    const end = logos.scrollWidth - logos.clientWidth;
    const left = direction > 0 && logos.scrollLeft >= end - 1 ? 0
      : direction < 0 && logos.scrollLeft <= 1 ? end
      : logos.scrollLeft + direction * logos.clientWidth * 0.85;
    logos.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  useEffect(() => {
    if (!label) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLabel(null);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [label]);

  function show(element: HTMLElement, name: string) {
    if (!strip.current) return;
    const rect = element.getBoundingClientRect();
    const bounds = strip.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2 - bounds.left;
    const margin = Math.min(125, bounds.width / 2);
    setLabel({ name, left: Math.max(margin, Math.min(center, bounds.width - margin)) });
  }

  return (
    <div
      className="zone-logos"
      ref={strip}
      onMouseLeave={() => setLabel(null)}
      onBlur={() => setLabel(null)}
    >
      {scrollable && (
        <button className="zone-step" aria-label="Previous schools" onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>
      )}
      <div
        ref={row}
        className="v2-zone-crests"
        role="group"
        aria-label="Athletic Zone schools"
        onScroll={(event) => {
          const focused = document.activeElement;
          if (focused instanceof HTMLElement && event.currentTarget.contains(focused)) {
            const rect = focused.getBoundingClientRect();
            const bounds = event.currentTarget.getBoundingClientRect();
            if (rect.left >= bounds.left && rect.right <= bounds.right) {
              show(focused, focused.getAttribute("aria-label") ?? "");
              return;
            }
          }
          setLabel(null);
        }}
      >
        <Link
          className="v2-zone-crest-btn is-active"
          href={`/schools/${school.slug}`}
          aria-label={school.name}
          onMouseEnter={(event) => show(event.currentTarget, school.name)}
          onFocus={(event) => show(event.currentTarget, school.name)}
        >
          <TeamCrest school={school} compact />
        </Link>
        {zoneLogos.map(({ name, src }) => (
          <button
            key={src}
            type="button"
            className="zone-logo"
            aria-label={name}
            onMouseEnter={(event) => show(event.currentTarget, name)}
            onFocus={(event) => show(event.currentTarget, name)}
            onClick={(event) => show(event.currentTarget, name)}
          >
            <Image src={src} alt="" width={36} height={36} unoptimized loading="eager" />
          </button>
        ))}
      </div>
      {scrollable && (
        <button className="zone-step" aria-label="Next schools" onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      )}
      {label && (
        <span className="zone-logo-name" role="tooltip" style={{ left: label.left }}>
          {label.name}
        </span>
      )}
    </div>
  );
}
