import FaqAccordion from "@/components/FaqAccordion";
import { FAQS } from "@/lib/faqs";
import s from "./home.module.css";

// Every FAQ is in the served HTML: the homepage's FAQPage data lists all of them.
export default function FaqSection() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>FAQ</p>
        <h2 className={s.h2}>Frequently Asked Questions</h2>
        <details className={s.more}>
          <summary>About these answers</summary>
          <p>Below are the questions we hear most often from users about CoinMind calculators, data accuracy, privacy, and how our tools work. If your question is not listed here, you can ask our free AI assistant for an instant answer.</p>
        </details>
      </div>
      <FaqAccordion items={FAQS.map((f) => ({ q: f.q, a: f.a }))} />
    </section>
  );
}
