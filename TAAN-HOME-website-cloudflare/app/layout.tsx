import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MetaPixel from "./MetaPixel";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://taanhome.com"),
  title: "TAAN HOME | Modern Luxury Furniture",
  description:
    "Discover modern luxury furniture for considered living. Visit the TAAN HOME showroom in Bangkok.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.jpg?v=3", type: "image/jpeg", sizes: "2048x2048" },
    ],
    shortcut: "/icon.jpg?v=3",
    apple: "/apple-icon.jpg?v=3",
  },
  openGraph: {
    title: "TAAN HOME | Modern Luxury Furniture",
    description:
      "Discover modern luxury furniture for considered living. Visit the TAAN HOME showroom in Bangkok.",
    url: "/",
    siteName: "TAAN HOME",
    type: "website",
    images: [{ url: "/images/taan-hero.webp", alt: "TAAN HOME modern luxury furniture" }],
  },
  other: {
    "codex-preview": "development",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <div className="site-utilities">
          <a
            className="line-add-friend"
            href="https://lin.ee/VHcDbbh"
            target="_blank"
            rel="noopener noreferrer"
            data-meta-event="Contact"
            data-meta-content="Add LINE friend"
            data-meta-category="LINE enquiry"
          >
            <img src="https://scdn.line-apps.com/n/line_add_friends/btn/en.png"
              alt="Add friend on LINE" height={36} referrerPolicy="no-referrer" />
          </a>
          <MetaPixel />
        </div>
        <script src="/analytics.js" defer></script>
        <script
        type="module"
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon='{"token":"d66596f79985435b91c84d7e8ed31a87"}'
        ></script>
      </body>
    </html>
  );
}
