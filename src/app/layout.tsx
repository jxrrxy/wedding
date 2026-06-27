import type { Metadata, Viewport } from "next";
import "./globals.css";
import { wedding } from "@/data/wedding";

export const metadata: Metadata = {
  metadataBase: new URL("https://wedding-invitation.local"),
  title: `${wedding.couple.displayNames} | Wedding invitation`,
  description: "Премиальное digital-приглашение на свадьбу с RSVP формой и персональными ссылками.",
  openGraph: {
    title: `${wedding.couple.displayNames} | ${wedding.dateText}`,
    description: wedding.copy.heroPhrase,
    images: [
      {
        url: wedding.images.og,
        width: 1024,
        height: 1536,
        alt: wedding.couple.displayNames
      }
    ],
    type: "website"
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbf4ec"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
