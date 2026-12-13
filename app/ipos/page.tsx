import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import IpoGmpTracker from "@/components/IpoGmpTracker";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "IPO Calendar India: Upcoming IPO Pipeline & GMP Guide | CoinMind" },
  description:
    "Track upcoming Indian mainboard IPOs in the SEBI pipeline (Reliance Jio, NSE, Zepto, PhonePe, OYO, Hero FinCorp), how GMP works, and official BSE/NSE allotment links.",
  keywords: [
    "upcoming IPO India",
    "IPO calendar India",
    "IPO GMP guide",
    "Jio IPO",
    "NSE IPO",
    "mainboard IPO India",
    "IPO allotment status",
  ],
  alternates: { canonical: `${site.url}/ipos` },
  openGraph: {
    locale: "en_IN",
    title: "IPO Calendar India: Upcoming IPO Pipeline & Allotment Links",
    description:
      "Track awaited mainboard IPOs in India, how grey market premium (GMP) works, ASBA/UPI application steps, and direct BSE/NSE/registrar allotment portals.",
    url: `${site.url}/ipos`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPO Calendar India: Upcoming IPO Pipeline & Allotment Links",
    description:
      "Track awaited mainboard IPOs in India, how grey market premium (GMP) works, ASBA/UPI application steps, and direct BSE/NSE/registrar allotment portals.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600; // 1 hour background revalidation

const BIG_UPCOMING = [
  { name: "Reliance Jio Platforms", sector: "Telecom & Digital", slug: "reliance-jio-ipo", note: "Expected mainboard debut; official DRHP/RHP dates & price band awaited." },
  { name: "National Stock Exchange (NSE)", sector: "Capital Markets", slug: "nse-ipo", note: "SEBI clearance & formal DRHP/RHP schedule awaited." },
  { name: "Zepto", sector: "Quick Commerce", slug: "zepto-ipo", note: "Draft filing in progress; final issue size & dates await SEBI RHP." },
  { name: "PhonePe", sector: "Fintech", slug: "phonepe-ipo", note: "UPI payments leader exploring domestic listing; dates TBA." },
  { name: "OYO (Oravel Stays)", sector: "Hospitality Tech", slug: "oyo-ipo", note: "Pipeline mainboard issue; final prospectus terms awaited." },
  { name: "Hero FinCorp", sector: "NBFC", slug: "hero-fincorp-ipo", note: "DRHP filed for ₹3,668 cr issue; RHP dates & price band awaited." },
  { name: "Razorpay", sector: "Fintech / Payments", slug: "razorpay-ipo", note: "Redomiciled to India ahead of prospective mainboard IPO." },
  { name: "SME vs Mainboard Guide", sector: "Investor Education", slug: "mainboard-vs-sme-ipo", note: "Compare lot sizes, liquidity & SEBI eligibility rules before applying." },
];

export default function IpoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Upcoming Mainboard IPO Pipeline in India",
    description: "Tracked upcoming Indian IPOs awaiting SEBI RHP filings and official issue dates",
    url: `${site.url}/ipos`,
    numberOfItems: BIG_UPCOMING.length,
    itemListElement: BIG_UPCOMING.map((ipo, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: ipo.name,
      url: `${site.url}/ipos/${ipo.slug}`,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "How do I check confirmed IPO open and close dates?", acceptedAnswer: { "@type": "Answer", text: "Official IPO dates, price bands, and lot sizes become confirmed only when a company files its Red Herring Prospectus (RHP) with SEBI and publishes notice on BSE and NSE." } },
      { "@type": "Question", name: "What is IPO GMP (Grey Market Premium)?", acceptedAnswer: { "@type": "Answer", text: "GMP is an informal, unregulated grey-market spread quoted ahead of listing. It is not endorsed by SEBI, BSE, or NSE and does not guarantee actual listing gains." } },
      { "@type": "Question", name: "What is the minimum investment for a mainboard IPO?", acceptedAnswer: { "@type": "Answer", text: "Under SEBI norms, one retail mainboard IPO lot typically ranges between ₹10,000 and ₹15,000 at the upper price band." } },
      { "@type": "Question", name: "What is ASBA in IPO?", acceptedAnswer: { "@type": "Answer", text: "ASBA (Application Supported by Blocked Amount) blocks the bid amount in your bank account instead of debiting it upfront. Funds are debited only if shares are allotted." } },
      { "@type": "Question", name: "How is retail IPO allotment decided?", acceptedAnswer: { "@type": "Answer", text: "When the retail category is oversubscribed, SEBI rules mandate a computerised lottery where each valid applicant has an equal probability of receiving one minimum lot." } },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="section-pad bg-white border-b border-border">
        <div className="container-main space-y-10">
          <IpoGmpTracker />

          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-6">
            <Link href="/" className="hover:text-brand transition-colors">Home</Link>
            <span>›</span>
            <span>IPO Tracker</span>
          </nav>
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-brand bg-brand/10 border border-brand/20 rounded-full px-3 py-1 mb-3">
            Indian IPO Pipeline &amp; Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            Upcoming IPOs in India: Pipeline, Allotment &amp; GMP Guide
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            Track major Indian companies in the SEBI IPO pipeline, learn how DRHP-to-RHP pricing works, calculate GMP listing math safely, and verify allotments directly on official registrar and exchange portals.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-text-muted">
            <span className="bg-bg-alt border border-border px-3 py-1 rounded-full">Last verified: 9 Dec 2026</span>
            <span className="text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">Always verify dates on SEBI / BSE / NSE</span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-bg-alt">
        <div className="container-main">
          <div className="mb-10 rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/5 to-transparent p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-brand rounded-full px-3 py-1">Spotlight Watchlist</span>
              <span className="text-xs font-semibold text-sky-700">Upcoming Mainboard Pipeline · RHP Awaited</span>
            </div>
            <h2 className="text-xl font-bold text-text">Reliance Jio Platforms &amp; NSE IPO Guides</h2>
            <p className="mt-2 text-sm text-text-muted max-w-2xl">
              Review business fundamentals, expected issue structure, valuation watchpoints, and official allotment check steps ahead of formal SEBI prospectus filings.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <Link href="/ipos/reliance-jio-ipo" className="rounded-full bg-brand text-white px-4 py-1.5 font-medium hover:opacity-90">Reliance Jio IPO Guide</Link>
              <Link href="/ipos/nse-ipo" className="rounded-full bg-brand/10 text-brand px-4 py-1.5 font-medium hover:underline">NSE IPO Guide</Link>
              <Link href="/ipos/ipo-allotment-status" className="rounded-full bg-brand/10 text-brand px-4 py-1.5 font-medium hover:underline">Allotment Check Links</Link>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 mb-10">
            <p className="text-sm text-amber-800">
              <strong>Editorial Note:</strong> Grey Market Premium (GMP) is an informal, unregulated indicator and is <strong>not endorsed by SEBI, BSE, or NSE</strong>. Unlisted pipeline companies have no official price band until their Red Herring Prospectus (RHP) is published. Verify live subscription and price bands on BSE/NSE before applying.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-lg font-bold text-text mb-1">Awaited Upcoming IPOs (Dates &amp; Price Bands TBA)</h2>
            <p className="text-sm text-text-muted mb-4">Companies preparing for public listings in India. Issue sizes and schedules remain unconfirmed until formal SEBI RHP filing.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {BIG_UPCOMING.map((co) => (
                <Link key={co.name} href={`/ipos/${co.slug}`} className="rounded-xl border border-border bg-white p-4 hover:border-brand transition-colors block">
                  <p className="font-semibold text-text">{co.name}</p>
                  <p className="text-xs text-brand mt-1">{co.sector}</p>
                  <p className="text-xs text-text-muted mt-2">{co.note}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 mb-10">
            <h2 className="text-lg font-bold text-text mb-4">How to Apply for an IPO in India</h2>
            <ol className="space-y-3 text-sm text-text-muted">
              {[
                { step: "1", title: "Open a Demat + Trading Account", body: "You need an active SEBI-registered Demat account and PAN before applying for any mainboard or SME IPO." },
                { step: "2", title: "Link your bank account (ASBA / UPI)", body: "IPO bids block money via ASBA or UPI mandates rather than debiting immediately. Funds leave your account only if allotted." },
                { step: "3", title: "Bid during the official RHP window", body: "Log in to your broker app → IPO section → Select the issue → Choose lot size → Approve your UPI mandate or ASBA request before cut-off time." },
                { step: "4", title: "Check basis of allotment", body: "Verify allotment strictly on BSE, NSE, or the RHP registrar portal (KFintech / MUFG Intime / Bigshare) using your PAN." },
                { step: "5", title: "Demat credit & listing day", body: "Under SEBI's T+3 rule, shares are credited one day before listing and unallotted mandates are released automatically." },
              ].map((item) => (
                <li key={item.step} className="flex gap-3">
                  <span className="h-6 w-6 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{item.step}</span>
                  <div>
                    <p className="font-medium text-text">{item.title}</p>
                    <p className="mt-0.5">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Frequently Asked Questions</h2>
            <FaqAccordion items={[
                {
                  q: "How do I check confirmed IPO open and close dates?",
                  a: "Confirmed dates and price bands are published only in a company's Red Herring Prospectus (RHP) and BSE/NSE public issue notices, usually 3 to 5 working days before opening.",
                },
                {
                  q: "What is IPO GMP (Grey Market Premium)?",
                  a: "GMP is an informal, unregulated off-market premium quoted by dealers prior to listing. It reflects speculative sentiment rather than guaranteed listing-day performance.",
                },
                {
                  q: "What is the minimum investment for a mainboard IPO?",
                  a: "SEBI mandates retail mainboard IPO minimum lot values in the ₹10,000 to ₹15,000 band based on the RHP upper price.",
                },
                {
                  q: "What is ASBA in IPO?",
                  a: "ASBA (Application Supported by Blocked Amount) keeps your bid funds blocked in your bank account (continuing to earn savings interest) until allotment is finalised.",
                },
                {
                  q: "How is retail IPO allotment decided?",
                  a: "When retail demand exceeds the reserved quota, allotment proceeds by a computerised random lottery ensuring equal odds per valid PAN application for one minimum lot.",
                },
              ]} />
          </section>

        </div>
      </section>
    </div>
  );
}
