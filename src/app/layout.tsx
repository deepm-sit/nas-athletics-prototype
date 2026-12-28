import type { Metadata } from "next";
import {
  Anton,
  Archivo_Black,
  Barlow_Condensed,
  Bebas_Neue,
  Chakra_Petch,
  Merriweather,
  Oswald,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Syne,
  Teko,
} from "next/font/google";
import "./globals.css";
import "../styles/templates.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const archivoBlack = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo" });
const barlow = Barlow_Condensed({ weight: ["600", "700", "800"], subsets: ["latin"], variable: "--font-barlow" });
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });
const chakra = Chakra_Petch({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-chakra" });
const merriweather = Merriweather({ weight: ["400", "700", "900"], subsets: ["latin"], variable: "--font-merriweather" });
const oswald = Oswald({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--font-oswald" });
const playfair = Playfair_Display({ weight: ["600", "700", "800"], subsets: ["latin"], variable: "--font-playfair" });
const jakarta = Plus_Jakarta_Sans({ weight: ["400", "500", "600", "700", "800"], subsets: ["latin"], variable: "--font-jakarta" });
const space = Space_Grotesk({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--font-space" });
const syne = Syne({ weight: ["600", "700", "800"], subsets: ["latin"], variable: "--font-syne" });
const teko = Teko({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-teko" });

export const metadata: Metadata = {
  title: {
    default: "NAS Athletics | The game, connected.",
    template: "%s | NAS Athletics",
  },
  description:
    "Connecting school athletics, districts and communities through one digital platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontVars = [
    anton.variable,
    archivoBlack.variable,
    barlow.variable,
    bebas.variable,
    chakra.variable,
    merriweather.variable,
    oswald.variable,
    playfair.variable,
    jakarta.variable,
    space.variable,
    syne.variable,
    teko.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}
