import Coin from "./Coin";
import { calculators, posts } from "@/lib/data";
import s from "./home.module.css";

const CALC_COUNT = calculators.filter((c) => c.live).length;
const STATS = [
  { n: `${CALC_COUNT}+`, l: "Free calculators" },
  { n: `${posts.length}+`, l: "In-depth guides" },
  { n: "RBI · SEBI", l: "Verified formulas" },
];

const STEPS = [
  { n: "01", title: "Pick a calculator", desc: "Choose from 54+ tools — SIP, income tax, EMI, FD, PPF and more." },
  { n: "02", title: "Enter your numbers", desc: "Type your amounts, rates and timeframes. Every input is clearly labelled." },
  { n: "03", title: "See instant results", desc: "A full breakdown with charts, year-wise tables and the formula shown." },
];

export default function HowCalculatorsWork() {
  return (
    <>
      <section className={`${s.wrap} ${s.sec}`}>
        <div className={s.split}>
          <p className={s.say}>Private by design — every calculation stays in your browser.</p>
          <Coin small />
        </div>
        <ul className={s.nums}>
          {STATS.map((x) => <li key={x.l}><b>{x.n}</b><span>{x.l}</span></li>)}
        </ul>
      </section>
      <section className={`${s.wrap} ${s.sec}`}>
        <div className={s.mid}>
          <p className={s.kicker}>How it works</p>
          <h2 className={s.h2}>Three steps to an answer</h2>
          <p className={s.sub}>No finance background needed — from your numbers to a clear result in seconds.</p>
        </div>
        <ol className={s.stack}>
          {STEPS.map((step, i) => (
            <li key={step.n} style={{ "--i": i } as React.CSSProperties}>
              <article>
                <b aria-hidden="true">{step.n}</b>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
