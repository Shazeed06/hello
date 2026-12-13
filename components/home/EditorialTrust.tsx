import Link from "next/link";
import { site } from "@/lib/site";
import s from "./home.module.css";

const ITEMS = [
  { title: "Fact-Checked", desc: "Every number, claim and formula verified against primary sources before publication." },
  { title: "Plain English", desc: "Complex finance concepts explained without jargon. No padding, no fluff." },
  { title: "Regularly Updated", desc: "Content reviewed every quarter and updated after every Budget and RBI announcement." },
  { title: "Sources Cited", desc: "Every guide, comparison and definition links to its original source: RBI, SEBI, or IT Department." },
];

const TRUST_BADGES = [
  "SEBI Disclaimer Compliant",
  "No Investment Advice",
  "Zero Data Collection",
];

export default function EditorialTrust() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.trust}>
        <div>
          <p className={s.kicker}>Editorial Integrity</p>
          <h2 className={s.h2}>Editorial Standards &amp; Accuracy</h2>
          <p className={s.sub}>How we ensure everything on CoinMind is trustworthy.</p>
          <p className={s.sub}>Every guide, comparison, and definition published on CoinMind links back to its original regulatory source. Content is reviewed quarterly, updated within 48 hours of every Union Budget, and written in plain English so that readers at every experience level can understand and act on the information with confidence.</p>
          <ul className={s.badges}>{TRUST_BADGES.map((b) => <li key={b}>{b}</li>)}</ul>
          <p className={s.fine}>
            Our calculators and guides reference official data from the{" "}
            <a href="https://rbi.org.in" target="_blank" rel="noopener noreferrer">
              Reserve Bank of India (RBI)
            </a>
            ,{" "}
            <a href="https://www.sebi.gov.in" target="_blank" rel="noopener noreferrer">
              Securities and Exchange Board of India (SEBI)
            </a>
            , and the{" "}
            <a href="https://incometaxindia.gov.in" target="_blank" rel="noopener noreferrer">
              Income Tax Department
            </a>
            .
          </p>
          {/* Who wrote it, credentials, when updated */}
          <p className={s.fine}>
            Written by{" "}
            <Link href={`/authors/${site.author.slug}`} rel="author">{site.author.fullName}</Link>
            , {site.author.credential}, {site.author.role} of {site.name}.
            {" "}{site.author.bio} Based in India.
          </p>
          <p className={s.fine}>Last updated: September 2026</p>
        </div>
        <ul className={s.items}>
          {ITEMS.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
