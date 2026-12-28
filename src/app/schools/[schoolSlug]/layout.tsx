import { notFound } from "next/navigation";
import type { ReactNode, CSSProperties } from "react";
import { getSchoolBySlug } from "@/lib/data";
import { SchoolFooter, SchoolHeader } from "@/components/chrome";
import { SchoolThemeSync } from "@/components/school-live-sync";
export const instant = false;

function hexToRgbTriplet(hex: string) {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return "213 0 0";
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export default async function SchoolLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ schoolSlug: string }>;
}) {
  const { schoolSlug } = await params;
  const school = await getSchoolBySlug(schoolSlug);
  if (!school) notFound();
  const primaryRgb = hexToRgbTriplet(school.theme.primaryColor);
  const secondaryHex =
    school.theme.secondaryColor.toLowerCase() === "#ffffff"
      ? school.theme.primaryColor
      : school.theme.secondaryColor;
  return (
    <div
      className="school-site school-athletics"
      data-layout="showcase"
      style={
        {
          "--color-primary": primaryRgb,
          "--tw-bg-opacity": 1,
          "--school-primary": "rgb(var(--color-primary) / var(--tw-bg-opacity, 1))",
          "--school-secondary": secondaryHex,
          "--school-primary-dark": "var(--school-dark)",
          "--school-dark": secondaryHex,
          "--school-accent": school.theme.accentColor,
          "--school-background": school.theme.backgroundColor,
          "--school-foreground": school.theme.foregroundColor,
          "--school-heading-font": "var(--font-display), 'Barlow Condensed', sans-serif",
          "--school-body-font": "var(--font-sans), 'Inter', sans-serif",
        } as CSSProperties
      }
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SchoolThemeSync schoolId={school.id} />
      <SchoolHeader school={school} />
      {children}
      <SchoolFooter school={school} />
    </div>
  );
}
