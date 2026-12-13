"use client";

import Link from "next/link";
import { useState } from "react";
import { GLOSSARY, GLOSSARY_CATEGORIES, type GlossaryTerm } from "@/lib/glossary";
import { Search } from "lucide-react";
import { Breadcrumb } from "@/components/ui";
import s from "./glossary.module.css";

const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const TRY = ["SIP", "EMI", "CAGR", "NAV", "LLM"];
const first = (t: GlossaryTerm) => t.term[0].toUpperCase();

export default function Page() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [letter, setLetter] = useState("");
  const [showLetters, setShowLetters] = useState(false);
  const [picked, setPicked] = useState("");
  const [open, setOpen] = useState("");

  const q = search.trim().toLowerCase();
  const found = GLOSSARY.filter(
    (t) =>
      (!category || t.category === category) &&
      (!letter || first(t) === letter) &&
      (!q || t.term.toLowerCase().includes(q) || t.short.toLowerCase().includes(q)),
  );
  const shown = new Set(found.map((t) => t.slug));
  // In page order, for the arrows.
  const order = GLOSSARY_CATEGORIES.flatMap((c) => found.filter((t) => t.category === c));
  // The word searched for wins: exact name, then a name that starts with it.
  const best = q
    ? order.find((t) => t.term.toLowerCase() === q) ?? order.find((t) => t.term.toLowerCase().startsWith(q))
    : undefined;
  const current = order.find((t) => t.slug === picked) ?? best ?? order[0];

  const type = (value: string) => { setSearch(value); setLetter(""); setPicked(""); };
  const step = (d: number) => {
    const i = order.findIndex((t) => t.slug === current?.slug);
    setPicked(order[(i + d + order.length) % order.length].slug);
  };
  // Wide screens: first click shows the meaning, a second click opens the page.
  // Phones: the meaning unfolds under the word.
  const press = (e: React.MouseEvent, slug: string) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (window.matchMedia("(max-width: 820px)").matches) {
      e.preventDefault();
      setOpen(open === slug ? "" : slug);
    } else if (slug !== current?.slug) {
      e.preventDefault();
      setPicked(slug);
    }
  };

  return (
    <div>
      <div className={s.wrap}>
        <div className={s.hero}>
          <Breadcrumb items={[{ label: "Glossary" }]} />
          <p className={s.kicker}>{GLOSSARY.length} terms explained</p>
          <h1>Finance &amp; AI <span>Glossary</span></h1>
          <p className={s.lede}>
            Money and AI are full of jargon. This glossary defines every key investing, tax, banking and AI
            term in plain English: SIP, EMI, CAGR, LTCG, NAV, XIRR, LLM and more. Each entry gives a short
            definition, a worked example, and a link to the calculator or guide that puts it to use. Search
            by keyword or browse alphabetically below.
          </p>
          <div className={s.find}>
            <Search size={20} aria-hidden="true" />
            <input type="search" value={search} onChange={(e) => type(e.target.value)} placeholder="Search glossary..." aria-label="Search the glossary" />
            <output aria-live="polite">{q ? `${found.length} ${found.length === 1 ? "term" : "terms"}` : ""}</output>
          </div>
          <p className={s.try}>Try {TRY.map((t) => <button key={t} type="button" onClick={() => type(t)}>{t}</button>)}</p>
        </div>
      </div>

      <div className={s.tools}>
        <div className={s.wrap}>
          <div className={s.row} role="group" aria-label="Category">
            <button type="button" aria-pressed={!category} onClick={() => setCategory("")}>All<sup>{GLOSSARY.length}</sup></button>
            {GLOSSARY_CATEGORIES.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => { setCategory(c); setPicked(""); }}>
                {c}<sup>{GLOSSARY.filter((t) => t.category === c).length}</sup>
              </button>
            ))}
            <button type="button" className={s.az} aria-expanded={showLetters} onClick={() => setShowLetters(!showLetters)}>
              {letter ? `A-Z: ${letter}` : "A-Z"}
            </button>
          </div>
          {showLetters && (
            <div className={`${s.row} ${s.letters}`} role="group" aria-label="Filter terms by first letter">
              {ALPHABETS.map((l) => (
                <button key={l} type="button" aria-pressed={letter === l}
                  disabled={!GLOSSARY.some((t) => first(t) === l && (!category || t.category === category))}
                  onClick={() => { setLetter(letter === l ? "" : l); setSearch(""); setPicked(""); }}>
                  {l}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={`${s.wrap} ${s.book}`}>
        <div>
          {GLOSSARY_CATEGORIES.map((c) => {
            const items = GLOSSARY.filter((t) => t.category === c);
            const count = items.filter((t) => shown.has(t.slug)).length;
            return (
              <section key={c} className={s.cat} hidden={!count}>
                <div className={s.catHead}><h2>{c}</h2><small>{count} terms</small></div>
                <ul>
                  {items.map((t) => (
                    <li key={t.slug} hidden={!shown.has(t.slug)}
                      className={`${t.slug === current?.slug ? s.on : ""} ${t.slug === open ? s.open : ""}`}>
                      <Link href={`/glossary/${t.slug}`} className={s.word} onClick={(e) => press(e, t.slug)}>{t.term}</Link>
                      <div className={s.def}>
                        <p>{t.short}</p>
                        <Link href={`/glossary/${t.slug}`} className={s.read}>Read <span className="sr-only">about {t.term}</span></Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          {found.length === 0 && (
            <p className={s.none}>
              No glossary terms match your search.{" "}
              <button type="button" className={s.read} onClick={() => { type(""); setCategory(""); }}>Clear</button>
            </p>
          )}
        </div>

        {current && (
          <aside className={s.stage} aria-live="polite">
            <span className={s.ghost} aria-hidden="true">{first(current)}</span>
            <div className={s.top}>
              <span className={s.tag}>{current.category}</span>
              <button type="button" onClick={() => setPicked(order[Math.floor(Math.random() * order.length)].slug)}>Surprise me</button>
            </div>
            <div key={current.slug} className={s.body}>
              <p className={s.term}>{current.term}</p>
              <p className={s.mean}>{current.short}</p>
              <div className={s.acts}>
                <Link href={`/glossary/${current.slug}`}>Read full meaning →</Link>
                <button type="button" onClick={() => step(-1)} aria-label="Previous term">←</button>
                <button type="button" onClick={() => step(1)} aria-label="Next term">→</button>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
