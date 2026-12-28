"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { schools } from "@/lib/data";

export function MobileMenuButton({
  target,
  className = "mobile-menu",
  ariaControls,
}: {
  target: string;
  className?: string;
  ariaControls?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(target);
    if (!nav) return;
    nav.classList.toggle("nav-open", isOpen);

    if (isOpen) nav.querySelector<HTMLElement>('a, button, [tabindex="0"]')?.focus();

    const closeMenu = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a")) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key === "Tab" && isOpen) {
        const items = Array.from(
          nav.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]'),
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    nav.addEventListener("click", closeMenu);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      nav.removeEventListener("click", closeMenu);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, target]);

  return (
    <button
      ref={buttonRef}
      className={className}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      aria-controls={ariaControls}
      onClick={() => setIsOpen((open) => !open)}
    >
      {isOpen ? "×" : "☰"}
    </button>
  );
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
