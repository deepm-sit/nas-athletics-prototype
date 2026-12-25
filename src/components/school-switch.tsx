"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { schools } from "@/lib/data";

export const LAYOUT_PREF_KEY = "nas-school-layout-pref";

export function MobileMenuButton({ target, className = "mobile-menu" }: { target: string; className?: string }) {
  return <button className={className} aria-label="Open navigation menu" aria-expanded="false" onClick={(event) => { const nav = document.querySelector(target); const open = nav?.classList.toggle("nav-open") ?? false; event.currentTarget.setAttribute("aria-expanded", String(open)); }}>☰</button>;
}

export function SchoolSwitch({ current }: { current: string }) {
  const router = useRouter();
  return (
    <label className="school-selector">
      <span>SWITCH SCHOOL</span>
      <select
        aria-label="Switch school"
        value={current}
        onChange={(e) => router.push(`/schools/${e.target.value}`)}
      >
        {schools.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.shortName} · {s.mascot}
          </option>
        ))}
      </select>
    </label>
  );
}

export function LayoutSwitch({ defaultLayout = "classic" }: { defaultLayout?: "classic" | "showcase" }) {
  const [mode, setMode] = useState<"classic" | "showcase">(defaultLayout);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(LAYOUT_PREF_KEY);
        if (saved === "classic" || saved === "showcase") {
          setMode(saved);
        }
      } catch { /* ignore storage errors */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const choose = (next: "classic" | "showcase") => {
    setMode(next);
    try {
      window.localStorage.setItem(LAYOUT_PREF_KEY, next);
      window.dispatchEvent(new CustomEvent("nas-layout-change", { detail: next }));
    } catch { /* ignore storage errors */ }
  };

  return (
    <div className="layout-switch-pill" role="group" aria-label="School page layout version">
      <button
        type="button"
        className={mode === "classic" ? "is-active" : ""}
        onClick={() => choose("classic")}
      >
        V1
      </button>
      <button
        type="button"
        className={mode === "showcase" ? "is-active" : ""}
        onClick={() => choose("showcase")}
      >
        V2
      </button>
    </div>
  );
}
