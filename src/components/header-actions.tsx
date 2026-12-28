"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function HeaderSearchButton({ root, schoolName }: { root: string; schoolName: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    setOpen(false);
    setQuery("");
    if (q.includes("sched") || q.includes("game") || q.includes("ticket")) {
      router.push(`${root}/schedule`);
    } else if (q.includes("news") || q.includes("story") || q.includes("winter")) {
      router.push(`${root}/news`);
    } else if (q.includes("photo") || q.includes("gall")) {
      router.push(`${root}/gallery`);
    } else if (q.includes("video") || q.includes("watch") || q.includes("live")) {
      router.push(`${root}/watch`);
    } else if (q.includes("coach") || q.includes("staff") || q.includes("dir")) {
      router.push(`${root}/coaches`);
    } else if (q.includes("form") || q.includes("resour") || q.includes("dragonfly")) {
      router.push(`${root}/resources`);
    } else {
      router.push(`${root}/sports`);
    }
  };

  return (
    <div className="header-search-wrap">
      <button
        type="button"
        className="header-icon-btn"
        aria-label={`Search ${schoolName} athletics`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
      {open && (
        <form className="header-search-popover" onSubmit={handleSubmit} role="search">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sports, schedules, news..."
            aria-label="Search athletics"
            autoFocus
          />
          <button type="submit">GO</button>
        </form>
      )}
    </div>
  );
}

export function FooterNewsletterForm({ mascotLabel }: { mascotLabel: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  if (submitted) {
    return (
      <p className="footer-newsletter-success" role="status">
        Subscribed to {mascotLabel} Athletics updates.
      </p>
    );
  }

  return (
    <form className="footer-newsletter-box" onSubmit={onSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        aria-label="Enter your email for athletics updates"
      />
      <button type="submit">SUBSCRIBE</button>
    </form>
  );
}

