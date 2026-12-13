import Link from "next/link";
import { posts } from "@/lib/data";
import s from "./home.module.css";

const CATEGORIES = ["Investing", "Tax", "Personal Finance", "Credit", "AI + Money", "AI Tools"];

const FEATURED_SLUGS = [
  "belated-vs-revised-itr-31-december-2026-deadline",
  "year-end-tax-saving-plan-fy-2026-27",
  "rbi-repo-rate-december-2026-emi-fd-impact",
  "itr-processing-time-status-2026",
  "sbi-vs-hdfc-vs-icici-comparison",
  "youtube-earnings-per-million-views-india",
];

export default function LearningHub() {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const guides = FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.guides}>
        <div className={s.ghead}>
          <p className={s.kicker}>Guides</p>
          <h2 className={s.h2}>Guides That Build Financial Confidence</h2>
          <p className={s.sub}>Practical, jargon-free guides written for India.</p>
          <details className={s.more}>
            <summary>More about this</summary>
            <p>Numbers alone do not build financial literacy. Our guides explain the concepts behind each calculator, from how SIP compounding works to which tax-saving instruments suit different income brackets, so you understand the why behind every decision you make.</p>
          </details>
          <div className={s.gbtns}>
            <Link href="/blog" className={s.btn}>View all guides</Link>
            <Link href="/blog" className={s.textLink}>Browse All {posts.length} Guides</Link>
          </div>
          <details className={s.more}>
            <summary>Topics</summary>
            <div className={s.topicChips}>
              {CATEGORIES.map((cat) => (
                <Link key={cat} href={`/blog?category=${encodeURIComponent(cat.toLowerCase())}`}>
                  {cat} <small>{posts.filter((p) => p.category === cat).length}</small>
                </Link>
              ))}
            </div>
          </details>
        </div>
        <ul className={s.glist}>
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/blog/${g.slug}`}>
                <small>{g.category} · {g.readMinutes} min · {g.date}</small>
                <h3>{g.title}</h3>
                <p>{g.excerpt}</p>
                <i aria-hidden="true">→</i>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
