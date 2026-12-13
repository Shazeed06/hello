import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Upcoming IPO India: Pipeline, DRHP Status & Dates Guide | CoinMind" },
  description:
    "Upcoming IPO pipeline in India: track SEBI DRHP/RHP milestones for Reliance Jio, NSE, PhonePe, Zepto, OYO, Razorpay, and Hero FinCorp without unverified dates.",
  keywords: [
    "upcoming IPO",
    "upcoming IPO India",
    "new IPO India",
    "upcoming IPO list India",
    "next IPO India",
  ],
  alternates: { canonical: `${site.url}/ipos/upcoming-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Upcoming IPO India: Pipeline & Regulatory Checklist",
    description:
      "Most-awaited Indian mainboard IPOs in the SEBI pipeline — Jio Platforms, NSE, PhonePe, Zepto, OYO, Hero FinCorp & Razorpay.",
    url: `${site.url}/ipos/upcoming-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Upcoming IPO India: Pipeline & Regulatory Checklist",
    description:
      "Most-awaited Indian mainboard IPOs in the SEBI pipeline — Jio Platforms, NSE, PhonePe, Zepto, OYO, Hero FinCorp & Razorpay.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600;

const PIPELINE = [
  { name: "Reliance Jio Platforms", sector: "Telecom & Digital", note: "Expected mainboard debut; official DRHP/RHP & dates awaited.", slug: "reliance-jio-ipo" },
  { name: "National Stock Exchange (NSE)", sector: "Capital Markets", note: "SEBI clearance & DRHP/RHP filing schedule awaited.", slug: "nse-ipo" },
  { name: "Zepto", sector: "Quick Commerce", note: "Draft filing in progress; final issue size & dates TBA.", slug: "zepto-ipo" },
  { name: "PhonePe", sector: "Fintech", note: "UPI payments leader exploring domestic listing; dates TBA.", slug: "phonepe-ipo" },
  { name: "OYO (Oravel Stays)", sector: "Hospitality Tech", note: "Hospitality-tech pipeline issue; final terms await RHP.", slug: "oyo-ipo" },
  { name: "Hero FinCorp", sector: "NBFC", note: "DRHP filed for ₹3,668 cr (fresh + OFS); dates TBA.", slug: "hero-fincorp-ipo" },
  { name: "Razorpay", sector: "Fintech / Payments", note: "Domestic listing preparation post India domicile shift; dates TBA.", slug: "razorpay-ipo" },
  { name: "Allotment Portals Guide", sector: "Investor Guide", note: "How to check BSE, NSE & registrar allotment status safely.", slug: "ipo-allotment-status" },
];

const FAQS = [
  {
    q: "Where do confirmed upcoming IPO dates get published first?",
    a: "Confirmed open, close, price band, allotment, and listing dates come strictly from the company's Red Herring Prospectus (RHP) and official BSE/NSE issue circulars. Dates circulating prior to RHP filing are unconfirmed.",
  },
  {
    q: "Which large companies are in the Indian IPO pipeline?",
    a: "Prominent names tracked by investors include Reliance Jio Platforms, National Stock Exchange (NSE), PhonePe, Zepto, OYO (Oravel Stays), Hero FinCorp, and Razorpay — all awaiting formal RHP timelines.",
  },
  {
    q: "How do I apply for an upcoming IPO?",
    a: "Use an active Demat account and UPI/ASBA mandate during the official RHP bidding window, select at least one lot at cut-off price, and approve the mandate request on your UPI app before the market cut-off.",
  },
  {
    q: "What is the difference between DRHP and RHP?",
    a: "A DRHP (Draft Red Herring Prospectus) is the preliminary filing submitted for SEBI review without dates or price bands. The RHP (Red Herring Prospectus) carries the final SEBI-cleared disclosures, lot size, price band, and official bidding window.",
  },
];

export default function UpcomingIpoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Upcoming IPO India: Pipeline, DRHP Status & How to Apply",
    description:
      "Track the upcoming mainboard IPO pipeline in India along with SEBI DRHP-to-RHP milestones and official application steps.",
    url: `${site.url}/ipos/upcoming-ipo`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-09",
    mainEntityOfPage: `${site.url}/ipos/upcoming-ipo`,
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "IPO Tracker", item: `${site.url}/ipos` },
      { "@type": "ListItem", position: 3, name: "Upcoming IPO", item: `${site.url}/ipos/upcoming-ipo` },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <section className="section-pad bg-white border-b border-border">
        <div className="container-main max-w-[900px]">
          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-6 flex-wrap">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-brand">IPO Tracker</Link>
            <span>›</span>
            <span>Upcoming IPO</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            Upcoming IPO Pipeline in India
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            Track major Indian companies preparing for mainboard listings, understand how SEBI&apos;s DRHP-to-RHP timeline works, and check verified exchange portals once official dates open.
          </p>
          <p className="mt-2 text-xs text-text-muted">Last verified: 9 December 2026 · <span className="text-amber-700">Always confirm live issue dates on BSE &amp; NSE.</span></p>
        </div>
      </section>

      <div className="bg-bg-alt">
        <div className="container-main max-w-[900px] py-10 sm:py-14 space-y-8">
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-text font-semibold leading-relaxed">
              Major private companies in India&apos;s IPO watchlist include Reliance Jio Platforms, National Stock Exchange (NSE), PhonePe, Zepto, OYO, Razorpay, and Hero FinCorp. None of these have active RHP subscription dates declared yet — check official BSE/NSE public-issue circulars for live openings.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-text mb-1">Upcoming IPO Watchlist (Official RHP Awaited)</h2>
            <p className="text-sm text-text-muted mb-4">Click any company below to read its business overview, key risks, and allotment guide. Dates and price bands remain TBA until RHP filing.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PIPELINE.map((co) => (
                <div key={co.name} className="rounded-2xl border border-border bg-white p-5">
                  {co.slug ? (
                    <Link href={`/ipos/${co.slug}`} className="block group">
                      <p className="font-semibold text-text group-hover:text-brand transition-colors flex items-center justify-between">
                        {co.name}
                        <span className="text-xs text-brand">Review →</span>
                      </p>
                      <p className="text-xs text-brand mt-1">{co.sector}</p>
                      <p className="text-xs text-text-muted mt-2">{co.note}</p>
                    </Link>
                  ) : (
                    <div>
                      <p className="font-semibold text-text">{co.name}</p>
                      <p className="text-xs text-brand mt-1">{co.sector}</p>
                      <p className="text-xs text-text-muted mt-2">{co.note}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* How to apply */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-4">How to apply for an upcoming IPO</h2>
            <ol className="space-y-3 text-sm text-text-muted">
              {[
                { title: "Open a demat + trading account", body: "You need a demat account with a broker such as Zerodha, Groww, Angel One or Upstox before you can apply for any IPO." },
                { title: "Keep funds ready (UPI / ASBA)", body: "IPO applications block money via UPI or ASBA rather than debiting it. Make sure your linked bank account has enough balance for at least one lot." },
                { title: "Apply on the open date", body: "On the IPO's open date, go to the IPO section of your broker app, select the IPO, choose at least one lot and bid at the cut-off price, then approve the UPI mandate." },
                { title: "Wait for allotment", body: "For oversubscribed IPOs, allotment is by lottery. Check your status on BSE or the registrar once the basis of allotment is finalised." },
                { title: "Listing day", body: "If allotted, shares are credited to your demat one day before listing. You can then hold or sell on listing day based on the listing price." },
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="h-6 w-6 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <div>
                    <p className="font-medium text-text">{item.title}</p>
                    <p className="mt-0.5">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* FAQ */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Upcoming IPO - FAQs</h2>
            <FaqAccordion items={FAQS} />
          </section>

          {/* Related links */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">More IPO resources</h2>
            <div className="flex flex-wrap gap-2 text-sm">
              <Link href="/ipos" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">IPO Calendar</Link>
              <Link href="/ipos/reliance-jio-ipo" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">Reliance Jio IPO</Link>
              <Link href="/ipos/ipo-gmp-today" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">IPO GMP Today</Link>
              <Link href="/ipos/best-upcoming-ipos-2026" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">Best Upcoming IPOs 2026</Link>
              <Link href="/ipos/mainboard-vs-sme-ipo" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">Mainboard vs SME IPO</Link>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> This page is educational and not investment advice. Official IPO dates, lot sizes, and price bands are valid only once published in the Red Herring Prospectus (RHP) on SEBI, BSE, and NSE websites.
            </p>
          </div>

          <div className="text-center">
            <Link href="/ipos" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline underline-offset-2">
              ← View all IPOs on the CoinMind IPO Calendar
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
