import Link from "next/link";
import s from "./home.module.css";

const CHAT = [
  { me: true, text: "How much SIP do I need for ₹1 crore in 20 years?" },
  { me: false, text: "At 12% expected returns, you need approximately ₹10,000 per month. With a 10% annual step-up, start at ₹6,500." },
  { me: true, text: "Which tax regime saves more for ₹15 lakh salary?" },
];

export default function AiAssistant() {
  return (
    <section className={s.wrap}>
      <div className={s.ai}>
        <div className={s.two}>
          <div>
            <p className={s.kicker}>AI Assistant</p>
            <h2 className={s.h2}>Get Instant Answers</h2>
            <p className={s.sub}>Ask any finance question and get an instant, clear answer, powered by AI, verified for accuracy.</p>
            <details className={s.more}>
              <summary>What can I ask?</summary>
              <p>Whether you need help choosing between the old and new tax regimes, want to know how much SIP you need for a financial goal, or simply want a jargon-free explanation of a complex term, the AI assistant provides contextual, India-specific answers in plain language.</p>
            </details>
            <p><Link href="/ai-assistant" className={s.btn}>Ask Your Question</Link></p>
          </div>
          <div className={s.chat}>
            {CHAT.map((m) => <p key={m.text} className={m.me ? s.me : s.bot}>{m.text}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
