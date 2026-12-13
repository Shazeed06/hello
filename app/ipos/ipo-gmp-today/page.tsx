import { AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import IpoGmpTracker from "@/components/IpoGmpTracker";
import IpoDematCta from "@/components/IpoDematCta";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "IPO GMP Guide: How Grey Market Premium & Listing Gains Work | CoinMind" },
  description:
    "How IPO Grey Market Premium (GMP) works in India, how to calculate implied listing price and lot gains, official registrar links, and SEBI risk caveats.",
  keywords: [
    "IPO GMP today",
    "grey market premium today",
    "IPO GMP guide",
    "how to calculate IPO GMP",
    "IPO listing price formula",
  ],
  alternates: { canonical: `${site.url}/ipos/ipo-gmp-today` },
  openGraph: {
    locale: "en_IN",
    title: "IPO GMP Guide: Grey Market Premium, Listing Math & Allotment Links",
    description:
      "Learn how IPO Grey Market Premium (GMP) works in India, check the SEBI pipeline tracker, and access verified BSE, NSE, KFintech & Link Intime allotment portals.",
    url: `${site.url}/ipos/ipo-gmp-today`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPO GMP Guide: Grey Market Premium, Listing Math & Allotment Links",
    description:
      "Learn how IPO Grey Market Premium (GMP) works in India, check the SEBI pipeline tracker, and access verified BSE, NSE, KFintech & Link Intime allotment portals.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600;

const FAQS = [
  {
    q: "Is IPO Grey Market Premium (GMP) official or regulated?",
    a: "No. GMP reflects unofficial, over-the-counter sentiment and is neither tracked nor regulated by SEBI, BSE, or NSE. Genuine GMP benchmarks apply only after a company declares an official RHP price band.",
  },
  {
    q: "How is the expected listing price calculated using GMP?",
    a: "The formula is: Estimated Listing Price = Upper Price Band + Grey Market Premium (GMP). For example, if an IPO's upper price band is ₹500 and GMP is +₹100, the implied listing price is ₹600 (+20%).",
  },
  {
    q: "Is a high GMP a guarantee of listing gains?",
    a: "No. GMP indicates informal sentiment and can change sharply before listing day based on QIB subscription demand and overall equity market conditions.",
  },
  {
    q: "How to calculate expected profit per lot from GMP?",
    a: "Multiply GMP by the RHP lot size: Estimated Lot Gain = Lot Size × GMP (subject to SEBI allotment in oversubscribed issues).",
  },
  {
    q: "Where can I check official IPO allotment status?",
    a: "Use only the official registrar named in the RHP (MUFG Intime / Link Intime, KFintech, Bigshare) or BSE India and NSE websites using your PAN or Application Number.",
  },
];

export default function IpoGmpTodayPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "IPO GMP Guide: How Grey Market Premium & Listing Gains Work",
    description:
      "Guide to Indian IPO grey market premium (GMP) formulas, upcoming pipeline tracker, and official BSE/NSE allotment links.",
    url: `${site.url}/ipos/ipo-gmp-today`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-09",
    mainEntityOfPage: `${site.url}/ipos/ipo-gmp-today`,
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
      { "@type": "ListItem", position: 3, name: "IPO GMP Today", item: `${site.url}/ipos/ipo-gmp-today` },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <section className="section-pad bg-white border-b border-border">
        <div className="container-main max-w-[960px]">
          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-5 flex-wrap">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-brand">IPO Tracker</Link>
            <span>›</span>
            <span>IPO GMP Today</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-4">
            IPO Pipeline &amp; GMP Reference · Verified 9 Dec 2026
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            IPO GMP Guide &amp; Pipeline Tracker
          </h1>
          <p className="mt-3 text-text-muted max-w-[720px] leading-relaxed">
            Understand how Grey Market Premium (GMP) works for Indian Mainboard &amp; SME IPOs, calculate implied listing percentages safely, and access official registrar allotment links.
          </p>
        </div>
      </section>

      <div className="bg-bg-alt">
        <div className="container-main max-w-[960px] py-8 sm:py-12 space-y-8">

          {/* Interactive Live GMP Tracker Tool */}
          <IpoGmpTracker />

          {/* Demat CTA Hook */}
          <IpoDematCta />

          {/* Understanding GMP Guide */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-text">How to Read IPO GMP & Calculate Listing Gains</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              Grey Market Premium (GMP) is the unofficial rate at which IPO applications and shares are traded prior to their formal stock exchange listing. If an issue has an upper price band of <strong className="text-text">₹500</strong> and a GMP of <strong className="text-emerald-600 font-bold">+₹100</strong>, market participants expect the share to list around <strong className="text-text">₹600 (+20%)</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-text-muted uppercase font-bold tracking-wider">Formula 1</span>
                <p className="font-bold text-text text-sm mt-1">Estimated Listing Price</p>
                <p className="text-xs text-brand font-mono mt-1 font-semibold">Upper Band + Live GMP</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-text-muted uppercase font-bold tracking-wider">Formula 2</span>
                <p className="font-bold text-text text-sm mt-1">Expected Listing Gain (%)</p>
                <p className="text-xs text-emerald-600 font-mono mt-1 font-semibold">(GMP ÷ Upper Band) × 100</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-text-muted uppercase font-bold tracking-wider">Formula 3</span>
                <p className="font-bold text-text text-sm mt-1">Estimated Profit Per Lot</p>
                <p className="text-xs text-sky-600 font-mono mt-1 font-semibold">Lot Size × Live GMP</p>
              </div>
            </div>
          </div>

          {/* Important Caveat */}
          <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-5 text-amber-900 text-xs leading-relaxed space-y-1.5">
            <h3 className="font-bold text-sm text-amber-950 flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />Essential Regulatory Disclaimer on Grey Market Trading
            </h3>
            <p>
              The grey market is informal and entirely unregulated by the Securities and Exchange Board of India (SEBI), BSE, or NSE. Quoted GMP values reflect dealer sentiment and do not guarantee actual listing returns. Always base investment decisions on company financials in the Red Herring Prospectus (RHP).
            </p>
          </div>

          {/* FAQ Section */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Frequently Asked Questions (IPO GMP)</h2>
            <FaqAccordion items={FAQS} />
          </section>

        </div>
      </div>
    </div>
  );
}
