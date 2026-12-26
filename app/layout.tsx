import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import PixelCompanion from "@/components/PixelCompanion";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-sans.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
});

const sourceSerif = localFont({
  src: [
    { path: "./fonts/source-serif-4.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/source-serif-4-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

const dotoDisplay = localFont({
  src: "./fonts/doto.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-pixel",
  display: "swap",
});

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://yobb-bit.github.io/portYob";
const siteUrl = rawSiteUrl.replace(/\/+$/, "");
const ogImageUrl = `${siteUrl}/portrait.jpg`;

export const metadata: Metadata = {
  title: "John Kent Blancaflor — Full-Stack Developer, SEO & Operations",
  description:
    "Portfolio of John Kent Blancaflor — BSIT student in the Philippines building StockRelay, ShiftDesk, SWALTS (SUNBOLT), PILA, Pisoblox, and linkd.design, engineering SEO & AI search visibility (AEO/GEO), and running live digital operations.",
  metadataBase: new URL(`${siteUrl}/`),
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    title: "John Kent Blancaflor — Full-Stack Developer, SEO & Operations",
    description:
      "Building Next.js, React, and Supabase web apps engineered to rank on Google and get cited by ChatGPT & Perplexity.",
    url: `${siteUrl}/`,
    siteName: "John Kent Blancaflor",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: ogImageUrl,
        alt: "John Kent Blancaflor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Kent Blancaflor — Full-Stack Developer, SEO & Operations",
    description:
      "Full-stack web developer & SEO/AEO/GEO specialist building web apps that rank on Google and get cited by AI search.",
    images: [ogImageUrl],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "John Kent Blancaflor",
      url: `${siteUrl}/`,
      image: ogImageUrl,
      jobTitle: "Full-Stack Web Developer & Technical SEO Specialist",
      description:
        "3rd-year BSIT student in the Philippines shipping Next.js & Supabase web products, engineering SEO/AEO/GEO search visibility, and running live digital operations.",
      email: "mailto:johnkenttblancaflor@gmail.com",
      sameAs: [
        "https://github.com/yobb-bit",
        "https://www.facebook.com/itsyaboikent",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Technical SEO",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "Structured Data (JSON-LD)",
        "E-Commerce Operations",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "John Kent Blancaflor — Portfolio",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} ${dotoDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-bg text-ink" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <ThemeProvider>
          {/* Subtle warm paper grain overlay */}
          <div
            aria-hidden="true"
            className="paper-grain pointer-events-none fixed inset-0 z-0"
          />
          {/* Centered 2-column editorial layout: sticky sidebar + main content with equal outer breathing room */}
          <div className="relative z-10 mx-auto max-w-[1220px] lg:grid lg:grid-cols-[264px_1fr] min-h-screen">
            <Header />
            <main className="pt-[53px] lg:pt-0 min-w-0 overflow-x-clip">
              {children}
            </main>
          </div>
          <PixelCompanion />
        </ThemeProvider>
      </body>
    </html>
  );
}
