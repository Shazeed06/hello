import type { Metadata } from "next";
import Link from "next/link";
import IpoDematCta from "@/components/IpoDematCta";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Jio IPO GMP Guide: How Grey Market Premium Works | CoinMind" },
  description:
    "How Jio Platforms IPO GMP is calculated once a price band is announced, why unquoted pre-RHP GMP numbers are unreliable, and official SEBI caveats.",
  keywords: [
    "Jio IPO GMP today",
    "Jio IPO GMP",
    "Jio Platforms IPO GMP",
    "Jio IPO grey market premium",
    "Jio IPO expected listing price",
  ],
  alternates: { canonical: `${site.url}/ipos/jio-ipo-gmp-today` },
  openGraph: {
    locale: "en_IN",
    title: "Jio IPO GMP Guide: How Grey Market Premium Works",
    description:
      "Understand how grey market premium (GMP) works for mega IPOs like Reliance Jio once an official RHP price band is declared.",
    url: `${site.url}/ipos/jio-ipo-gmp-today`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jio IPO GMP Guide: How Grey Market Premium Works",
    description:
      "Understand how grey market premium (GMP) works for mega IPOs like Reliance Jio once an official RHP price band is declared.",
    images: ["/opengraph-image"],
  },
};

const LAST_UPDATED = "9 December 2026";

const FAQS = [
  {
    q: "Is there a live official GMP for the Reliance Jio IPO today?",
    a: "No official GMP exists. Reliance Jio Platforms has not yet published a Red Herring Prospectus (RHP) or price band with SEBI/exchanges. Without a confirmed upper price band, any quoted grey market premium figure is purely speculative.",
  },
  {
    q: "How is implied listing price calculated from GMP once an IPO opens?",
    a: "Once a company announces its price band in the RHP, traders calculate Implied Listing Price = Upper Price Band + Grey Market Premium (GMP), and Estimated Listing Gain (%) = (GMP ÷ Upper Price Band) × 100.",
  },
  {
    q: "Is GMP regulated by SEBI or traded on BSE/NSE?",
    a: "No. The IPO grey market operates completely outside stock exchanges and is not regulated or endorsed by SEBI, BSE, or NSE. Quoted GMP spreads reflect informal sentiment and frequently diverge sharply from actual listing-day prices.",
  },
  {
    q: "What should investors check instead of GMP before applying?",
    a: "Always review the Red Herring Prospectus (RHP): QIB and NII subscription demand, debt vs growth allocation of IPO proceeds, valuation multiples against listed peers, and company-disclosed risk factors.",
  },
];

export default function JioIpoGmpTodayPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Jio IPO GMP Guide: How Grey Market Premium & Listing Estimates Work",
    description:
      "Educational breakdown of how GMP works for upcoming mega-cap Indian IPOs like Reliance Jio Platforms once official RHP terms are filed.",
    url: `${site.url}/ipos/jio-ipo-gmp-today`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-09",
    mainEntityOfPage: `${site.url}/ipos/jio-ipo-gmp-today`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="section-pad bg-white border-b border-border">
        <div className="container-main max-w-[900px]">
          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-6 flex-wrap">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-brand">IPO Tracker</Link>
            <span>›</span>
            <Link href="/ipos/reliance-jio-ipo" className="hover:text-brand">Jio IPO</Link>
            <span>›</span>
            <span>GMP Guide</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            Jio IPO GMP: Status &amp; How Grey Market Pricing Works
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            How Grey Market Premium (GMP) works for upcoming Indian mainboard IPOs like Reliance Jio Platforms, why
            confirmed numbers only begin after the RHP price band is declared, and how to calculate listing math accurately.
          </p>
          <p className="mt-2 text-xs text-text-muted">
            Last verified: {LAST_UPDATED} · <span className="text-amber-700 font-medium">GMP is unofficial, unregulated and indicative only.</span>
          </p>
        </div>
      </section>

      <div className="bg-bg-alt">
        <div className="container-main max-w-[900px] py-10 sm:py-14 space-y-8">
          <div className="rounded-2xl border border-sky-200 bg-sky-50 p-6">
            <p className="text-xs text-sky-700 font-semibold uppercase tracking-wide">Current Price-Band Status</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-sky-900 mt-1">
              RHP &amp; Price Band Not Yet Declared
            </p>
            <p className="text-sm text-sky-800 mt-2 leading-relaxed">
              Grey market quotes cannot be benchmarked reliably without an official SEBI Red Herring Prospectus (RHP) price band.
              This tracker will display official price-band math only after Reliance Jio Platforms announces formal issue terms.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 space-y-4">
            <h2 className="font-bold text-text">How GMP Listing Math Works (Formula Reference)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-text-muted uppercase font-bold">Implied Listing Price</span>
                <p className="text-sm font-mono font-semibold text-brand mt-1">Upper Band + GMP</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-text-muted uppercase font-bold">Implied Gain %</span>
                <p className="text-sm font-mono font-semibold text-emerald-700 mt-1">(GMP ÷ Upper Band) × 100</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-text-muted uppercase font-bold">Indicative Lot Gain</span>
                <p className="text-sm font-mono font-semibold text-sky-700 mt-1">Lot Size × GMP</p>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              <Link href="/ipos/reliance-jio-ipo" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">
                Full Jio IPO Guide →
              </Link>
              <Link href="/ipos/jio-ipo-allotment-status" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">
                How to Check Allotment Status →
              </Link>
            </div>
          </div>

          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Jio IPO GMP — FAQs</h2>
            <FaqAccordion items={FAQS} />
          </section>

          <IpoDematCta />

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> Grey Market Premium (GMP) is an informal, unregulated indicator not endorsed by
              SEBI, BSE, or NSE. Verify all IPO terms exclusively from official SEBI/exchange/registrar documents before applying.
            </p>
          </div>

          <div className="text-center">
            <Link href="/ipos" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline underline-offset-2">
              ← View CoinMind IPO Calendar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
