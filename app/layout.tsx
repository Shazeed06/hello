import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";
import AdSense from "@/components/AdSense";
import { GtmScript, GtmNoScript } from "@/components/Gtm";
import SiteJsonLd from "@/components/SiteJsonLd";
import ChromeGate from "@/components/ChromeGate";
import SoftScroll from "@/components/motion/SoftScroll";
import Clarity from "@/components/Clarity";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Roboto", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "SIP calculator",
    "EMI calculator",
    "income tax calculator",
    "FD calculator",
    "PPF calculator",
    "NPS calculator",
    "retirement calculator",
    "personal finance India",
    "free financial calculators",
    "finance guides",
  ],
  authors: [{ name: site.authorName, url: `${site.url}/authors/sahil` }],
  // No default `alternates` here on purpose. Next.js REPLACES alternates rather
  // than merging it, so a default canonical of "/" is inherited verbatim by
  // every route that does not set its own, pointing the whole site at the
  // homepage. Each route declares its own canonical (the homepage via HOME in
  // lib/seo.ts); a route with none simply gets no canonical tag, which is safe.
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    locale: "en_IN",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: site.tagline, type: "image/png" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ["/twitter-image"],
  },
  robots: { index: true, follow: true },
  category: "finance",
  ...(site.googleVerification
    ? { verification: { google: site.googleVerification } }
    : {}),
  ...(site.adsenseClientId
    ? { other: { "google-adsense-account": site.adsenseClientId } }
    : {}),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: site.name,
    statusBarStyle: "black-translucent",
  },
};

// Deliberately NOT async and deliberately free of headers()/cookies(): reading
// a request header here opts every route in the app into dynamic rendering.
// Route-level structured data lives in the shared page layouts instead
// (CalcPage, ToolPageLayout, HubPage) and in the individual [slug] pages.
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${onest.variable} h-full`} data-scroll-behavior="smooth">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="help" type="text/plain" href="/llms.txt" />
        {site.adsenseClientId ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClientId}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <GtmNoScript id={site.gtmId} />
        <SiteJsonLd />
        <ChromeGate><Header /></ChromeGate>
        <ChromeGate><SoftScroll /></ChromeGate>
        <main id="main-content" className="flex-1">{children}</main>
        <ChromeGate><Footer /></ChromeGate>
        <ChromeGate><CookieConsent /></ChromeGate>
        <Analytics gaId={site.gaId} />
        <ChromeGate><Clarity projectId={site.clarityId} /></ChromeGate>
        <ChromeGate><AdSense clientId={site.adsenseClientId} /></ChromeGate>
        <GtmScript id={site.gtmId} />
      </body>
    </html>
  );
}
