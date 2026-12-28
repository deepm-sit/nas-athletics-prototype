import type React from "react";

export interface SchoolTheme {
  id: string;
  name: string;
  shortName: string;
  mascot: string;
  shortCode: string;
  tagline: string;
  location: string;
  officialUrl: string;
  instagramHandle: string;
  colors: {
    primary: string;
    primaryDark: string;
    primaryDeep: string;
    primaryDarker: string;
    primaryLight: string;
    accent: string;
    accentHover: string;
    accentText: string;
  };
  crest: "wd" | "cd" | "nd" | "og" | "sd" | "ed" | "ld";
  isDefault?: boolean;
}

export const SCHOOL_THEMES: SchoolTheme[] = [
  {
    id: "wd",
    name: "West Davidson High School",
    shortName: "West Davidson",
    mascot: "Dragons",
    shortCode: "WD",
    tagline: "COMPETE / ACHIEVE / REPRESENT",
    location: "200 Dragon Dr., Lexington, NC 27295",
    officialUrl: "https://www.westdavidsonhsathleticzone.com/",
    instagramHandle: "@thedragonsclubwd",
    crest: "wd",
    isDefault: true,
    colors: {
      primary: "#007C43",
      primaryDark: "#004D32",
      primaryDeep: "#002D20",
      primaryDarker: "#001B15",
      primaryLight: "#19A65B",
      accent: "#FFC72C",
      accentHover: "#FFDA44",
      accentText: "#101918",
    },
  },
  {
    id: "cd",
    name: "Central Davidson High School",
    shortName: "Central Davidson",
    mascot: "Spartans",
    shortCode: "CD",
    tagline: "STRENGTH / HONOR / VICTORY",
    location: "Lexington, NC",
    officialUrl: "https://www.centraldavidsonhsathleticzone.com/",
    instagramHandle: "@cdhs_athletics",
    crest: "cd",
    colors: {
      primary: "#B91C1C",
      primaryDark: "#7F1D1D",
      primaryDeep: "#450A0A",
      primaryDarker: "#2B0505",
      primaryLight: "#DC2626",
      accent: "#FBBF24",
      accentHover: "#FCD34D",
      accentText: "#101918",
    },
  },
  {
    id: "nd",
    name: "North Davidson High School",
    shortName: "North Davidson",
    mascot: "Black Knights",
    shortCode: "ND",
    tagline: "PRIDE / TRADITION / EXCELLENCE",
    location: "Lexington, NC",
    officialUrl: "https://www.westdavidsonhsathleticzone.com/",
    instagramHandle: "@ndhs_knights",
    crest: "nd",
    colors: {
      primary: "#C2410C",
      primaryDark: "#7C2D12",
      primaryDeep: "#361408",
      primaryDarker: "#1F0B04",
      primaryLight: "#EA580C",
      accent: "#FACC15",
      accentHover: "#FDE047",
      accentText: "#101918",
    },
  },
  {
    id: "og",
    name: "Oak Grove High School",
    shortName: "Oak Grove",
    mascot: "Grizzlies",
    shortCode: "OG",
    tagline: "GRIT / UNITY / GRIZZLY PRIDE",
    location: "Winston-Salem, NC",
    officialUrl: "https://www.westdavidsonhsathleticzone.com/",
    instagramHandle: "@oakgrovegrizzlies",
    crest: "og",
    colors: {
      primary: "#0369A1",
      primaryDark: "#0C4A6E",
      primaryDeep: "#082F49",
      primaryDarker: "#041A29",
      primaryLight: "#0EA5E9",
      accent: "#FDE047",
      accentHover: "#FEF08A",
      accentText: "#101918",
    },
  },
  {
    id: "sd",
    name: "South Davidson High School",
    shortName: "South Davidson",
    mascot: "Wildcats",
    shortCode: "SD",
    tagline: "FOCUS / FIGHT / FINISH",
    location: "Denton, NC",
    officialUrl: "https://www.southdavidsonathleticzone.com/",
    instagramHandle: "@sdhs_wildcats",
    crest: "sd",
    colors: {
      primary: "#1E3A8A",
      primaryDark: "#172554",
      primaryDeep: "#0F172A",
      primaryDarker: "#090E1A",
      primaryLight: "#2563EB",
      accent: "#F59E0B",
      accentHover: "#FBBF24",
      accentText: "#101918",
    },
  },
  {
    id: "ed",
    name: "East Davidson High School",
    shortName: "East Davidson",
    mascot: "Golden Eagles",
    shortCode: "ED",
    tagline: "SOAR / LEAD / INSPIRE",
    location: "Thomasville, NC",
    officialUrl: "https://www.westdavidsonhsathleticzone.com/",
    instagramHandle: "@edhs_eagles",
    crest: "ed",
    colors: {
      primary: "#991B1B",
      primaryDark: "#5C1111",
      primaryDeep: "#360A0A",
      primaryDarker: "#210505",
      primaryLight: "#B91C1C",
      accent: "#FBBF24",
      accentHover: "#FCD34D",
      accentText: "#101918",
    },
  },
  {
    id: "ld",
    name: "Ledford High School",
    shortName: "Ledford",
    mascot: "Panthers",
    shortCode: "LP",
    tagline: "DISCIPLINE / HEART / LEGACY",
    location: "Thomasville, NC",
    officialUrl: "https://www.westdavidsonhsathleticzone.com/",
    instagramHandle: "@ledfordpanthers",
    crest: "ld",
    colors: {
      primary: "#1E293B",
      primaryDark: "#0F172A",
      primaryDeep: "#090E1A",
      primaryDarker: "#05070D",
      primaryLight: "#334155",
      accent: "#EAB308",
      accentHover: "#FACC15",
      accentText: "#101918",
    },
  },
];

export function buildThemeStyle(theme: SchoolTheme): React.CSSProperties {
  return {
    "--primary": theme.colors.primary,
    "--primary-dark": theme.colors.primaryDark,
    "--primary-deep": theme.colors.primaryDeep,
    "--primary-darker": theme.colors.primaryDarker,
    "--primary-light": theme.colors.primaryLight,
    "--accent": theme.colors.accent,
    "--accent-hover": theme.colors.accentHover,
    "--accent-text": theme.colors.accentText,
    "--gradient-hero": `linear-gradient(120deg, ${theme.colors.primaryDarker} 0%, ${theme.colors.primaryDeep} 55%, ${theme.colors.primaryDarker} 100%)`,
    "--gradient-card": `linear-gradient(145deg, ${theme.colors.primaryDark} 0%, ${theme.colors.primaryDeep} 100%)`,
    "--gradient-section": `linear-gradient(135deg, ${theme.colors.primaryDark} 0%, ${theme.colors.primaryDeep} 100%)`,
    "--gradient-gold": `linear-gradient(135deg, ${theme.colors.accentHover}, ${theme.colors.accent})`,
    "--gradient-header": `linear-gradient(110deg, ${theme.colors.primaryDarker} 0%, ${theme.colors.primaryDarker} 70%, #101918 100%)`,
  } as React.CSSProperties;
}
