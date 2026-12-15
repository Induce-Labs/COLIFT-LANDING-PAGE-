import type { Metadata, Viewport } from "next";
import { Fragment_Mono } from "next/font/google";
import localFont from "next/font/local";
import { DemoProvider } from "@/components/DemoContext";
import "./globals.css";

// Geist is self-hosted: Google Fonts serves it from extensionless URLs,
// which the next/font/google loader cannot handle at build time.
const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-geist",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-fragment-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Colift — The Agentic Growth Platform",
    template: "%s — Colift",
  },
  description:
    "Coordinate content, performance marketing, SEO, GEO and landing page optimization in one AI-powered growth workspace.",
  openGraph: {
    title: "Colift — The Agentic Growth Platform",
    description:
      "Coordinate content, performance marketing, SEO, GEO and landing page optimization in one AI-powered growth workspace.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Colift — The Agentic Growth Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Colift — The Agentic Growth Platform",
    description:
      "Coordinate content, performance marketing, SEO, GEO and landing page optimization in one AI-powered growth workspace.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Colift",
      description:
        "An agentic growth workspace bringing content, performance marketing, SEO, GEO and landing page optimization into one coordinated system.",
    },
    {
      "@type": "WebSite",
      name: "Colift",
      description:
        "Coordinate content, performance marketing, SEO, GEO and landing page optimization in one AI-powered growth workspace.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${fragmentMono.variable}`}>
      <body className="min-h-screen bg-white text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
