import Link from "next/link";
import HeroCoin from "./HeroCoin";
import SipDial from "./SipDial";
import s from "./home.module.css";
import h from "./hero.module.css";

// The highest-intent pages, as quick jumps under the hero.
const QUICK = [
  { label: "SIP Calculator", href: "/calculators/sip" },
  { label: "In-Hand Salary (FY 2026-27)", href: "/calculators/take-home-salary" },
  { label: "₹1 Cr SIP Goal", href: "/calculators/crorepati-calculator" },
  { label: "IPO GMP & Allotment", href: "/ipos" },
  { label: "Gold Rate Live", href: "/gold-rate" },
  { label: "Income Tax FY 26-27", href: "/calculators/income-tax" },
  { label: "YouTube Earnings", href: "/calculators/youtube-earnings" },
  { label: "EMI Calculator", href: "/calculators/emi" },
  { label: "Zero Tax Salary", href: "/calculators/zero-tax-salary" },
];

export default function HeroSection() {
  return (
    <>
      <section className={h.hero} data-no-reveal>
        <div className={`${s.wrap} ${h.inner}`}>
          <div>
            <p className={h.badge}>100% Free · No sign-up · Made for India</p>
            <h1>
              <span>India’s Smartest</span>{" "}
              <span>Personal Finance</span>{" "}
              <span><span className={h.mark}>Calculators &amp; Tools</span></span>
            </h1>
            <p className={h.lead}>
              Calculate SIP returns, take-home salary after tax (FY 2026-27), loan EMI, live gold rates, and IPO GMP in seconds. Accurate, private, and 100% free with no sign-up.
            </p>
            {/* A plain GET form, so search works without client JavaScript. */}
            <form action="/search" method="GET" role="search" className={h.find}>
              <label htmlFor="hero-search" className="sr-only">Search calculators, guides and tools</label>
              <input id="hero-search" name="q" type="search" placeholder="Search calculators… SIP, home loan, income tax" />
              <button type="submit">Search</button>
            </form>
            <div className={h.acts}>
              <Link href="/calculators" className={s.btn}>Explore all calculators</Link>
              <Link href="/blog" className={s.textLink}>Read guides</Link>
            </div>
          </div>
          <HeroCoin />
        </div>
      </section>
      <p className={`${s.wrap} ${h.popular}`}>
        <b>Popular:</b>
        {QUICK.map((q) => <Link key={q.label} href={q.href}>{q.label}</Link>)}
      </p>
      <section className={`${s.wrap} ${s.sec}`} aria-label="SIP estimate">
        <SipDial />
      </section>
    </>
  );
}
