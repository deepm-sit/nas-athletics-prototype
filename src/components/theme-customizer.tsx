"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  THEMES,
  getThemeById,
  isDarkColor,
  type ThemeColors,
  type ThemeId,
} from "@/lib/themes";

export interface StoredThemeState {
  themeId: ThemeId;
  colors: ThemeColors;
}

const STORAGE_PREFIX = "nas-sports-tpl-v1-";
const THEME_EVENT = "nas-cms-theme-update";
const DEFAULT_SERIALIZED = JSON.stringify({
  themeId: "stadium-thunder",
  colors: THEMES[0].defaultColors,
});
const memoryStore: Record<string, string> = {};

function readThemeRaw(storageKey: string): string {
  if (memoryStore[storageKey]) return memoryStore[storageKey];
  try {
    const val = window.localStorage.getItem(storageKey);
    if (val) {
      memoryStore[storageKey] = val;
      return val;
    }
  } catch {
    /* ignore storage errors */
  }
  return DEFAULT_SERIALIZED;
}

function parseStoredTheme(raw: string): StoredThemeState {
  try {
    const parsed = JSON.parse(raw) as Partial<StoredThemeState>;
    const theme = getThemeById(parsed.themeId);
    return {
      themeId: theme.id,
      colors: parsed.colors ?? theme.defaultColors,
    };
  } catch {
    return {
      themeId: "stadium-thunder",
      colors: THEMES[0].defaultColors,
    };
  }
}

export function useActiveTheme(scope: "district" | "school"): StoredThemeState {
  const storageKey = `${STORAGE_PREFIX}${scope}`;
  const rawState = useSyncExternalStore(
    (onStoreChange) => {
      const handler = () => onStoreChange();
      window.addEventListener("storage", handler);
      window.addEventListener(THEME_EVENT, handler);
      return () => {
        window.removeEventListener("storage", handler);
        window.removeEventListener(THEME_EVENT, handler);
      };
    },
    () => readThemeRaw(storageKey),
    () => DEFAULT_SERIALIZED,
  );
  return parseStoredTheme(rawState);
}

function applyThemeToDom(state: StoredThemeState) {
  const { themeId, colors } = state;
  const theme = getThemeById(themeId);

  const darkBg = isDarkColor(colors.background);
  const darkSurface = isDarkColor(colors.surface);
  const onPrimary = isDarkColor(colors.primary) ? "#ffffff" : "#111827";
  const onSecondary = isDarkColor(colors.secondary) ? "#ffffff" : "#111827";
  const onAccent = isDarkColor(colors.accent) ? "#ffffff" : "#111827";
  const muted = darkBg ? "#94a3b8" : "#64748b";
  const border = darkSurface ? "rgba(255, 255, 255, 0.14)" : "#dcdad2";

  const targets: HTMLElement[] = [document.documentElement];
  const themeRoot = document.querySelector<HTMLElement>(".theme-root");
  if (themeRoot) targets.push(themeRoot);
  const schoolSite = document.querySelector<HTMLElement>(".school-site");
  if (schoolSite) targets.push(schoolSite);

  for (const el of targets) {
    el.setAttribute("data-theme", theme.id);
    el.style.setProperty("--theme-primary", colors.primary);
    el.style.setProperty("--theme-secondary", colors.secondary);
    el.style.setProperty("--theme-accent", colors.accent);
    el.style.setProperty("--theme-bg", colors.background);
    el.style.setProperty("--theme-surface", colors.surface);
    el.style.setProperty("--theme-text", colors.text);
    el.style.setProperty("--theme-muted", muted);
    el.style.setProperty("--theme-border", border);
    el.style.setProperty("--theme-on-primary", onPrimary);
    el.style.setProperty("--theme-on-secondary", onSecondary);
    el.style.setProperty("--theme-on-accent", onAccent);
    el.style.setProperty("--theme-heading-font", theme.headingFont);
    el.style.setProperty("--theme-body-font", theme.bodyFont);

    el.style.setProperty("--school-primary", colors.primary);
    el.style.setProperty("--school-secondary", colors.secondary);
    el.style.setProperty("--school-dark", colors.secondary);
    el.style.setProperty("--school-accent", colors.accent);
    el.style.setProperty("--school-background", colors.background);
    el.style.setProperty("--school-foreground", colors.text);
    el.style.setProperty("--school-heading-font", theme.headingFont);
    el.style.setProperty("--school-body-font", theme.bodyFont);

    el.style.setProperty("--navy", colors.primary);
    el.style.setProperty("--navy-2", colors.secondary);
    el.style.setProperty("--gold", colors.accent);
    el.style.setProperty("--paper", colors.background);
    el.style.setProperty("--ink", colors.text);
    el.style.setProperty("--muted", muted);
    el.style.setProperty("--line", border);
    el.style.setProperty("--display", theme.headingFont);
    el.style.setProperty("--body", theme.bodyFont);
  }
}

export function ThemeCustomizer({ scope }: { scope: "district" | "school" }) {
  const storageKey = `${STORAGE_PREFIX}${scope}`;
  const [open, setOpen] = useState(false);
  const state = useActiveTheme(scope);
  const { themeId, colors } = state;
  const activeTheme = getThemeById(themeId);

  useEffect(() => {
    applyThemeToDom(state);
  }, [state]);

  const persistAndApply = (next: StoredThemeState) => {
    const serialized = JSON.stringify(next);
    memoryStore[storageKey] = serialized;
    applyThemeToDom(next);
    try {
      window.localStorage.setItem(storageKey, serialized);
    } catch {
      /* ignore storage errors */
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const handleThemeChange = (nextId: ThemeId) => {
    const nextTheme = getThemeById(nextId);
    persistAndApply({
      themeId: nextTheme.id,
      colors: { ...nextTheme.defaultColors },
    });
  };

  return (
    <div className="cms-floating-widget" aria-label="Theme Studio">
      {open && (
        <div className="cms-popover" role="dialog" aria-label="Theme Studio">
          <div className="cms-popover-head">
            <strong>Theme Studio</strong>
            <div className="cms-popover-links">
              <Link href="/district" className={scope === "district" ? "is-active" : ""}>
                District
              </Link>
              <Link href="/school" className={scope === "school" ? "is-active" : ""}>
                School
              </Link>
              <button
                type="button"
                className="cms-popover-close"
                onClick={() => setOpen(false)}
                aria-label="Close Theme Studio"
              >
                ×
              </button>
            </div>
          </div>

          <label className="cms-popover-field">
            <span>Template</span>
            <select
              className="cms-theme-select"
              value={themeId}
              onChange={(e) => handleThemeChange(e.target.value as ThemeId)}
              aria-label="Template"
            >
              {THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>

          <div className="cms-popover-field">
            <span>Color Selection</span>
            <div className="cms-presets-grid">
              {activeTheme.colorPresets.map((preset) => {
                const isActive =
                  preset.primary.toLowerCase() === colors.primary.toLowerCase() &&
                  preset.secondary.toLowerCase() === colors.secondary.toLowerCase() &&
                  preset.accent.toLowerCase() === colors.accent.toLowerCase();
                return (
                  <button
                    key={preset.id}
                    type="button"
                    className={`cms-preset-chip ${isActive ? "is-active" : ""}`}
                    onClick={() =>
                      persistAndApply({
                        themeId,
                        colors: {
                          primary: preset.primary,
                          secondary: preset.secondary,
                          accent: preset.accent,
                          background: preset.background,
                          surface: preset.surface,
                          text: preset.text,
                        },
                      })
                    }
                    title={preset.name}
                  >
                    <span className="cms-preset-dots" aria-hidden="true">
                      <i style={{ background: preset.primary }} />
                      <i style={{ background: preset.secondary }} />
                      <i style={{ background: preset.accent }} />
                    </span>
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="cms-fab-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        title="Open Theme Studio"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 22 9.8C22 5.9 17.5 3 12 3Z" />
          <circle cx="7.5" cy="10.5" r="1.2" />
          <circle cx="10.5" cy="7.5" r="1.2" />
          <circle cx="14.5" cy="7.5" r="1.2" />
          <circle cx="17.5" cy="10.5" r="1.2" />
        </svg>
        <span>Theme</span>
      </button>
    </div>
  );
}
