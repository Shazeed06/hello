import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import { formatCurrency } from "@/lib/format";
import {
  INHAND_LPA,
  INHAND_SLUGS,
  lpaSlug,
  lpaLabel,
  parseLpaSlug,
  computeInHand,
  basicPctScenarios,
} from "@/lib/pseo-inhand";
import TakeHomeSalaryCalculator from "@/components/calc/TakeHomeSalaryCalculator";
import AuthorReviewBox from "@/components/AuthorReviewBox";
import AffiliateCta from "@/components/AffiliateCta";
import { AdSlot } from "@/components/AdSlot";
import { IconArrow, IconCalculator, IconCheck } from "@/components/icons";

// Only the CTC values listed in INHAND_LPA are generated; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return INHAND_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lpa = parseLpaSlug(slug);
  if (lpa === null) return {};

  const label = lpaLabel(lpa);
  const { monthly } = computeInHand(lpa);
  const monthlyStr = formatCurrency(monthly);

  const title = `${label} In-Hand Salary (2026-27): Monthly Pay, PF & Tax`;
  const description = `Find exact take-home pay for a ₹${label} CTC (${monthlyStr}/month approx under FY 2026-27 New Tax Regime). Compare 40% to 60% basic structures, PF, gratuity & tax.`;

  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: `/in-hand-salary/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/in-hand-salary/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: `${label} In-Hand Salary: ${monthlyStr} Per Month`,
      description: `Exactly how a ₹${label} CTC becomes ${monthlyStr} a month: employer PF, gratuity, your PF, professional tax and new-regime income tax, all shown.`,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${label} in-hand salary breakdown`,
        },
      ],
    },
  };
}

// A single label/value row for the breakdown card.
function Row({
  label,
  value,
  accent,
  strong,
}: {
  label: string;
  value: string;
  accent?: "forest" | "brass" | "ink";
  strong?: boolean;
}) {
  const color =
    accent === "forest"
      ? "text-forest"
      : accent === "brass"
        ? "text-brass"
        : "text-ink";
  return (
    <div
      className={`flex items-center justify-between gap-4 py-3 ${
        strong ? "" : "border-b border-line last:border-0"
      }`}
    >
      <span
        className={`text-sm ${strong ? "font-semibold text-ink" : "text-ink-soft"}`}
      >
        {label}
      </span>
      <span
        className={`font-display font-600 ${strong ? "text-2xl" : "text-lg"} ${color}`}
      >
        {value}
      </span>
    </div>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lpa = parseLpaSlug(slug);
  if (lpa === null) notFound();

  const label = lpaLabel(lpa);
  const r = computeInHand(lpa);
  const scenarios = basicPctScenarios(lpa);
  const monthlyStr = formatCurrency(r.monthly);

  // The spread between the most and least favourable basic-salary structure.
  // This is the number rival pages hide by quoting a single figure.
  const monthlies = scenarios.map((s) => s.monthly);
  const spread = Math.max(...monthlies) - Math.min(...monthlies);

  const quickAnswer = `A ₹${label} CTC in India works out to roughly ${monthlyStr} per month in hand, or ${formatCurrency(r.netAnnual)} a year, assuming basic salary is 50% of CTC and the new tax regime for FY 2026-27. That is ${r.takeHomePct.toFixed(1)}% of your CTC. The rest goes to employer PF and gratuity (which never reach you as cash), your own PF, professional tax${r.tax > 0 ? " and income tax" : ", with no income tax payable at this level"}.`;

  const faqs: { q: string; a: string }[] = [
    {
      q: `What is the in-hand salary for ${label} CTC?`,
      a: `Approximately ${monthlyStr} per month, or ${formatCurrency(r.netAnnual)} per year. This assumes basic salary is 50% of CTC, employer PF at 12% of basic, a gratuity provision of 4.81% of basic, your own PF at 12% of basic, professional tax of ₹2,400 a year, and income tax under the new regime for FY 2026-27.`,
    },
    {
      q: `₹${label} means how much monthly salary?`,
      a: `In hand, about ${monthlyStr} a month. It is tempting to divide ₹${label} by twelve and expect ${formatCurrency(r.ctc / 12)} a month, but that is your CTC spread over the year, not your salary: it still includes employer PF, gratuity and the deductions taken from your gross. Your real monthly salary after all of them is ${monthlyStr}.`,
    },
    {
      q: `How much tax do I pay on a ₹${label} salary?`,
      a:
        r.tax > 0
          ? `About ${formatCurrency(r.tax)} a year including the 4% health and education cess, under the new regime for FY 2026-27. Your taxable income after the ₹75,000 standard deduction is ${formatCurrency(r.taxableIncome)}.`
          : `Nothing. Your taxable income after the ₹75,000 standard deduction is ${formatCurrency(r.taxableIncome)}, which is within the ₹12,00,000 covered by the Section 87A rebate under the new regime for FY 2026-27, so the income tax works out to zero.`,
    },
    {
      q: `Why do different websites show different in-hand figures for ${label}?`,
      a: `Because they assume different salary structures and rarely say so. If basic salary is set at 40% of CTC instead of 50%, PF is calculated on a smaller base, so less is diverted to your provident fund and your monthly in-hand rises. Across the common 40% to 60% range, the monthly figure for ₹${label} moves by about ${formatCurrency(spread)}. Every number on this page states its assumption, and the table below shows all five structures.`,
    },
    {
      q: `Is ${label} a good salary in India?`,
      a: `That depends entirely on your city, experience and expenses rather than on the number itself. What matters practically is the ${monthlyStr} that actually reaches your account, not the ₹${label} headline. Budget from the in-hand figure, not the CTC, and remember that a large portion of the difference is your own PF, which is still your money. It is saved rather than lost.`,
    },
    {
      q: `Does this include HRA exemption or old regime deductions?`,
      a: `No. These figures use the new tax regime, which is the default from FY 2026-27 and does not allow HRA exemption or Section 80C deductions. If you pay significant rent or invest heavily under 80C, the old regime may leave you with more. Run both through the income tax calculator to compare.`,
    },
    {
      q: `Is my PF deduction actually a loss?`,
      a: `No. Your ${formatCurrency(r.employeePF)} employee PF and the employer's matching ${formatCurrency(r.employerPF)} both go into your EPF account and earn interest. They reduce your monthly cash but increase your retirement savings, so treat them as forced saving rather than as a deduction you never see again.`,
    },
    {
      q: `Why is my in-hand salary lower than my ₹${label} CTC?`,
      a: `Because ${formatCurrency(r.ctc - r.netAnnual)} of that CTC never arrives as cash, and it leaves in two separate stages. First, ${formatCurrency(r.employerPF + r.gratuity)} is a cost to the company rather than pay to you: ${formatCurrency(r.employerPF)} of employer PF and a ${formatCurrency(r.gratuity)} gratuity provision. Removing those gives your gross salary of ${formatCurrency(r.gross)}. Then your own deductions come out of that gross: ${formatCurrency(r.employeePF)} of employee PF, ${formatCurrency(r.profTax)} of professional tax${r.tax > 0 ? ` and ${formatCurrency(r.tax)} of income tax` : `, with no income tax payable at this level`}. What survives is ${formatCurrency(r.netAnnual)} a year, or ${monthlyStr} a month.`,
    },
    {
      q: `Is employer PF part of CTC?`,
      a: `Yes, and it is one of the main reasons CTC overstates your pay. On a ₹${label} package the employer's PF contribution of ${formatCurrency(r.employerPF)} a year, 12% of the ${formatCurrency(r.basic)} basic salary, is counted inside the CTC figure your offer letter quotes, but it goes straight into your EPF account rather than your bank account. The gratuity provision of ${formatCurrency(r.gratuity)} works the same way. Both are still your money, but you cannot spend either this month, which is why budgeting from ${monthlyStr} rather than from ₹${label} is the only safe approach.`,
    },
    {
      q: `How is professional tax deducted?`,
      a: `Your employer deducts it from your gross salary each month and pays it to the state government, so it appears on your payslip rather than being something you file. It is a state levy, not a central one: the amount is capped by law, some states do not charge it at all, and the slab you fall into depends on your monthly salary and your state. These figures use ${formatCurrency(r.profTax)} a year, roughly ${formatCurrency(r.profTax / 12)} a month, which is the common maximum. Check your own payslip or your state's rules for the exact figure.`,
    },
    {
      q: `What is the monthly gross salary on a ₹${label} CTC?`,
      a: `About ${formatCurrency(r.gross / 12)} a month gross, against ${monthlyStr} in hand. The gap of roughly ${formatCurrency(r.gross / 12 - r.monthly)} a month is your own PF, professional tax${r.tax > 0 ? " and TDS on income tax" : " and nothing else, since no income tax is payable at this level"}. Gross is the figure your payslip starts from and the one lenders usually ask about; in-hand is the figure your budget has to run on.`,
    },
    {
      q: `Does a ₹${label} CTC include bonus and variable pay?`,
      a: `Often yes, and that is the assumption most likely to make this page overstate your monthly cash. Many offers bundle a performance bonus, a retention component or a joining bonus into the headline CTC even though those are paid annually, conditionally, or not at all if targets are missed. The ${monthlyStr} here assumes the full ₹${label} is fixed pay. If part of your package is variable, subtract it from the CTC first and re-run the figure with the fixed component only, using the calculator above.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `₹${label} In-Hand Salary Per Month (2026)`,
        description: quickAnswer,
        image: [`${site.url}/opengraph-image`],
        author: {
          "@type": "Person",
          name: site.author.fullName,
          jobTitle: site.author.credential,
          url: `${site.url}/authors/${site.author.slug}`,
        },
        publisher: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
        datePublished: "2026-07-24",
        dateModified: "2026-12-01",
        mainEntityOfPage: `${site.url}/in-hand-salary/${slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Take-Home Salary Calculator",
            item: `${site.url}/calculators/take-home-salary`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${label} in-hand salary`,
            item: `${site.url}/in-hand-salary/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="container-main pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link href="/calculators/take-home-salary" className="hover:text-forest">
          Take-Home Salary
        </Link>
        <span>/</span>
        <span className="text-ink">{label}</span>
      </nav>

      <header className="mt-4 sm:mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1.5 text-xs font-semibold text-forest">
            <IconCalculator className="h-3.5 w-3.5" /> India · New regime · FY
            2026-27
          </span>
          <span className="inline-flex items-center rounded-full border border-line bg-paper-2 px-3 py-1.5 text-xs font-medium text-ink-soft">
            {label} in numbers = {formatCurrency(r.ctc)}/yr
          </span>
        </div>
        <h1 className="mt-3 sm:mt-4 text-3xl sm:text-5xl text-ink leading-[1.08]">
          ₹{label} In-Hand Salary Per Month ({monthlyStr})
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-ink-soft leading-relaxed">
          A ₹{label} ({formatCurrency(r.ctc)}) CTC pays roughly <strong className="text-ink">{monthlyStr} per month</strong> in hand under FY 2026-27 tax slabs. Full PF, gratuity, and tax breakdown below.
        </p>
      </header>

      {/* Quick answer: for featured snippets and AI overviews */}
      <section className="mt-5 sm:mt-8 rounded-2xl border border-forest/30 bg-forest-soft p-4 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-forest">
          Quick answer
        </p>
        <p className="mt-1.5 text-forest-deep leading-relaxed text-sm sm:text-[1.05rem]">
          {quickAnswer}
        </p>
      </section>

      {/* The headline number + India Income Percentile & Crorepati Fast-Track */}
      <section className="mt-6 sm:mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
        <div className="rounded-2xl border border-line bg-card p-6 sm:p-7 md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-brass">
            Monthly in-hand
          </p>
          <p className="mt-1 font-display text-5xl font-600 text-forest break-words">
            {monthlyStr}
          </p>
          <p className="mt-1 text-sm text-ink-faint">
            {formatCurrency(r.netAnnual)} per year ·{" "}
            {r.takeHomePct.toFixed(1)}% of CTC
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/calculators/zero-tax-salary"
              className="inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-semibold text-forest hover:bg-forest hover:text-white transition-colors"
            >
              Can you cut tax further? Zero-Tax Planner <IconArrow className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/calculators/crorepati-calculator"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-2 px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-forest hover:text-forest transition-colors"
            >
              ₹1 Cr SIP Goal <IconArrow className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {(() => {
          // India income percentile benchmark (based on ITR & PLFS distribution)
          const topPct =
            lpa >= 50
              ? "Top 0.2%"
              : lpa >= 30
                ? "Top 0.5%"
                : lpa >= 20
                  ? "Top 1%"
                  : lpa >= 15
                    ? "Top 1.8%"
                    : lpa >= 10
                      ? "Top 4%"
                      : lpa >= 6
                        ? "Top 8%"
                        : lpa >= 4
                          ? "Top 15%"
                          : "Top 25%";
          const sipMonthly = Math.max(2000, Math.round((r.monthly * 0.25) / 500) * 500);
          // Years to ₹1 Crore at 12% CAGR monthly compounding
          const rateM = 0.12 / 12;
          const monthsTo1Cr = Math.log(1 + (10_000_000 * rateM) / (sipMonthly * (1 + rateM))) / Math.log(1 + rateM);
          const yearsTo1Cr = Math.max(1, Math.round(monthsTo1Cr / 12));

          return (
            <div className="rounded-2xl border border-forest/25 bg-gradient-to-br from-[#f5f4f1] to-white p-6 md:col-span-5 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  India Salary Rank: {topPct}
                </span>
                <h2 className="mt-3 font-display text-lg font-600 text-ink">
                  ₹{label} puts you in India&rsquo;s {topPct} of earners
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                  If you invest 25% of your monthly take-home (
                  <strong className="text-ink">{formatCurrency(sipMonthly)}/month</strong>) in a
                  12% equity SIP, you reach{" "}
                  <strong className="text-forest">₹1 Crore in ~{yearsTo1Cr} years</strong>.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs">
                <Link
                  href="/tools/are-you-rich"
                  className="font-semibold text-forest hover:underline"
                >
                  Check full India percentile →
                </Link>
                <Link
                  href="/calculators/crorepati-calculator"
                  className="font-semibold text-ink hover:text-forest"
                >
                  Simulate SIP →
                </Link>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Full breakdown */}
      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">
          Where every rupee of your ₹{label} goes
        </h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          Two items inside your CTC never reach you as cash: the employer&rsquo;s
          PF contribution and the gratuity provision. Removing those gives your
          gross salary, which is what the company actually runs deductions on.
        </p>
        <div className="mt-5 rounded-2xl border border-line bg-card p-6">
          <Row label="Cost to company (CTC)" value={formatCurrency(r.ctc)} accent="ink" />
          <Row label="Basic salary (50% of CTC)" value={formatCurrency(r.basic)} accent="ink" />
          <Row
            label="− Employer PF (12% of basic)"
            value={formatCurrency(r.employerPF)}
            accent="brass"
          />
          <Row
            label="− Gratuity provision (4.81% of basic)"
            value={formatCurrency(r.gratuity)}
            accent="brass"
          />
          <Row label="Gross salary" value={formatCurrency(r.gross)} accent="ink" />
          <Row
            label="− Your PF (12% of basic)"
            value={formatCurrency(r.employeePF)}
            accent="brass"
          />
          <Row
            label="− Professional tax"
            value={formatCurrency(r.profTax)}
            accent="brass"
          />
          <Row
            label="− Income tax (incl. 4% cess)"
            value={formatCurrency(r.tax)}
            accent="brass"
          />
          <Row
            label="Annual in-hand"
            value={formatCurrency(r.netAnnual)}
            accent="forest"
            strong
          />
        </div>
      </section>

      {/* The differentiator: assumptions made explicit */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          Why other sites quote a different number
        </h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          Search &ldquo;{label} in hand salary&rdquo; and you will get several
          different answers. None of them are lying. They are simply assuming
          different salary structures and not telling you which. PF is
          calculated on your <strong className="text-ink">basic salary</strong>,
          so the percentage your company sets basic at changes your take-home
          directly. For a ₹{label} CTC the monthly figure moves by about{" "}
          <strong className="text-ink">{formatCurrency(spread)}</strong> across
          the common range.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="px-5 py-3 font-semibold text-ink">
                  Basic as % of CTC
                </th>
                <th className="px-5 py-3 font-semibold text-ink">
                  Monthly in-hand
                </th>
                <th className="px-5 py-3 font-semibold text-ink">Annual tax</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s) => (
                <tr
                  key={s.basicPct}
                  className={`border-b border-line last:border-0 ${
                    s.basicPct === 50 ? "bg-forest-soft/40" : ""
                  }`}
                >
                  <td className="px-5 py-3 text-ink-soft">
                    {s.basicPct}%{s.basicPct === 50 ? " (used above)" : ""}
                  </td>
                  <td className="px-5 py-3 font-display font-600 text-forest">
                    {formatCurrency(s.monthly)}
                  </td>
                  <td className="px-5 py-3 text-ink-soft">
                    {formatCurrency(s.tax)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink-faint leading-relaxed">
          Check your offer letter or payslip for your actual basic figure, then
          read the row that matches. A lower basic means more monthly cash but a
          smaller PF balance and a smaller gratuity later. It is a trade, not a
          free gain.
        </p>
      </section>

      {/* Interactive tool */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          Change the numbers yourself
        </h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          Set your own CTC and basic percentage to match your actual offer.
        </p>
        <div className="mt-6">
          <TakeHomeSalaryCalculator />
        </div>
      </section>

      {/* Tax context */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          The tax on a ₹{label} salary
        </h2>
        <div className="mt-3 space-y-4 text-ink-soft leading-relaxed">
          <p>
            Under the new regime for FY 2026-27, salaried people get a ₹75,000
            standard deduction. On a ₹{label} CTC your gross salary is{" "}
            {formatCurrency(r.gross)}, which leaves a taxable income of{" "}
            {formatCurrency(r.taxableIncome)}.
          </p>
          {r.tax > 0 ? (
            <p>
              That falls above the ₹12,00,000 covered by the Section 87A rebate,
              so tax is payable: {formatCurrency(r.tax)} for the year including
              the 4% health and education cess. Spread across twelve months that
              is roughly {formatCurrency(r.tax / 12)} deducted as TDS from each
              payslip.
            </p>
          ) : (
            <p>
              That sits within the ₹12,00,000 covered by the Section 87A rebate,
              so your income tax is <strong className="text-ink">zero</strong>.
              Everything leaving your gross salary at this level is PF and
              professional tax, not tax on income, which is why your take-home
              percentage is comparatively high.
            </p>
          )}
          <p>
            These figures assume no HRA exemption and no Section 80C
            investments, because the new regime does not allow them. If you pay
            substantial rent or already invest heavily under 80C, compare both
            regimes in the{" "}
            <Link
              href="/calculators/income-tax"
              className="text-forest underline underline-offset-2"
            >
              income tax calculator
            </Link>{" "}
            before assuming the new regime is better, and check how much of your
            rent allowance is exempt with the{" "}
            <Link
              href="/calculators/hra"
              className="text-forest underline underline-offset-2"
            >
              HRA calculator
            </Link>
            .
          </p>
          <p>
            For the tax figure on its own, without the salary-structure layer,
            see our page on{" "}
            <Link
              href="/income-tax/12-lakh"
              className="text-forest underline underline-offset-2"
            >
              income tax by salary
            </Link>
            , and for the full conceptual walkthrough read{" "}
            <Link
              href="/blog/ctc-vs-in-hand-salary"
              className="text-forest underline underline-offset-2"
            >
              CTC vs in-hand salary in India
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          Frequently asked questions
        </h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Next Steps CRO Funnel for Salaried Earners */}
      <section className="mt-12 rounded-2xl border border-brand/20 bg-gradient-to-br from-[#f5f4f1] to-white p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
          Optimize Your ₹{label} Salary
        </p>
        <h2 className="mt-1 font-display text-xl sm:text-2xl text-ink">
          Next steps after checking your in-hand pay
        </h2>
        <p className="mt-1.5 text-sm text-ink-soft max-w-2xl">
          Most salaried Indians lose ₹25,000 to ₹75,000 a year to sub-optimal tax regime choices or idle savings. Use these free tools to keep more of your {monthlyStr}/month:
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/tax-regime-break-even"
            className="rounded-xl border border-line bg-white p-4 hover:border-brand transition-colors"
          >
            <p className="text-sm font-semibold text-ink">Old vs New Break-Even →</p>
            <p className="mt-1 text-xs text-ink-soft">Check exact deductions needed to beat the New Regime.</p>
          </Link>
          <Link
            href="/calculators/zero-tax-salary"
            className="rounded-xl border border-line bg-white p-4 hover:border-brand transition-colors"
          >
            <p className="text-sm font-semibold text-ink">Zero-Tax Planner →</p>
            <p className="mt-1 text-xs text-ink-soft">Optimise NPS 80CCD(2), HRA &amp; LTA legally.</p>
          </Link>
          <Link
            href="/calculators/sip"
            className="rounded-xl border border-line bg-white p-4 hover:border-brand transition-colors"
          >
            <p className="text-sm font-semibold text-ink">Start Monthly SIP →</p>
            <p className="mt-1 text-xs text-ink-soft">Turn 20 to 25% of {monthlyStr} into long-term wealth.</p>
          </Link>
          <Link
            href="/credit-score"
            className="rounded-xl border border-line bg-white p-4 hover:border-brand transition-colors"
          >
            <p className="text-sm font-semibold text-ink">750+ Credit Score →</p>
            <p className="mt-1 text-xs text-ink-soft">Qualify for lowest home &amp; car loan rates.</p>
          </Link>
        </div>
      </section>

      <AdSlot adUnit="salary-below-tools" width={728} height={90} />
      <AffiliateCta offer="demat" className="mt-8" />

      {/* Sibling links: keeps the whole cluster internally linked */}
      <section className="mt-14">
        <h2 className="font-display text-2xl text-ink">
          In-hand salary for other CTCs
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {INHAND_LPA.filter((v) => v !== lpa).map((v) => (
            <Link
              key={v}
              href={`/in-hand-salary/${lpaSlug(v)}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              <IconCheck className="h-3.5 w-3.5 text-ink" />
              {lpaLabel(v)}
            </Link>
          ))}
        </div>
        <Link
          href="/calculators/take-home-salary"
          className="mt-6 inline-flex items-center gap-2 text-forest font-medium hover:underline"
        >
          Open the full take-home salary calculator
          <IconArrow className="h-4 w-4" />
        </Link>
      </section>

      <div className="mt-12">
        <AuthorReviewBox
          sources={[
            { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
            { label: "EPFO", href: "https://www.epfindia.gov.in" },
          ]}
        />
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft leading-relaxed">
        <strong className="text-ink">A note on accuracy:</strong> these figures
        are estimates built on a standard Indian salary structure, not a payslip.
        Your actual in-hand pay depends on how your employer splits basic, HRA
        and allowances, on your state&rsquo;s professional tax, on whether you
        chose the old or new regime, and on any variable pay inside your CTC.
        Always check your own offer letter and payslip. This is general
        educational information, not personalised tax advice.
      </div>
    </div>
  );
}
