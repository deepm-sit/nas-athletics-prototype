import { notFound } from "next/navigation";
import type { ReactNode, CSSProperties } from "react";
import { getSchoolBySlug } from "@/lib/data";
import { SchoolFooter, SchoolHeader } from "@/components/chrome";
import { SchoolThemeSync } from "@/components/school-live-sync";
export const instant = false;

function colorBrightness(hex: string) {
  const value = hex.replace("#", "");
  const channels = value.length === 3
    ? value.split("").map((channel) => parseInt(channel + channel, 16))
    : [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
  return channels[0] * 0.299 + channels[1] * 0.587 + channels[2] * 0.114;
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
  const { primaryColor, secondaryColor } = school.theme;
  const primaryBrightness = colorBrightness(primaryColor);
  const secondaryBrightness = colorBrightness(secondaryColor);
  const darkColor = primaryBrightness < secondaryBrightness ? primaryColor : secondaryColor;
  const brandColor = primaryBrightness < 35 && secondaryBrightness > 90 ? secondaryColor : primaryColor;
  return (
    <div
      className="school-site"
      style={
        {
          "--school-primary": brandColor,
          "--school-secondary": darkColor,
          "--school-dark": darkColor,
          "--school-accent": school.theme.accentColor,
          "--school-background": school.theme.backgroundColor,
          "--school-foreground": school.theme.foregroundColor,
          "--school-heading-font": "var(--font-display), 'Barlow Condensed', sans-serif",
          "--school-body-font": "var(--font-sans), 'Plus Jakarta Sans', sans-serif",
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
