import type { Metadata } from "next";
import { Barlow_Condensed, Chakra_Petch, Inter, Permanent_Marker } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  variable: "--font-athletic",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-brush",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "West Davidson Dragons Athletics | Official Athletic Zone",
    template: "%s | West Davidson Dragons Athletics",
  },
  description:
    "Official athletics platform for West Davidson High School Dragons (Lexington, NC) — schedules, live scores, tickets, NFHS highlights, standings, news, photo galleries, and DragonFly resources.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${chakraPetch.variable} ${inter.variable} ${permanentMarker.variable}`}
      style={
        {
          "--font-display": "var(--font-heading)",
          "--font-sans": "var(--font-body)",
        } as React.CSSProperties
      }
    >
      <body>{children}</body>
    </html>
  );
}
