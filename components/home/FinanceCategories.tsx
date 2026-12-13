import CalcIcon from "@/components/CalcIcon";
import Link from "next/link";
import Tabs from "./Tabs";
import s from "./home.module.css";

const TOPICS: { label: string; href: string; desc: string; mark: string }[] = [
  { label: "Investing", href: "/investing", desc: "Mutual funds, stocks, gold and SIP planning.", mark: "cagr" },
  { label: "Income Tax", href: "/income-tax", desc: "New vs old regime, deductions and ITR filing.", mark: "income-tax" },
  { label: "Loans", href: "/loans", desc: "Home, car and personal loan EMIs and eligibility.", mark: "emi" },
  { label: "Savings", href: "/savings", desc: "FD, PPF, RD and government small-savings schemes.", mark: "fd" },
  { label: "Retirement", href: "/retirement", desc: "NPS, EPF, pension and early-retirement (FIRE).", mark: "retirement" },
  { label: "Credit Score", href: "/credit-score", desc: "Understand, improve and track your CIBIL score.", mark: "bmi" },
];

export default function FinanceCategories() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>Browse by topic</p>
        <h2 className={s.h2}>Explore every part of your money</h2>
        <p className={s.sub}>Pick an area and find the calculators and guides that fit your goal.</p>
      </div>
      <Tabs
        label="Topics"
        listClass={s.pills}
        stageClass={s.stage}
        tabs={TOPICS.map((t) => t.label)}
        panels={TOPICS.map((t) => (
          <div key={t.href} className={s.topic}>
            <em aria-hidden="true"><CalcIcon slug={t.mark} size={260} /></em>
            <p className={s.topicName}>{t.label}</p>
            <p>{t.desc}</p>
            <Link href={t.href} className={s.btn}>{t.label} →</Link>
          </div>
        ))}
      />
    </section>
  );
}
