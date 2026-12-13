import Link from "next/link";
import Tabs from "./Tabs";
import s from "./home.module.css";

const ROADMAPS = [
  {
    title: "For Starters",
    caption: "Just beginning your financial journey",
    items: [
      { label: "Build an Emergency Fund", href: "/blog/emergency-fund-guide" },
      { label: "Start Your First SIP", href: "/calculators/sip" },
      { label: "Understand Your Salary", href: "/calculators/take-home-salary" },
    ],
  },
  {
    title: "For Growing",
    caption: "Building wealth and diversifying",
    items: [
      { label: "Diversify Beyond FDs", href: "/calculators/fd" },
      { label: "Plan Your Retirement", href: "/calculators/retirement" },
      { label: "Step-Up Your SIP", href: "/calculators/step-up-sip" },
    ],
  },
  {
    title: "For Retirement",
    caption: "Securing your golden years",
    items: [
      { label: "NPS Calculator", href: "/calculators/nps" },
      { label: "EPF Maturity", href: "/calculators/epf" },
      { label: "SWP Plan", href: "/calculators/swp" },
    ],
  },
  {
    title: "For Advanced",
    caption: "Deep dive into advanced planning",
    items: [
      { label: "CAGR & XIRR Explained", href: "/calculators/cagr" },
      { label: "Goal SIP Planning", href: "/calculators/goal-sip" },
      { label: "Compound Interest", href: "/calculators/compound-interest" },
    ],
  },
];

export default function FinancialRoadmaps() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>Journeys</p>
        <h2 className={s.h2}>Your Financial Journey, Mapped Out</h2>
        <p className={s.sub}>Start where you are. We will show you the next step.</p>
        <details className={s.more}>
          <summary>More about this</summary>
          <p>Your financial needs change as your income, responsibilities, and goals evolve. These four roadmaps group calculators and guides by life stage, from building your first emergency fund to planning withdrawals in retirement, so you always know the right next step.</p>
        </details>
      </div>
      <Tabs
        label="Life stage"
        listClass={s.seg}
        tabs={ROADMAPS.map((r) => r.title)}
        panels={ROADMAPS.map((r) => (
          <div key={r.title} className={s.road}>
            <h3>{r.title}</h3>
            <p>{r.caption}</p>
            <ul>
              {r.items.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}<span aria-hidden="true">→</span></Link>
                </li>
              ))}
            </ul>
            <p>Explore more in <Link href="/calculators" className={s.textLink}>Calculators</Link></p>
          </div>
        ))}
      />
    </section>
  );
}
