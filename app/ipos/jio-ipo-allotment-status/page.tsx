import type { Metadata } from "next";
import Link from "next/link";
import IpoDematCta from "@/components/IpoDematCta";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Jio IPO Allotment Status: Official BSE, NSE & Registrar Check Guide" },
  description:
    "How to check Reliance Jio Platforms IPO allotment status once the issue closes: official BSE, NSE, and registrar verification steps using your PAN.",
  keywords: [
    "Jio IPO allotment status",
    "Jio Platforms IPO allotment status",
    "Jio IPO allotment check online",
    "how to check Jio IPO allotment",
    "Jio IPO allotment status BSE",
    "Jio IPO NSE allotment status",
  ],
  alternates: { canonical: `${site.url}/ipos/jio-ipo-allotment-status` },
  openGraph: {
    locale: "en_IN",
    title: "Jio IPO Allotment Status — How to Check on Official Portals",
    description:
      "Step-by-step guide to checking Reliance Jio IPO allotment status on official registrar, BSE, and NSE portals once allotment is finalised.",
    url: `${site.url}/ipos/jio-ipo-allotment-status`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jio IPO Allotment Status — How to Check on Official Portals",
    description:
      "Step-by-step guide to checking Reliance Jio IPO allotment status on official registrar, BSE, and NSE portals once allotment is finalised.",
    images: ["/opengraph-image"],
  },
};

const LAST_UPDATED = "9 December 2026";

const BSE_STEPS = [
  "Open the official BSE Status of Issue Application page: bseindia.com/investors/appli_check.aspx.",
  "Select \"Equity\" under Issue Type.",
  "Choose the company name from the Issue Name dropdown once basis of allotment is published.",
  "Enter your PAN or IPO Application Number, complete the captcha, and click Search.",
];

const REGISTRAR_STEPS = [
  "Open the official portal of the registrar named in the RHP (such as KFin Technologies or MUFG Intime).",
  "Select the IPO name from the issue dropdown.",
  "Choose PAN, Application Number, or DP/Client ID to look up your bid.",
  "Submit the form to see shares applied vs shares allotted.",
];

const NSE_STEPS = [
  "Visit the NSE IPO bid-verification portal (nseindia.com).",
  "Complete the one-time registration using your PAN if checking for the first time.",
  "Sign in, select the Equity IPO symbol, and verify your application status.",
];

const FAQS = [
  {
    q: "Is the Reliance Jio IPO allotment declared yet?",
    a: "No. Reliance Jio Platforms has not yet launched its IPO or declared RHP open/close dates. This page documents the official verification portals so investors know where to check safely once subscription closes.",
  },
  {
    q: "Which portals are safe for checking IPO allotment status?",
    a: "Use only the official registrar named in the company's Red Herring Prospectus (e.g., KFin Technologies or MUFG Intime), BSE India's Issue Application Status page, or NSE's verified bid-status portal. Never enter PAN or bank details on unverified third-party sites.",
  },
  {
    q: "What happens if an IPO application is not allotted?",
    a: "Under SEBI's T+3 IPO settlement cycle, blocked ASBA funds or UPI mandates are released automatically after basis of allotment finalisation — your bank never debits funds for unallotted lots.",
  },
  {
    q: "How is retail IPO allotment decided when an issue is oversubscribed?",
    a: "Under SEBI rules for oversubscribed retail quotas, each valid retail applicant is treated equally for one minimum lot via a computerised random allotment process rather than proportional allocation.",
  },
];

export default function JioIpoAllotmentStatusPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Jio IPO Allotment Status — How to Check on Official Portals",
    description:
      "Step-by-step instructions to verify IPO allotment status via BSE, NSE, and official SEBI registrars once an IPO issue closes.",
    url: `${site.url}/ipos/jio-ipo-allotment-status`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-09",
    mainEntityOfPage: `${site.url}/ipos/jio-ipo-allotment-status`,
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

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to check IPO allotment status on BSE",
    step: BSE_STEPS.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: s,
    })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />

      <section className="section-pad bg-white border-b border-border">
        <div className="container-main max-w-[900px]">
          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-6 flex-wrap">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-brand">IPO Tracker</Link>
            <span>›</span>
            <Link href="/ipos/reliance-jio-ipo" className="hover:text-brand">Jio IPO</Link>
            <span>›</span>
            <span>Allotment Guide</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            Jio IPO Allotment Status: Official Check Guide
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            How to check IPO allotment status on BSE, NSE, and the official RHP registrar using your PAN or Application
            Number once a Reliance Jio Platforms IPO opens and closes under SEBI&apos;s T+3 listing timeline.
          </p>
          <p className="mt-2 text-xs text-text-muted">Last verified: {LAST_UPDATED}</p>
        </div>
      </section>

      <div className="bg-bg-alt">
        <div className="container-main max-w-[900px] py-10 sm:py-14 space-y-8">
          <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
            <p className="text-sm text-sky-900">
              <strong>Current Status:</strong> Official IPO dates and registrar allocation details will be published in
              the Red Herring Prospectus (RHP) before bidding opens. Bookmark this page for official verification steps.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">Method 1: Check on the BSE Website</h2>
            <ol className="space-y-2">
              {BSE_STEPS.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-text-muted">
                  <span className="h-5 w-5 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">Method 2: Check on the Official Registrar Portal</h2>
            <ol className="space-y-2">
              {REGISTRAR_STEPS.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-text-muted">
                  <span className="h-5 w-5 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">Method 3: Check on NSE &amp; Your Broker App</h2>
            <ol className="space-y-2">
              {NSE_STEPS.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-text-muted">
                  <span className="h-5 w-5 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Jio IPO Allotment — FAQs</h2>
            <FaqAccordion items={FAQS} />
          </section>

          <IpoDematCta />

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm text-amber-800">
              <strong>Disclaimer:</strong> Always verify IPO allotment strictly on official BSE, NSE, or SEBI-registered
              registrar portals. CoinMind never collects PAN or bank credentials.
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
