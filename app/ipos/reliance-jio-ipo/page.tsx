import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import IpoDematCta from "@/components/IpoDematCta";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Reliance Jio IPO: Expected Dates, Valuation & Pipeline Guide | CoinMind" },
  description:
    "Reliance Jio Platforms IPO guide: DRHP/RHP filing status, business segments (Jio 5G, JioFiber, enterprise), expected issue structure, risks & how to check allotment.",
  keywords: [
    "Reliance Jio IPO",
    "Jio IPO",
    "Jio Platforms IPO",
    "Jio IPO date",
    "Jio IPO price band",
    "Jio IPO lot size",
    "Jio IPO allotment status",
    "Jio IPO GMP",
    "Jio IPO review",
  ],
  alternates: { canonical: `${site.url}/ipos/reliance-jio-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Reliance Jio IPO: Expected Timeline, Business Metrics & Risk Review",
    description:
      "What retail investors should know before the Reliance Jio Platforms IPO opens: SEBI filing stages, subscriber scale, valuation debate, and allotment process.",
    url: `${site.url}/ipos/reliance-jio-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reliance Jio IPO: Expected Timeline, Business Metrics & Risk Review",
    description:
      "What retail investors should know before the Reliance Jio Platforms IPO opens: SEBI filing stages, subscriber scale, valuation debate, and allotment process.",
    images: ["/opengraph-image"],
  },
};

const LAST_UPDATED = "9 December 2026";

const IPO_DETAILS = [
  { label: "Company", value: "Jio Platforms Limited (Reliance Industries subsidiary)" },
  { label: "Current Status", value: "Upcoming / Awaited (Official RHP & dates not yet declared)" },
  { label: "Price Band", value: "TBA (announced in RHP ~5 days before open)" },
  { label: "Lot Size & Min. Bid", value: "TBA (SEBI mainboard retail lot target ~₹14,000 to ₹15,000)" },
  { label: "Issue Size", value: "Awaits SEBI RHP / DRHP disclosure" },
  { label: "IPO Open / Close Dates", value: "Not yet announced by company or exchanges" },
  { label: "Listing Exchanges", value: "Expected BSE & NSE (Mainboard)" },
  { label: "Retail Quota", value: "Up to 35% of issue (or 10% for select large issues under SEBI norms)" },
  { label: "SEBI Shareholder Quota", value: "Subject to RHP eligibility terms for RIL shareholders" },
];

const PROS = [
  "India's largest telecom operator by subscriber base and data traffic across 4G/5G mobility and JioAirFiber",
  "Full-stack digital ecosystem combining connectivity, broadband, enterprise cloud, and digital platforms",
  "Strong institutional cap table with global strategic and financial backers already invested at parent level",
  "Operating leverage upside as tariff rationalisation and fixed-wireless broadband scale up ARPU",
];

const CONS = [
  "Final issue size, OFS vs fresh-issue mix, and valuation multiples remain unconfirmed until DRHP/RHP filing",
  "Large mega-cap telecom valuations can leave modest near-term margin of safety for listing-day traders",
  "Capital-intensive spectrum renewals, 5G capex amortisation, and TRAI regulatory oversight",
  "Large public offers often carry heavy institutional allocation rules (check Section 10% vs 35% retail quota in RHP)",
];

const FAQS = [
  {
    q: "Has Reliance Jio Platforms announced its official IPO dates and price band?",
    a: "No. Official open/close dates, price band, and lot size are only confirmed once Jio Platforms files its Draft Red Herring Prospectus (DRHP) and subsequent Red Herring Prospectus (RHP) with SEBI and exchanges (BSE/NSE). Any specific date or price band circulating prior to the RHP is speculative.",
  },
  {
    q: "What will the minimum retail investment likely be?",
    a: "Under SEBI mainboard IPO guidelines, a minimum retail lot is structured around ₹14,000 to ₹15,000 at the upper price band. The exact number of shares per lot depends on the final RHP price band.",
  },
  {
    q: "Will existing Reliance Industries (RIL) shareholders get a separate reservation quota?",
    a: "Companies with listed parent entities sometimes include a Shareholder Reservation Category in the DRHP/RHP. Whether an RIL shareholder quota applies, and the exact cut-off record date, will only be confirmed when the formal offer document is published.",
  },
  {
    q: "How can retail investors prepare and apply when it opens?",
    a: "Keep an active Demat + Trading account, ensure your bank account supports UPI IPO mandates (up to ₹5 lakh) or NetBanking ASBA, and read the RHP risk factors and peer valuation comparison on BSE/NSE before bidding.",
  },
  {
    q: "How do I check Jio IPO GMP or allotment status safely?",
    a: "Grey Market Premium (GMP) is informal and does not exist legitimately before a price band is announced. Once an issue closes, always verify allotment strictly on the official registrar portal (KFintech / MUFG Intime) or BSE/NSE application status pages using your PAN.",
  },
];

export default function RelianceJioIpoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Reliance Jio IPO: Expected Dates, Valuation & Pipeline Guide",
    description:
      "Educational overview of the awaited Reliance Jio Platforms IPO, regulatory filing stages, business segments, risks, and how retail allotment works in India.",
    url: `${site.url}/ipos/reliance-jio-ipo`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-09-20",
    dateModified: "2026-12-09",
    mainEntityOfPage: `${site.url}/ipos/reliance-jio-ipo`,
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-[#0e0e10] py-12 sm:py-16">
        <div className="container-main">
          <div className="mb-4 flex items-center gap-2">
            <Link href="/ipos" className="text-sm text-white/50 hover:text-white/80 transition-colors">
              ← IPO Calendar
            </Link>
          </div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-300">
            UPCOMING PIPELINE · OFFICIAL RHP AWAITED
          </div>
          <h1 style={{ color: "#ffffff" }} className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Reliance Jio Platforms IPO Guide
          </h1>
          <p className="mt-3 text-white/70 text-base sm:text-lg max-w-2xl">
            Everything retail investors need to track ahead of a Jio Platforms public issue: regulatory milestones,
            key business fundamentals, potential RIL shareholder quota rules, and how to evaluate the RHP once filed.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <div className="rounded-xl bg-white/10 border border-white/10 px-5 py-3 text-center">
              <p className="text-xs text-white/50 mb-1">Issue Status</p>
              <p className="text-lg font-bold text-white">Upcoming (TBA)</p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 px-5 py-3 text-center">
              <p className="text-xs text-white/50 mb-1">Price Band</p>
              <p className="text-lg font-bold text-white">RHP Awaited</p>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/10 px-5 py-3 text-center">
              <p className="text-xs text-white/50 mb-1">Expected Exchanges</p>
              <p className="text-lg font-bold text-sky-300">BSE &amp; NSE</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-white/60">Last verified: {LAST_UPDATED}. Official dates depend on SEBI prospectus filing.</p>
        </div>
      </section>

      <div className="container-main py-10 sm:py-14 space-y-12">
        <section className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-base font-bold text-text mb-2">Reliance Jio IPO: Quick Summary</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            As of <strong className="text-text">{LAST_UPDATED}</strong>, Reliance Jio Platforms has{" "}
            <strong className="text-text">not yet announced confirmed IPO open/close dates or a final price band</strong>.
            Until the Red Herring Prospectus (RHP) is filed with SEBI and the exchanges, quoted timelines and grey
            market numbers in circulation are unverified estimates.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <Link href="/ipos/jio-ipo-gmp-today" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">
              → How Jio IPO GMP will work
            </Link>
            <Link href="/ipos/jio-ipo-allotment-status" className="rounded-full bg-brand/10 text-brand px-3 py-1 font-medium hover:underline">
              → How to check IPO allotment safely
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-text mb-4">Key Facts &amp; Regulatory Checklist</h2>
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

        <section>
          <h2 className="text-xl font-bold text-text mb-4">About Jio Platforms</h2>
          <div className="prose prose-sm max-w-none text-text-muted space-y-3">
            <p>
              Jio Platforms Limited (JPL) is Reliance Industries Limited&apos;s digital services and telecom holding arm,
              encompassing Reliance Jio Infocomm (5G/4G wireless mobility, JioFiber, and JioAirFiber) alongside software,
              cloud, media, and enterprise connectivity businesses.
            </p>
            <p>
              Because Jio represents one of India&apos;s most closely watched prospective capital-market debuts,
              investors evaluating an eventual IPO typically compare EV/EBITDA multiples and ARPU trajectories against
              listed telecom peers while checking the fresh-issue vs Offer for Sale (OFS) split in the DRHP.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-text mb-4">Key Strengths vs Risks to Evaluate in the RHP</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
              <h3 className="text-sm font-bold text-[#0e0e10] mb-3 flex items-center gap-2">
                <span className="text-base">✓</span> Structural Strengths
              </h3>
              <ul className="space-y-2">
                {PROS.map((p, i) => (
                  <li key={i} className="text-sm text-[#2b2b30] flex gap-2 leading-relaxed">
                    <span className="shrink-0 mt-0.5">•</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
              <h3 className="text-sm font-bold text-rose-700 mb-3 flex items-center gap-2">
                <span className="text-base">✗</span> Risks &amp; Watchpoints
              </h3>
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

        <section>
          <h2 className="text-xl font-bold text-text mb-6">Frequently Asked Questions</h2>
          <FaqAccordion items={FAQS} />
        </section>

        <IpoDematCta />

        <section className="rounded-xl bg-surface border border-border p-4">
          <p className="text-xs text-text-muted">
            <strong>Disclaimer:</strong> This guide is strictly educational and not investment advice. CoinMind is not a
            SEBI-registered adviser. Official IPO terms, dates, and price bands are valid only once published in the
            company&apos;s Red Herring Prospectus (RHP) on SEBI, BSE, and NSE websites.
          </p>
        </section>

        <div className="text-center">
          <Link href="/ipos" className="inline-flex items-center gap-2 text-brand hover:underline font-medium text-sm">
            ← Back to CoinMind IPO Calendar
          </Link>
        </div>
      </div>
    </>
  );
}
