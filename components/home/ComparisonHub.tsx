import Link from "next/link";
import Tabs from "./Tabs";
import s from "./home.module.css";

const COMPARISONS = [
  { a: "SIP", b: "Lumpsum", desc: "Spread entry vs all-at-once. SIP reduces timing risk.", href: "/blog/sip-vs-lumpsum" },
  { a: "New Tax Regime", b: "Old Tax Regime", desc: "Lower rates with fewer deductions vs higher rates with 80C, HRA.", href: "/calculators/income-tax" },
  { a: "FD", b: "Debt Funds", desc: "Guaranteed returns vs market-linked, both taxed at slab rate.", href: "/blog/fixed-deposit-interest-rates-2026" },
  { a: "Flat SIP", b: "Step-Up SIP", desc: "Fixed vs annually increasing. Step-up can double your corpus.", href: "/calculators/step-up-sip" },
  { a: "NPS", b: "PPF", desc: "Market-linked pension vs sovereign-guaranteed savings.", href: "/blog/ppf-vs-fd-vs-nps" },
  { a: "Buy", b: "Rent", desc: "Ownership vs flexibility. Buy builds equity.", href: "/calculators/rent-vs-buy" },
];

export default function ComparisonHub() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>Comparisons</p>
        <h2 className={s.h2}>Side-by-Side Comparisons</h2>
        <p className={s.sub}>See how different options stack up, before you decide.</p>
        <details className={s.more}>
          <summary>More about this</summary>
          <p>Choosing between two financial products is easier when you see them side by side. Each comparison highlights the key differences in returns, risk, tax treatment, and suitability so you can make an informed decision based on your own financial situation.</p>
          <p>Should you invest a lump sum today or spread it across twelve monthly SIPs? Is the new tax regime better than the old one for your salary bracket? Does a fixed deposit still make sense when debt mutual funds offer indexation benefits? These are real questions that every Indian investor faces, and the answer depends on your income, goals, and risk tolerance. Our comparison guides walk you through each scenario with real numbers, tables, and calculator links so you can see the difference for yourself.</p>
        </details>
      </div>
      <Tabs
        label="Choose a comparison"
        wrapClass={s.vs}
        listClass={s.vlist}
        tabs={COMPARISONS.map((c) => `${c.a} vs ${c.b}`)}
        panels={COMPARISONS.map((c) => (
          <div key={c.href} className={s.bout}>
            <h3 className={s.pair}>
              <span className={s.half}>{c.a}</span>{" "}
              <span className={s.badge}>vs</span>{" "}
              <span className={s.half}>{c.b}</span>
            </h3>
            <div className={s.vfoot}>
              <p>{c.desc}</p>
              <Link href={c.href} className={s.btn}>Compare →</Link>
            </div>
          </div>
        ))}
      />
    </section>
  );
}
