import Link from "next/link";
import s from "./home.module.css";

export default function ClosingCta() {
  return (
    <section className={s.wrap} style={{ paddingBottom: 24 }}>
      <div className={s.end}>
        <h2 className={s.h2}>Ready to Take Control of Your Finances?</h2>
        <p>Free calculators, expert guides, and AI-powered answers. All in one place. No sign-up needed.</p>
        <p>Join thousands of Indians who use CoinMind every month to plan their investments, compare financial products, and make confident money decisions backed by accurate, up-to-date data.</p>
        <div className={s.acts}>
          <Link href="/calculators" className={s.btn}>Explore Calculators</Link>
          <Link href="/ai-assistant" className={s.textLink}>Ask Our AI Assistant</Link>
        </div>
      </div>
    </section>
  );
}
