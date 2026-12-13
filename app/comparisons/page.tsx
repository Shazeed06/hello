import type { Metadata } from "next";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Financial Comparisons India: SIP vs FD, PPF & Tax Regimes" },
  description: "Side-by-side financial comparisons for Indian investors: SIP vs FD, PPF vs NPS, old vs new tax regime, rent vs buy, loan prepayment vs investing, and more.",
  alternates: { canonical: `${site.url}/comparisons` },
  openGraph: {
    locale: "en_IN",
    title: "Financial Comparisons India | CoinMind",
    description: "Make smarter money decisions with data-driven comparisons of India's most important financial choices.",
    url: `${site.url}/comparisons`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
};

const COMPARISONS = [
  {
    category: "Investments",
    items: [
      {
        title: "SIP vs FD",
        desc: "Mutual fund SIP vs fixed deposit - returns, risk, liquidity and tax implications compared.",
        href: "/comparisons/sip-vs-fd",
        badge: "Most read",
      },
      {
        title: "PPF vs FD",
        desc: "Public Provident Fund vs Fixed Deposit - which is better for long-term tax-free savings?",
        href: "/comparisons/ppf-vs-fd",
      },
      {
        title: "PPF vs NPS",
        desc: "Compare India's two flagship retirement savings instruments on returns, lock-in and tax.",
        href: "/comparisons/ppf-vs-nps",
      },
      {
        title: "NPS vs EPF",
        desc: "Employee Provident Fund vs National Pension System - for salaried Indians planning retirement.",
        href: "/comparisons/nps-vs-epf",
      },
      {
        title: "SIP vs Lumpsum",
        desc: "Monthly SIP or one-time lumpsum investment - which strategy suits your situation?",
        href: "/comparisons/sip-vs-lumpsum",
      },
      {
        title: "Mutual Fund vs Stocks",
        desc: "DIY equity investing vs mutual funds - risk, effort, returns and suitability compared.",
        href: "/comparisons/mutual-fund-vs-stocks",
      },
    ],
  },
  {
    category: "Tax",
    items: [
      {
        title: "Old Regime vs New Regime",
        desc: "Which income tax regime saves you more? Side-by-side breakeven analysis by income and deductions.",
        href: "/comparisons/old-vs-new-tax-regime",
        badge: "Most read",
      },
      {
        title: "ELSS vs PPF for 80C",
        desc: "Best 80C investment - ELSS mutual funds or PPF? Returns, lock-in and tax treatment compared.",
        href: "/comparisons/elss-vs-ppf",
      },
      {
        title: "NPS Tier-I vs Tier-II",
        desc: "What is the difference between NPS Tier-I and Tier-II accounts, and when to use each?",
        href: "/comparisons/nps-tier-1-vs-tier-2",
      },
    ],
  },
  {
    category: "Loans & Big Decisions",
    items: [
      {
        title: "Rent vs Buy",
        desc: "Should you rent or buy a home in India? A financial model with city-specific price-to-rent ratios.",
        href: "/calculators/rent-vs-buy",
        badge: "Calculator",
      },
      {
        title: "Home Loan Prepayment vs Investing",
        desc: "Should you prepay your home loan or invest the extra EMI? A post-tax return comparison.",
        href: "/comparisons/loan-prepayment-vs-investing",
      },
      {
        title: "FD vs Debt Mutual Fund",
        desc: "Fixed deposits vs debt mutual funds - post-tax returns, liquidity and risk profile compared.",
        href: "/comparisons/fd-vs-debt-mutual-fund",
      },
    ],
  },
  {
    category: "Insurance",
    items: [
      {
        title: "Term vs ULIP vs Endowment",
        desc: "Pure term insurance vs ULIPs vs traditional endowment plans - the total cost of mixing insurance and investment.",
        href: "/comparisons/term-vs-ulip-vs-endowment",
      },
      {
        title: "Health Insurance: Floater vs Individual",
        desc: "Family floater vs individual health insurance policies - which offers better coverage per rupee?",
        href: "/comparisons/floater-vs-individual-health-insurance",
      },
    ],
  },
];

export default function ComparisonsPage() {
  return (
    <main className="container-main py-10">
      <header className="grid items-center gap-x-14 gap-y-6 pb-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <p className="text-sm font-bold text-gold-ink">Comparisons</p>
          <h1 className="font-display mt-3 text-4xl text-ink leading-[1.05] sm:text-6xl">Financial Comparison Engine</h1>
          <p className="mt-5 text-lg text-ink-soft max-w-2xl">
            Side-by-side analyses of India&apos;s most important financial choices - built on real numbers, not opinions. Each comparison uses the same metrics so you can make a fair decision.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/compare.svg" alt="" width={320} height={240} className="hidden h-auto w-full lg:block" />
      </header>

      {COMPARISONS.map((section) => (
        <section key={section.category} className="grid gap-x-12 gap-y-2 border-t border-line py-10 lg:grid-cols-[240px_minmax(0,1fr)]">
          <h2 className="font-display text-2xl text-ink">{section.category}</h2>
          <ul className="grid content-start gap-x-9 sm:grid-cols-2">
            {section.items.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} className="group flex items-center gap-4 py-4">
                  <span className="flex shrink-0 -space-x-2" aria-hidden="true">
                    <span className="h-9 w-9 rounded-full bg-ink transition-transform group-hover:-translate-x-1" />
                    <span className="h-9 w-9 rounded-full bg-gold transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="text-base font-semibold leading-snug text-ink">{item.title}</h3>
                      {item.badge && <small className="text-xs font-semibold text-gold-ink">{item.badge}</small>}
                    </span>
                    <p className="mt-0.5 text-sm leading-snug text-ink-soft">{item.desc}</p>
                  </span>
                  <span aria-hidden="true" className="font-extrabold transition-transform group-hover:translate-x-1 group-hover:text-gold-ink">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="grid gap-x-12 gap-y-2 border-t border-line pt-10 lg:grid-cols-[240px_minmax(0,1fr)]">
        <h2 className="font-display text-2xl text-ink">How our comparisons work</h2>
        <p className="max-w-2xl text-ink-soft">
          Every comparison on CoinMind uses real current rates from official sources (RBI, SEBI, Income Tax Dept), shows post-tax returns, and discloses its assumptions. We do not accept payment to favour any product or instrument.
          See our <Link href="/editorial-policy" className="underline decoration-gold decoration-2 underline-offset-4">editorial policy</Link> and{" "}
          <Link href="/affiliate-disclosure" className="underline decoration-gold decoration-2 underline-offset-4">affiliate disclosure</Link>.
        </p>
      </div>
    </main>
  );
}
