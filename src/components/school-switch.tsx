"use client";
import { useRouter } from "next/navigation";
import { schools } from "@/lib/data";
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
