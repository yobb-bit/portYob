import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import { publicPath } from "@/lib/site-path";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yobb-bit.github.io/portYob";

export const metadata: Metadata = {
  title: "John Kent Blancaflor — Developer & Operations",
  description:
    "Personal portfolio of John Kent Blancaflor — 3rd-year BSIT student in the Philippines shipping web products (PILA, Pisoblox, linkd.design) and running live digital operations.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "John Kent Blancaflor — Developer & Operations",
    description:
      "3rd-year BSIT student building web apps with Next.js, React, and Supabase while executing live digital operations.",
    url: siteUrl,
    siteName: "John Kent Blancaflor",
    locale: "en_US",
    type: "website",
    images: [publicPath("/portrait.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Kent Blancaflor — Developer & Operations",
    description: "3rd-year BSIT student building for the web.",
    images: [publicPath("/portrait.png")],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-bg text-ink" suppressHydrationWarning>
        <ThemeProvider>
          {/* Fixed top-right radial halftone accent matching bryllim.com */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 right-0 h-[55vh] w-[55vw] halftone-wide mask-tr opacity-[0.14] -z-10"
          />
          <Header />
          <main className="pt-[53px] lg:pt-0 lg:pl-56 min-h-screen overflow-x-clip">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
