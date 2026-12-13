import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import {
  GLOSSARY,
  GLOSSARY_SLUGS,
  FULL_FORMS,
  getGlossaryTerm,
  type GlossaryTerm,
} from "@/lib/glossary";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import FaqAccordion from "@/components/FaqAccordion";
import CreditScoreSimulator from "@/components/CreditScoreSimulator";
import NewsletterCard from "@/components/NewsletterCard";
import { AdSlot } from "@/components/AdSlot";
import { IconArrow, IconCheck } from "@/components/icons";

// Only the terms in GLOSSARY are generated; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return GLOSSARY_SLUGS.map((slug) => ({ slug }));
}

const GLOSSARY_TITLE_OVERRIDES: Record<string, { title: string; desc?: string }> = {
  "new-tax-regime": {
    title: "New Tax Regime Slabs (FY 2026-27): ₹12L Zero-Tax & Rules",
    desc: "FY 2026-27 New Tax Regime slabs: ₹0 tax up to ₹12 lakh (₹12.75L salaried with ₹75K standard deduction). Compare vs Old Regime & check exemptions.",
  },
  hallmark: {
    title: "Gold Hallmark & 6-Digit HUID: Verify Gold Purity (2026)",
    desc: "What is BIS Gold Hallmark & 6-digit HUID code? How to verify 22K/24K gold purity on BIS Care app + today's live gold rate & making charges guide.",
  },
  ulip: {
    title: "ULIP Full Form & Meaning: Returns vs Mutual Funds (2026)",
    desc: "ULIP (Unit Linked Insurance Plan) full form, 5-year lock-in, charges, Section 10(10D) tax rules & why term plan + SIP often beats ULIPs.",
  },
  "sip-full-form": {
    title: "SIP Full Form: Systematic Investment Plan & Calculator (2026)",
    desc: "SIP stands for Systematic Investment Plan. Learn how monthly mutual fund SIPs work in India, compounding power & calculate 15-year returns.",
  },
  "fixed-deposit": {
    title: "Fixed Deposit (FD) Meaning, 2026 Bank Rates & TDS Rules",
    desc: "What is a Fixed Deposit (FD)? Check SBI/HDFC 2026 FD interest rates, senior citizen extra rates, ₹40K to ₹50K TDS limit & maturity calculator.",
  },
  "demat-account": {
    title: "Demat Account Meaning, AMC Charges & How to Open (2026)",
    desc: "What is a Demat account? Learn NSDL/CDSL storage, zero-brokerage apps, AMC charges & step-by-step online opening in 15 minutes.",
  },
  "recurring-deposit": {
    title: "Recurring Deposit (RD) Meaning, 2026 Interest Rates & Tax",
    desc: "What is a Recurring Deposit (RD)? Monthly savings rates (6.5% to 7.5%), premature withdrawal rules, TDS & instant RD maturity calculation.",
  },
  "credit-score": {
    title: "Credit Score Meaning, 300 to 900 Scale & Free Simulator (2026)",
    desc: "What is a good credit score in India? Check the 300 to 900 CIBIL scale (750+ = Excellent), 5 scoring weights, interactive 90-day simulator & 750+ roadmap.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) return {};

  const override = GLOSSARY_TITLE_OVERRIDES[slug];
  const fullForm = FULL_FORMS[slug];
  let title =
    override?.title ??
    (fullForm
      ? `${term.term} Full Form: ${fullForm}`
      : `What Is ${term.term}? Meaning & Definition`);
  if (!override && title.length > 60) {
    title = fullForm
      ? `${term.term} Full Form & Meaning`
      : `${term.term} Meaning & Definition`;
  }
  const rawDesc = override?.desc ?? term.short;
  const description =
    rawDesc.length > 155 ? rawDesc.slice(0, 152) + "…" : rawDesc;

  const isCrypto = term.category === "Crypto";

  return {
    title: { absolute: title },
    description,
    robots: isCrypto ? { index: false, follow: true } : undefined,
    alternates: { canonical: `/glossary/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/glossary/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${term.term}, meaning and definition`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) notFound();

  const fullForm = FULL_FORMS[slug];

  const relatedTerms = term.related
    .map((s) => getGlossaryTerm(s))
    .filter((t): t is GlossaryTerm => Boolean(t));

  const graph: Record<string, unknown>[] = [
    {
      "@type": "DefinedTerm",
      name: term.term,
      description: term.short,
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        name: "CoinMind Finance & AI Glossary",
        url: `${site.url}/glossary`,
      },
      url: `${site.url}/glossary/${slug}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Glossary",
          item: `${site.url}/glossary`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: term.term,
          item: `${site.url}/glossary/${slug}`,
        },
      ],
    },
  ];

  if (term.faq && term.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: term.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <div className="container-main pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link href="/glossary" className="hover:text-forest">
          Glossary
        </Link>
        <span>/</span>
        <span className="text-ink">{term.term}</span>
      </nav>

      {/* Header */}
      <header className="mt-6">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="grid h-16 min-w-16 max-w-[9rem] shrink-0 place-items-center overflow-hidden rounded-2xl bg-gold px-3 text-2xl font-extrabold text-ink">
            {term.term.length <= 5 ? term.term : term.term.charAt(0)}
          </span>
          <span className="text-sm font-bold text-gold-ink">{term.category} term</span>
        </div>
        {/* The H1 mirrors the query. For acronyms that is "<X> Full Form &
            Meaning" ("sip full form" etc. are huge in India); otherwise the
            classic "What is X?" definition shape. */}
        <h1 className="mt-4 text-4xl sm:text-5xl text-ink leading-[1.05]">
          {fullForm
            ? <>{term.term} Full Form &amp; Meaning</>
            : <>What Is {term.term}? Meaning &amp; Example</>}
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          {fullForm ? (
            <>
              <strong className="text-ink">{term.term}</strong> stands for{" "}
              <strong className="text-ink">{fullForm}</strong>. Here&apos;s what it
              means, how it works, and a simple example.
            </>
          ) : (
            <>
              A plain-English definition of {term.term}: what it means, how it
              works, and a simple example.
            </>
          )}
        </p>
      </header>

      {/* Quick Answer / definition box: the AEO snippet target */}
      <section className="calc-result mt-8 rounded-3xl p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-ink">
          Quick answer
        </p>
        <p className="mt-2 text-[1.05rem] leading-relaxed text-ink">
          {fullForm && (
            <>
              <strong>{term.term}</strong> stands for <strong>{fullForm}</strong>.{" "}
            </>
          )}
          {term.short}
        </p>
        {(term.relatedHref || slug === "credit-score" || slug === "cibil-score") && (
          <div className="mt-4 flex flex-wrap gap-2">
            {term.relatedHref && (
              <Link
                href={term.relatedHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold !text-[#0e0e10] transition-opacity hover:opacity-85"
              >
                {term.relatedLabel ?? "Open Tool"} <IconArrow className="h-3.5 w-3.5" />
              </Link>
            )}
            {(slug === "credit-score" || slug === "cibil-score") && (
              <Link
                href="/credit-score"
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/30 bg-card px-4 py-1.5 text-xs font-semibold text-forest transition-colors hover:border-forest"
              >
                Free 90-Day Credit Score Simulator <IconArrow className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Interactive simulator directly on high-traffic credit/CIBIL glossary pages */}
      {(slug === "credit-score" || slug === "cibil-score") && (
        <section className="mt-8">
          <CreditScoreSimulator />
        </section>
      )}

      {/* Explainer + FAQ in the main column with related links in a sticky
          sidebar, so the long-form body reads at a comfortable width while the
          page still uses the full container width. Sidebar stacks on mobile. */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8 min-w-0">
          <article className="article">
            <ArticleMarkdown markdown={term.bodyMarkdown} />
          </article>

          {/* FAQs: visible Q&A, mirrored into the FAQPage JSON-LD above */}
          {term.faq && term.faq.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-2xl text-ink">{term.term} FAQs</h2>
              <p className="mt-2 text-ink-soft">
                The questions people most often ask about {term.term}, answered
                for Indian readers.
              </p>
              <FaqAccordion items={term.faq} className="mt-5" />
            </section>
          )}

          <AdSlot adUnit="glossary-below-faq" width={728} height={90} />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* Related calculator / tool / guide CTA */}
            {term.relatedHref && (
              <div className="rounded-2xl border border-forest/25 bg-forest-soft p-5">
                <h2 className="font-display text-base text-ink">
                  Put {term.term} into practice
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  Try the tool or guide most relevant to this term.
                </p>
                <Link
                  href={term.relatedHref}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  {term.relatedLabel ?? "Open"} <IconArrow className="h-4 w-4" />
                </Link>
              </div>
            )}

            {/* Related terms */}
            {relatedTerms.length > 0 && (
              <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <h2 className="font-display text-base text-ink">Related terms</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedTerms.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/glossary/${r.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
                    >
                      <IconCheck className="h-3.5 w-3.5 text-ink" />
                      {r.term}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Back to full glossary */}
            <div className="rounded-2xl border border-line bg-paper-2 p-5">
              <h2 className="font-display text-base text-ink">Browse the full glossary</h2>
              <p className="mt-1 text-sm text-ink-soft">
                {GLOSSARY.length} finance &amp; AI terms in plain English.
              </p>
              <Link
                href="/glossary"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline"
              >
                All terms <IconArrow className="h-3.5 w-3.5" />
              </Link>
            </div>

            <NewsletterCard />
            <AdSlot adUnit="glossary-sidebar" width={300} height={250} />
          </div>
        </aside>
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft">
        <strong className="text-ink">A note on accuracy:</strong> this definition
        is for general education, not personalised financial or tax advice.
        Figures are illustrative and rules can change. Confirm anything
        that affects a real decision.
      </div>
    </div>
  );
}
