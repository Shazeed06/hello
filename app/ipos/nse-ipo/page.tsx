import type { Metadata } from "next";
import Link from "next/link";
import IpoDematCta from "@/components/IpoDematCta";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "NSE IPO Guide: Listing Status, Business Model & Risks | CoinMind" },
  description:
    "National Stock Exchange of India (NSE) IPO guide: SEBI clearance timeline, derivatives market position, OFS structure expectations, and key investor risks.",
  keywords: [
    "NSE IPO",
    "National Stock Exchange IPO",
    "NSE IPO date",
    "NSE IPO price",
    "NSE share price unlisted",
    "NSE IPO SEBI approval",
  ],
  alternates: { canonical: `${site.url}/ipos/nse-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "NSE IPO Guide: Regulatory Status, Exchange Economics & Risk Review",
    description:
      "What investors track ahead of a National Stock Exchange (NSE) public listing: SEBI regulatory status, Nifty 50 & F&O franchise, and valuation factors.",
    url: `${site.url}/ipos/nse-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NSE IPO Guide: Regulatory Status, Exchange Economics & Risk Review",
    description:
      "What investors track ahead of a National Stock Exchange (NSE) public listing: SEBI regulatory status, Nifty 50 & F&O franchise, and valuation factors.",
    images: ["/opengraph-image"],
  },
};

const LAST_UPDATED = "9 December 2026";

const IPO_DETAILS = [
  { label: "Company", value: "National Stock Exchange of India Limited (NSE)" },
  { label: "IPO Status", value: "Upcoming / Awaited (SEBI NOC & formal DRHP/RHP awaited)" },
  { label: "Price Band", value: "TBA (declared in RHP after SEBI clearance)" },
  { label: "Expected Structure", value: "Predominantly Offer for Sale (OFS) by existing shareholders" },
  { label: "Lot Size", value: "TBA (per RHP)" },
  { label: "Proposed Listing", value: "Mainboard listing (regulatory cross-listing norms apply)" },
];

const PROS = [
  "Dominant share in Indian equity cash and equity derivatives turnover",
  "Owns and operates the flagship Nifty 50 and index-licensing ecosystem through NSE Indices",
  "High-margin, asset-light exchange infrastructure with strong operating cash flows",
  "Structural tailwind from rising domestic demat accounts and mutual fund flows",
];

const CONS = [
  "Listing timeline depends strictly on formal SEBI No-Objection Certificate (NOC) and governance clearances",
  "Regulatory risk around derivatives expiry rules, STT changes, or transaction-fee caps",
  "High unlisted-market valuations can limit upside if an OFS is richly priced",
  "No official public issue dates or confirmed price band exist until DRHP/RHP filing",
];

export default function NseIpoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "NSE IPO Guide: Listing Status, Business Model & Key Risks",
    description:
      "Educational overview of the National Stock Exchange of India (NSE) IPO pipeline, derivatives franchise, and regulatory milestones.",
    url: `${site.url}/ipos/nse-ipo`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-09-16",
    dateModified: "2026-12-09",
    mainEntityOfPage: `${site.url}/ipos/nse-ipo`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is the NSE IPO open or already listed on BSE?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. As of December 2026, the National Stock Exchange of India (NSE) has not listed on public stock exchanges. Confirmed dates, price band, and allotment schedules depend on formal SEBI clearance and DRHP/RHP filings.",
        },
      },
      {
        "@type": "Question",
        name: "Can NSE list its own shares on NSE?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under SEBI regulations against self-listing of stock exchanges, NSE shares would list on another recognised exchange such as BSE unless regulatory frameworks are specifically modified.",
        },
      },
      {
        "@type": "Question",
        name: "Will the NSE IPO likely be an Offer for Sale (OFS)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because NSE generates substantial internal cash reserves, market expectations centre on an Offer for Sale (OFS) allowing existing institutional and long-term shareholders to monetise stakes, though final terms will only be known in the DRHP.",
        },
      },
    ],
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
            <span>NSE IPO Guide</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand bg-brand/10 border border-brand/20 rounded-full px-3 py-1">
              Mainboard Pipeline
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 bg-slate-100 border border-slate-200 rounded-full px-3 py-1">
              SEBI Clearance &amp; RHP Awaited
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            NSE IPO Guide — National Stock Exchange of India
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            An objective investor overview of the awaited National Stock Exchange (NSE) IPO: exchange economics, Nifty
            index licensing, SEBI regulatory hurdles, and what to look for once a formal DRHP is published.
          </p>
          <p className="mt-2 text-xs text-text-muted">Last verified: {LAST_UPDATED}.</p>
        </div>
      </section>

      <div className="bg-bg-alt">
        <div className="container-main max-w-[900px] py-10 sm:py-14 space-y-8">
          <div className="rounded-2xl border border-border bg-white overflow-hidden">
            <div className="p-5 border-b border-border">
              <h2 className="font-bold text-text">NSE IPO Status &amp; Structure Summary</h2>
            </div>
            <div className="divide-y divide-border">
              {IPO_DETAILS.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 px-5 py-3 text-sm">
                  <span className="text-text-muted font-medium shrink-0">{row.label}</span>
                  <span className="text-text text-right">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">About National Stock Exchange of India (NSE)</h2>
            <div className="space-y-3 text-sm text-text-muted leading-relaxed">
              <p>
                Founded in 1992 and headquartered in Mumbai, the National Stock Exchange of India (NSE) pioneered
                electronic screen-based trading in India and owns the Nifty 50 benchmark index through NSE Indices.
              </p>
              <p>
                Its core revenues stem from equity and derivatives transaction charges, clearing and settlement, listing
                fees, data dissemination, and co-location services. Because NSE already carries healthy reserves, any
                public issue is closely watched for institutional OFS pricing relative to listed exchange peers such as BSE.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
              <h2 className="font-bold text-sky-800 mb-3">Key Business Strengths</h2>
              <ul className="space-y-2">
                {PROS.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm text-sky-800">
                    <span className="mt-0.5 shrink-0">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <h2 className="font-bold text-red-800 mb-3">Risks &amp; Regulatory Watchpoints</h2>
              <ul className="space-y-2">
                {CONS.map((c, i) => (
                  <li key={i} className="flex gap-2 text-sm text-red-800">
                    <span className="mt-0.5 shrink-0">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">NSE IPO — Frequently Asked Questions</h2>
            <FaqAccordion
              items={[
                {
                  q: "Is the NSE IPO open or listed yet?",
                  a: "No. NSE has not yet launched an IPO or listed on public exchanges. Subscription dates and pricing depend on SEBI clearance and an official RHP.",
                },
                {
                  q: "Where would NSE shares list?",
                  a: "Because SEBI restricts stock exchanges from listing on their own trading platform, NSE shares are expected to list on BSE.",
                },
                {
                  q: "What should investors check when NSE files its DRHP?",
                  a: "Evaluate revenue sensitivity to F&O volumes and SEBI regulatory circulars, legal contingencies disclosed in the DRHP, OFS proportion, and P/E comparison with listed Indian exchange peers.",
                },
              ]}
            />
          </section>

          <IpoDematCta />

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm text-amber-800">
              <strong>Investment Disclaimer:</strong> Educational content only. CoinMind is not a SEBI-registered
              adviser. Always verify regulatory milestones and final issue pricing on SEBI, BSE, and NSE websites.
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
