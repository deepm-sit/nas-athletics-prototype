import type { CSSProperties, ReactNode } from "react";
import { getSchoolBySlug } from "@/lib/data";
import { ThemeCustomizer } from "@/components/theme-customizer";

export const instant = false;

function colorBrightness(hex: string) {
  const value = hex.replace("#", "");
  const channels =
    value.length === 3
      ? value.split("").map((channel) => parseInt(channel + channel, 16))
      : [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
  return channels[0] * 0.299 + channels[1] * 0.587 + channels[2] * 0.114;
}

export default async function SchoolLayout({
  children,
}: {
  children: ReactNode;
}) {
  const school = await getSchoolBySlug("jay-m-robinson");
  if (!school) return null;
  const { primaryColor, secondaryColor } = school.theme;
  const primaryBrightness = colorBrightness(primaryColor);
  const secondaryBrightness = colorBrightness(secondaryColor);
  const darkColor = primaryBrightness < secondaryBrightness ? primaryColor : secondaryColor;
  const brandColor = primaryBrightness < 35 && secondaryBrightness > 90 ? secondaryColor : primaryColor;

  return (
    <div className="theme-root">
      <ThemeCustomizer scope="school" />
      <div
        className="school-site"
        data-layout="showcase"
        style={
          {
            "--school-primary": brandColor,
            "--school-secondary": darkColor,
            "--school-dark": darkColor,
            "--school-accent": school.theme.accentColor,
            "--school-background": school.theme.backgroundColor,
            "--school-foreground": school.theme.foregroundColor,
            "--school-heading-font": school.theme.headingFont,
            "--school-body-font": school.theme.bodyFont,
          } as CSSProperties
        }
      >
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </div>
    </div>
  );
}
