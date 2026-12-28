"use client";

import React from "react";

export function DragonsLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="West Davidson Dragons Logo"
    >
      {/* Shield base */}
      <path
        d="M14 14L32 6L50 14L46 42L32 54L18 42L14 14Z"
        fill="#052e1b"
        stroke="#22c55e"
        strokeWidth="2.5"
      />
      {/* Stylized dragon head silhouette */}
      <path
        d="M20 29C22 22 29 17 37 16L43 13L40 20L46 22L39 26C35 28 31 29 29 33C27 36 28 39 31 41L23 41C19 39 18 34 20 29Z"
        fill="#16a34a"
      />
      <path
        d="M24 27C27 22 33 19 39 19L35 23L41 25L33 28C29 29 26 31 25 34C23 32 23 29 24 27Z"
        fill="#4ade80"
      />
      {/* Golden eye */}
      <circle cx="31" cy="24" r="2" fill="#ffd21e" />
      {/* Banner */}
      <rect x="6" y="38" width="52" height="16" rx="4" fill="#071e13" stroke="#ffffff" strokeWidth="1.5" />
      <text
        x="32"
        y="50"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="11"
        fontWeight="900"
        fontFamily="var(--font-display), sans-serif"
        fontStyle="italic"
        letterSpacing="0.04em"
      >
        DRAGONS
      </text>
    </svg>
  );
}

export function TeamCrest({
  code,
  className = "w-8 h-8",
}: {
  code: "wd" | "cd" | "nd" | "og" | "ed" | "sd";
  className?: string;
}) {
  if (code === "wd") {
    return <DragonsLogo className={className} />;
  }
  if (code === "cd") {
    // Central Davidson Spartan red helmet style
    return (
      <svg viewBox="0 0 40 40" className={className} fill="none" aria-label="Central Davidson">
        <path
          d="M11 21C11 13 17 8 24 8C27 8 30 9 32 12L26 15C28 17 29 20 29 24C29 29 25 33 20 33C17 33 14 31 13 28L18 27L16 22L11 21Z"
          fill="#dc2626"
        />
        <path d="M18 11C22 10 26 11 28 13L23 16C21 15 19 15 17 16L18 11Z" fill="#ef4444" />
        <path d="M12 20L18 20L17 26L13 25L12 20Z" fill="#ffffff" />
      </svg>
    );
  }
  if (code === "nd") {
    // North Davidson Black Knights orange monogram
    return (
      <svg viewBox="0 0 40 40" className={className} fill="none" aria-label="North Davidson">
        <path d="M6 12H13L18 22V12H23V28H17L11 18V28H6V12Z" fill="#ea580c" stroke="#111827" strokeWidth="1.2" />
        <path d="M21 12H28C32 12 35 15 35 20C35 25 32 28 28 28H21V12ZM26 16.5V23.5H27.8C29.4 23.5 30.3 22.3 30.3 20C30.3 17.7 29.4 16.5 27.8 16.5H26Z" fill="#ea580c" stroke="#111827" strokeWidth="1.2" />
      </svg>
    );
  }
  if (code === "og") {
    // Oak Grove Grizzlies blue monogram
    return (
      <svg viewBox="0 0 40 40" className={className} fill="none" aria-label="Oak Grove">
        <circle cx="16" cy="20" r="9" stroke="#0284c7" strokeWidth="4" />
        <path d="M29 14C25 14 22 17 22 21C22 25 25 28 29 28C32 28 34 26 34 23H28V20H37V23C37 28 33 31 29 31C23 31 19 27 19 21C19 15 23 11 29 11C32 11 35 12 36 14L33 16.5C32 15 31 14 29 14Z" fill="#0369a1" />
      </svg>
    );
  }
  if (code === "sd") {
    // South Davidson blue circle SD
    return (
      <svg viewBox="0 0 40 40" className={className} fill="none" aria-label="South Davidson">
        <circle cx="20" cy="20" r="16" fill="#1e3a8a" />
        <text x="20" y="25" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900" fontFamily="sans-serif">
          SD
        </text>
      </svg>
    );
  }
  // Ledford / East Davidson panther emblem
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-label="Ledford">
      <path d="M8 20C10 13 18 9 27 11L34 15L29 19L33 24L25 29C17 31 10 27 8 20Z" fill="#0f172a" />
      <circle cx="22" cy="18" r="2" fill="#e2e8f0" />
      <path d="M12 22C15 20 19 20 22 22" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CaaBadge({ className = "h-10" }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-start justify-center leading-none ${className}`}>
      <span
        className="text-2xl font-black tracking-tight italic"
        style={{ color: "#1d4ed8", fontFamily: "var(--font-display), sans-serif" }}
      >
        CAA
      </span>
      <span className="text-[7px] font-bold tracking-wider uppercase text-slate-600 whitespace-nowrap">
        Your Brand. Every Game. Every Screen.
      </span>
    </div>
  );
}

export function QuickTileIcon({
  name,
  className = "w-6 h-6",
}: {
  name:
    | "store"
    | "directory"
    | "dragonfly"
    | "tickets"
    | "schedules"
    | "results"
    | "standings"
    | "forms";
  className?: string;
}) {
  switch (name) {
    case "store":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8h12l1 12H5L6 8z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case "directory":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10.5" cy="9.5" r="3.8" />
          <path d="M3.5 22c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" />
          <circle cx="19" cy="10.5" r="3" />
          <path d="M18.5 16c3.2.2 6 2.5 6 6" />
        </svg>
      );
    case "dragonfly":
      return (
        <svg className={className} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 21L21 5c1.5 2.5 1.8 6.5.5 10.5L13 20l-9 1z" />
          <path d="M11 14l10-3" />
          <path d="M9 17l11-2" />
          <path d="M14 10l-3 9" />
        </svg>
      );
    case "tickets":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9a2 2 0 0 0 0 6v2a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-2a2 2 0 0 0 0-6V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v2z" />
          <path d="M13 6v12" strokeDasharray="2 2" />
        </svg>
      );
    case "schedules":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
    case "results":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 21h8M12 17v4" />
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
        </svg>
      );
    case "standings":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 18h16" />
          <rect x="6" y="12" width="3" height="6" />
          <rect x="10.5" y="7" width="3" height="11" />
          <rect x="15" y="10" width="3" height="8" />
        </svg>
      );
    case "forms":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
          <path d="M14 3v5h5M8 12h8M8 16h6" />
        </svg>
      );
  }
}

export function SportIcon({
  name,
  className = "w-5 h-5",
}: {
  name:
    | "basketball"
    | "football"
    | "soccer"
    | "volleyball"
    | "baseball"
    | "softball"
    | "track"
    | "more";
  className?: string;
}) {
  switch (name) {
    case "basketball":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3v18" />
          <path d="M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8" />
        </svg>
      );
    case "football":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M19.5 4.5c-5-1.5-10 0-13.5 3.5S1 16.5 4.5 19.5c3.5 1.5 10 0 13.5-3.5s3-8 1.5-11.5z" />
          <path d="M9 15l6-6M10.5 10.5l3 3M8.5 12.5l3 3" strokeLinecap="round" />
        </svg>
      );
    case "soccer":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <polygon points="12,7.5 16,10.5 14.5,15.5 9.5,15.5 8,10.5" fill="currentColor" />
        </svg>
      );
    case "volleyball":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3c2 5 2 9 0 18M3.5 9.5c5 1 9 4 13.5 9.5M20.5 9.5c-5 1-9 4-13.5 9.5" />
        </svg>
      );
    case "baseball":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M6.5 5.5c2 3 2 10 0 13M17.5 5.5c-2 3-2 10 0 13" strokeDasharray="2 1.5" />
        </svg>
      );
    case "softball":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M7.5 5c2.2 3.2 2.2 10.8 0 14M16.5 5c-2.2 3.2-2.2 10.8 0 14" />
        </svg>
      );
    case "track":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="14" cy="5" r="2" />
          <path d="M7 13l3-3 3 2 4-3M10 10l-1 5 4 2 2 4M7 13l-3 5" />
        </svg>
      );
    case "more":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="6" cy="12" r="1.5" fill="currentColor" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <circle cx="18" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export function StatIcon({
  name,
  className = "w-7 h-7",
}: {
  name: "points" | "rebounds" | "assists" | "steals";
  className?: string;
}) {
  switch (name) {
    case "points":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6h16v9H4z" />
          <path d="M9 11h6M10 11v8M14 11v8M10 15h4" />
        </svg>
      );
    case "rebounds":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <path d="M4.5 12h15M12 4v16" />
        </svg>
      );
    case "assists":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 17c3-5 7-8 14-9" />
          <path d="M15 5l4 3-3 4" />
        </svg>
      );
    case "steals":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v16M16 8c0-2-8-2-8 0s8 2 8 4-8 2-8 4" />
        </svg>
      );
  }
}

