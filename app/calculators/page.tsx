"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import CalcIcon from "@/components/CalcIcon";
import { calculators, type Calculator as CalcType } from "@/lib/data";
import s from "./calculators.module.css";

const LIVE = calculators.filter((c) => c.live);
const PER_SECTION = 6;

const CAT_META = [
  { key: "Investing", sub: "Grow your wealth with smart investment planning tools." },
  { key: "Loans", sub: "Plan your loans and EMIs before you commit." },
  { key: "Tax", sub: "Simplify your tax planning and stay compliant." },
  { key: "Savings", sub: "Build a secure future with better savings planning." },
  { key: "Utility", sub: "Helpful financial tools for everyday needs." },
];
const CATS = CAT_META.filter((c) => LIVE.some((x) => x.category === c.key));
// Shown in the orbit: outer ring, then inner ring.
const OUTER = ["sip", "emi", "income-tax", "gst", "fd", "ppf"];
const INNER = ["hra", "nps", "percentage-calculator"];
const title = (slug: string) => LIVE.find((c) => c.slug === slug)?.title ?? slug;

function Row({ c, full }: { c: CalcType; full: boolean }) {
  return (
    <li>
      <Link href={`/calculators/${c.slug}`}>
        <span className={s.mono}><CalcIcon slug={c.slug} size={full ? 32 : 25} /></span>
        {full ? (
          <div>
            <div className={s.name}>
              <h3>{c.title}</h3>
              <small>{c.region === "IN" ? "India" : "Global"}</small>
            </div>
            <p>{c.blurb}</p>
            <em className={s.open}>Open Calculator</em>
          </div>
        ) : (
          <span>{c.title}</span>
        )}
        <i className={s.go} aria-hidden="true">&rarr;</i>
      </Link>
    </li>
  );
}

export default function Page() {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [paused, setPaused] = useState(false);

  const q = search.trim().toLowerCase();
  const found = LIVE.filter(
    (c) =>
      (activeCat === "All" || c.category === activeCat) &&
      (!q || c.title.toLowerCase().includes(q) || c.blurb.toLowerCase().includes(q) || c.keywords.some((k) => k.includes(q))),
  );
  // With nothing selected, each category leads with six and the rest are listed
  // together below, so every calculator stays linked from this page.
  const browsing = activeCat === "All" && !q;
  const sections = CATS.map((meta) => {
    const items = found.filter((c) => c.category === meta.key);
    return { ...meta, items: browsing ? items.slice(0, PER_SECTION) : items };
  }).filter((x) => x.items.length);
  const more = browsing ? CATS.flatMap((meta) => found.filter((c) => c.category === meta.key).slice(PER_SECTION)) : [];

  const pick = (cat: string) => {
    setActiveCat(cat);
    setSearch("");
  };

  return (
    <div>
      <div className={`${s.wrap} ${s.hero}`}>
        <div>
          <p className={s.kicker}>India&apos;s Free Financial Calculators</p>
          <h1>Plan Smarter.<br />Build a <span className={s.mark}>Brighter Future.</span></h1>
          <p className={s.lede}>
            Explore {LIVE.length}+ free calculators to plan your investments, loans, taxes and savings. Accurate, private, and made for India — no sign-up.
          </p>
          <div className={s.find}>
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                // the results sit below the hero: bring them into view as typing starts
                if (!search && e.target.value) e.target.parentElement?.scrollIntoView({ block: "start" });
                setSearch(e.target.value); setActiveCat("All");
              }}
              placeholder="Search, for example EMI"
              aria-label="Search calculators"
            />
          </div>
          <ul className={s.points}>
            <li><b>{LIVE.length}+ Calculators</b>100% Free</li>
            <li><b>Made for India</b>Indian context</li>
            <li><b>No Signup</b>Use instantly</li>
            <li><b>Trusted &amp; Accurate</b>Updated regularly</li>
          </ul>
        </div>
        <div className={s.orbitBox}>
          <div className={`${s.orbit} ${paused ? s.paused : ""}`}>
            {[OUTER, INNER].map((ring, r) =>
              ring.map((slug, i) => (
                <Link
                  key={slug}
                  href={`/calculators/${slug}`}
                  className={r ? s.i : s.o}
                  style={{ "--a": `${Math.round((i * 360) / ring.length) + r * 30}deg` } as React.CSSProperties}
                  aria-label={title(slug)}
                  title={title(slug)}
                >
                  <CalcIcon slug={slug} size="56%" />
                </Link>
              )),
            )}
            <p className={s.core}><b>{LIVE.length}</b><span>calculators</span></p>
          </div>
          <button type="button" className={s.pause} onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? "Play animation" : "Pause animation"}
          </button>
        </div>
      </div>

      <div className={s.tools}>
        <div className={`${s.wrap} ${s.row}`} role="group" aria-label="Category">
          <button type="button" onClick={() => pick("All")} aria-pressed={activeCat === "All"}>All<sup>{LIVE.length}</sup></button>
          {CATS.map(({ key }) => (
            <button key={key} type="button" onClick={() => pick(key)} aria-pressed={activeCat === key}>
              {key}<sup>{LIVE.filter((c) => c.category === key).length}</sup>
            </button>
          ))}
          <span className={s.count} aria-live="polite">{browsing ? "" : `${found.length} ${found.length === 1 ? "calculator" : "calculators"}`}</span>
        </div>
      </div>

      {sections.map(({ key, sub, items }) => (
        <section key={key} id={`cat-${key}`} className={`${s.wrap} ${s.cat}`}>
          <header>
            <h2>{key}</h2>
            <p>{sub}</p>
            {browsing && LIVE.filter((c) => c.category === key).length > PER_SECTION && (
              <button type="button" className={s.only} onClick={() => pick(key)}>View all {key.toLowerCase()} calculators →</button>
            )}
          </header>
          <ul className={s.list}>{items.map((c) => <Row key={c.slug} c={c} full />)}</ul>
        </section>
      ))}

      {more.length > 0 && (
        <section className={`${s.wrap} ${s.cat}`}>
          <header><h2>More calculators</h2></header>
          <ul className={`${s.list} ${s.names}`}>{more.map((c) => <Row key={c.slug} c={c} full={false} />)}</ul>
        </section>
      )}

      {found.length === 0 && (
        <div className={`${s.wrap} ${s.none}`}>
          <p>No calculators match your search.</p>
          <button type="button" className={s.only} onClick={() => pick("All")}>Clear filters</button>
        </div>
      )}

      <div className={`${s.wrap} ${s.ask}`}>
        <h2>Not sure which calculator to use?</h2>
        <p>Browse all calculators or explore our guides to find the right tool for your needs.</p>
        <div>
          <button type="button" onClick={() => { pick("All"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Explore All Calculators</button>
          <Link href="/blog">Read Guides</Link>
        </div>
      </div>
    </div>
  );
}
