import Link from "next/link";
import CalcIcon from "@/components/CalcIcon";
import { calculators } from "@/lib/data";
import RailControls from "./RailControls";
import s from "./home.module.css";

const liveCount = calculators.filter((c) => c.live).length;

// A hand-picked set of the highest-intent calculators.
const FEATURED: { slug: string; title: string; blurb: string }[] = [
  { slug: "sip", title: "SIP Calculator", blurb: "Project mutual fund SIP returns with step-up and inflation." },
  { slug: "crorepati-calculator", title: "Crorepati SIP Calculator", blurb: "Calculate monthly SIP needed to reach ₹1 Crore." },
  { slug: "zero-tax-salary", title: "Zero Tax Salary Calculator", blurb: "How to legally pay ₹0 tax on ₹10L to ₹12L salary." },
  { slug: "income-tax", title: "Income Tax Calculator", blurb: "Compare the new vs old regime for FY 2026-27." },
  { slug: "youtube-earnings", title: "YouTube Earnings Calculator", blurb: "Views to Rupees & AdSense RPM by Indian niche." },
  { slug: "emi", title: "EMI Calculator", blurb: "Monthly payment for home, car and personal loans." },
  { slug: "fd", title: "FD Calculator", blurb: "Fixed deposit maturity and interest, any bank." },
  { slug: "ppf", title: "PPF Calculator", blurb: "Tax-free PPF corpus over the 15-year lock-in." },
  { slug: "retirement", title: "Retirement Calculator", blurb: "The corpus you need to retire comfortably." },
];

export default function FeaturedCalculators() {
  return (
    <section className={s.sec}>
      <div className={`${s.wrap} ${s.mid}`}>
        <p className={s.kicker}>Calculators</p>
        <h2 className={s.h2}>Start with the most popular</h2>
        <p className={s.sub}>The tools Indians reach for most, accurate, private and instant, with no sign-up.</p>
      </div>
      <ul className={s.rail} id="calcrail" tabIndex={0} aria-label="Popular calculators">
        {FEATURED.map(({ slug, title, blurb }) => (
          <li key={slug}>
            <Link href={`/calculators/${slug}`} className={s.card}>
              <span><CalcIcon slug={slug} size={128} /></span>
              <h3>{title}</h3>
              <p>{blurb}</p>
              <span className={s.open}>Open calculator <i aria-hidden="true">→</i></span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={`${s.wrap} ${s.ctrl}`}>
        <Link href="/calculators" className={s.textLink}>Browse all {liveCount} calculators</Link>
        <RailControls target="calcrail" />
      </div>
    </section>
  );
}
