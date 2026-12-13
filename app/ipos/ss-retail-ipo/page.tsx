import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "SS Retail IPO: Archive & Allotment Guide | CoinMind" },
  description:
    "Historical IPO archive and registrar allotment check guide.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${site.url}/ipos/ss-retail-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "SS Retail IPO: Listed ~50% Up vs ₹424 Issue Price",
    description:
      "SS Retail IPO listed 23 Sep 2026 at a strong premium over the ₹424 issue price after ~103-108x subscription. Full review and result.",
    url: `${site.url}/ipos/ss-retail-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Retail IPO: Listed ~50% Up vs ₹424 Issue Price",
    description: "SS Retail IPO listed 23 Sep 2026 at a strong premium over the ₹424 issue price after ~103-108x subscription. Full review and result.",
    images: ["/opengraph-image"],
  },
};

const IPO_DETAILS = [
  { label: "Issue Size", value: "~₹148 crore (SME IPO)" },
  { label: "Price Band", value: "₹403-₹424 per share" },
  { label: "Lot Size", value: "35 shares" },
  { label: "Min. Investment (Retail)", value: "₹14,840 (1 lot at ₹424)" },
  { label: "Open Date", value: "16 September 2026" },
  { label: "Close Date", value: "18 September 2026" },
  { label: "Allotment Date", value: "19 September 2026" },
  { label: "Status", value: "Listed on 23 September 2026" },
  { label: "Issue Price", value: "₹424 (top of band)" },
  { label: "Listing Result", value: "Listed ~+47-51% over issue (strong debut)" },
  { label: "Subscription", value: "~103-108x (overall)" },
  { label: "GMP (pre-listing)", value: "₹138 (+33%), unofficial" },
  { label: "Issue Type", value: "Book Built (Fresh Issue + OFS)" },
  { label: "Exchange", value: "NSE Emerge (SME platform)" },
  { label: "Category", value: "SME IPO" },
];

const CATEGORY_SUB = [
  { cat: "QIB", sub: "~200x" },
  { cat: "NII / HNI", sub: "~180x" },
  { cat: "Retail", sub: "~60x" },
];

const PROS = [
  "Extremely strong subscription at 108.69x - massive institutional and retail demand",
  "GMP ₹138 (+33%) signals strong grey market confidence for listing day performance",
  "SME IPOs with high subscription ratios historically list at 15-40% premium",
  "Retail segment subscribed ~60x - broad-based demand, not just institutional",
];

const CONS = [
  "SME IPO - lower liquidity post-listing compared to mainboard IPOs",
  "High GMP-based expectations can lead to volatile post-listing corrections",
  "Small issue size (~₹148 crore) - price can be volatile with low trading volumes",
  "After high-subscription SME IPOs, allotment probability for retail is very low (1 lot per applicant)",
];

const ALLOTMENT_STEPS = [
  "Visit NSE Emerge website: nseindia.com/market-data/sme/ipo-allotment-status",
  "OR BSE website: bseindia.com → Investors → Application Status",
  "OR registrar's website: Link Intime (linkintime.co.in) or KFin Technologies (kfintech.com)",
  "Enter your Application Number, PAN, or DP/Client ID and check status",
  "Allotment date: September 19, 2026. Refunds credited by September 22, 2026.",
];

const FAQS = [
  {
    q: "What was the SS Retail IPO GMP before listing?",
    a: "Before listing, the grey market premium was around ₹138 (+33% over the ₹424 issue price). The stock then listed on 23 September 2026 at a stronger premium of roughly +47% to +51%. GMP is unofficial; the stock is now listed and trades at the live market price.",
  },
  {
    q: "When is SS Retail IPO listing date?",
    a: "SS Retail IPO listing date is September 23, 2026, on NSE Emerge (NSE's SME platform). Allotment was on September 19, 2026.",
  },
  {
    q: "How to check SS Retail IPO allotment status?",
    a: "Visit the registrar's website (Link Intime: linkintime.co.in or KFin: kfintech.com), or check NSE/BSE IPO allotment status page. Enter your PAN or Application Number. Allotment finalization was on September 19, 2026.",
  },
  {
    q: "What is the SS Retail IPO lot size?",
    a: "SS Retail IPO lot size is 35 shares. Minimum investment for retail investors is ₹14,840 (35 × ₹424 = 1 lot at the upper price band).",
  },
  {
    q: "At what price did SS Retail IPO list?",
    a: "SS Retail listed on 23 September 2026 at a strong premium - roughly +47% to +51% over the ₹424 issue price, per public IPO trackers. Verify the exact listing and current price on the exchange.",
  },
  {
    q: "Is SS Retail IPO allotment confirmed?",
    a: "Allotment was finalized on September 19, 2026. Given 108.69x subscription, most retail applicants will not receive allotment - lottery-based allotment means only ~1 in 60 retail applicants may receive shares.",
  },
];

export default function SsRetailIpoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "SS Retail IPO 2026: Listing Result, Subscription & Review",
    description:
      "SS Retail IPO subscribed ~103-108x and listed on 23 Sep 2026 at a strong premium (~+47-51%) over the ₹424 issue price.",
    url: `${site.url}/ipos/ss-retail-ipo`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-09-16",
    dateModified: "2026-10-18",
    mainEntityOfPage: `${site.url}/ipos/ss-retail-ipo`,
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
      { "@type": "ListItem", position: 3, name: "SS Retail IPO 2026", item: `${site.url}/ipos/ss-retail-ipo` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <section className="bg-[#0e0e10] py-12 sm:py-16">
        <div className="container-main">
          <div className="mb-4">
            <Link href="/ipos" className="text-sm text-white/50 hover:text-white/80 transition-colors">
              ← IPO Calendar
            </Link>
          </div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-300">
            ● LISTED · 23 SEP 2026 · STRONG DEBUT
          </div>
          <h1 style={{ color: "#ffffff" }} className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            SS Retail IPO 2026
          </h1>
          <p className="mt-3 text-white/60 text-base sm:text-lg max-w-2xl">
            Subscribed ~103-108x. Listed on 23 September 2026 at a strong premium
            (around +47-51%) over the ₹424 issue price.
          </p>
          <p className="mt-4 text-xs text-white/60">Last updated: 18 October 2026 · Listing figures are per public trackers; verify on the exchange.</p>

          {/* GMP Banner */}
          <div className="mt-6 rounded-xl bg-sky-500/10 border border-sky-400/20 px-5 py-4 flex items-center gap-4">
            <div>
              <p className="text-xs text-sky-300/70 mb-1">Listed (23 Sep 2026)</p>
              <p className="text-3xl font-bold text-sky-400">~+50%</p>
              <p className="text-sm text-sky-300/80">strong debut over ₹424 issue</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs text-white/50 mb-1">Issue Price</p>
              <p className="text-2xl font-bold text-white">₹424</p>
              <p className="text-xs text-white/60">top of ₹403-₹424 band</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-4">
            <div className="rounded-xl bg-white/10 border border-white/10 px-5 py-3 text-center">
              <p className="text-xs text-white/50 mb-1">Subscription</p>
              <p className="text-xl font-bold text-white">108.69x</p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 px-5 py-3 text-center">
              <p className="text-xs text-white/50 mb-1">Price Band</p>
              <p className="text-xl font-bold text-white">₹403-₹424</p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 px-5 py-3 text-center">
              <p className="text-xs text-white/50 mb-1">Lot Size</p>
              <p className="text-xl font-bold text-white">35 shares</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-main py-10 sm:py-14 space-y-12">

        {/* Key Details */}
        <section>
          <h2 className="text-xl font-bold text-text mb-4">IPO Key Details</h2>
          <div className="rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {IPO_DETAILS.map(({ label, value }, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-surface" : "bg-transparent"}>
                    <td className="px-4 py-3 text-text-muted font-medium w-1/2">{label}</td>
                    <td className="px-4 py-3 text-text font-semibold">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Subscription breakdown */}
        <section>
          <h2 className="text-xl font-bold text-text mb-4">Subscription Status</h2>
          <div className="grid grid-cols-3 gap-3">
            {CATEGORY_SUB.map(({ cat, sub }) => (
              <div key={cat} className="rounded-xl border border-border bg-surface p-4 text-center">
                <p className="text-xs text-text-muted mb-1">{cat}</p>
                <p className="text-2xl font-bold text-brand">{sub}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-text-muted">Overall subscription: 108.69x - indicates extremely high demand. Allotment by lottery for retail investors.</p>
        </section>

        {/* Allotment Steps */}
        <section>
          <h2 className="text-xl font-bold text-text mb-4">How to Check Allotment Status</h2>
          <ol className="space-y-3">
            {ALLOTMENT_STEPS.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-text-muted">
                <span className="shrink-0 w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* GMP Disclaimer */}
        <section className="rounded-2xl bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 p-5">
          <h2 className="text-base font-bold text-yellow-800 dark:text-yellow-300 mb-2">Understanding GMP (Grey Market Premium)</h2>
          <p className="text-sm text-yellow-700 dark:text-yellow-400">
            GMP is an <strong>unofficial, unregulated indicator</strong> of expected listing performance based on grey market trading. A GMP of ₹138 (+33%) does not guarantee a ₹562 listing price. SME IPOs can be highly volatile on listing day. Always trade with caution and avoid applying solely on GMP signals.
          </p>
        </section>

        {/* About SS Retail */}
        <section>
          <h2 className="text-xl font-bold text-text mb-4">About SS Retail</h2>
          <div className="prose prose-sm max-w-none text-text-muted space-y-3">
            <p>
              SS Retail India Limited is a <strong className="text-text">multi-brand retail chain</strong> operating across fashion apparel, footwear, and lifestyle accessories in India. The company runs a network of retail stores targeting tier-2 and tier-3 cities where branded retail penetration is still growing.
            </p>
            <p>
              The IPO proceeds will be used primarily for <strong className="text-text">expanding its store network</strong> and repaying borrowings. The listing on <strong className="text-text">NSE Emerge</strong> (NSE&apos;s SME platform) reflects its mid-sized scale - making it accessible to retail investors at a lower minimum investment than mainboard IPOs.
            </p>
            <p>
              The 108.69x subscription across all categories signals extremely high investor demand, driven by attractive GMP and strong sector sentiment in organised retail.
            </p>
          </div>
        </section>

        {/* Pros & Cons */}
        <section>
          <h2 className="text-xl font-bold text-text mb-4">Pros & Cons</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
              <h3 className="text-sm font-bold text-[#0e0e10] mb-3">✓ Positives</h3>
              <ul className="space-y-2">
                {PROS.map((p, i) => (
                  <li key={i} className="text-sm text-[#2b2b30] flex gap-2 leading-relaxed">
                    <span className="shrink-0 mt-0.5">•</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
              <h3 className="text-sm font-bold text-rose-700 mb-3">✗ Risks</h3>
              <ul className="space-y-2">
                {CONS.map((c, i) => (
                  <li key={i} className="text-sm text-[#2b2b30] flex gap-2 leading-relaxed">
                    <span className="shrink-0 mt-0.5">•</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-xl font-bold text-text mb-6">Frequently Asked Questions</h2>
          <FaqAccordion items={FAQS} />
        </section>

        <section className="rounded-xl bg-surface border border-border p-4">
          <p className="text-xs text-text-muted">
            <strong>Disclaimer:</strong> GMP data is unofficial and from grey market sources. This page is for informational purposes only. Not investment advice. Verify all data from official SEBI/NSE/registrar sources before making investment decisions.
          </p>
        </section>

        <div className="text-center">
          <Link href="/ipos" className="inline-flex items-center gap-2 text-brand hover:underline font-medium text-sm">
            ← View all IPOs on the CoinMind IPO Calendar
          </Link>
        </div>
      </div>
    </>
  );
}
