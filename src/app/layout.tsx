import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BRJ Gold — Jewellery with a Story",
    template: "%s | BRJ Gold",
  },
  description:
    "Discover thoughtfully crafted gold jewellery, timeless everyday pieces and heirloom-worthy designs from BRJ Gold.",
  applicationName: "BRJ Gold",
  openGraph: {
    type: "website",
    title: "BRJ Gold — Jewellery with a Story",
    description: "Jewellery made to become part of your story.",
    siteName: "BRJ Gold",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f5f0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
