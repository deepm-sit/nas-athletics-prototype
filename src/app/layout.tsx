import type { Metadata } from "next";
import "./globals.css";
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
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
