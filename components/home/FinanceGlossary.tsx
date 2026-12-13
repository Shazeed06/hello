"use client";

import Link from "next/link";
import { useState } from "react";
import { GLOSSARY } from "@/lib/glossary";
import s from "./home.module.css";

const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const TERMS = GLOSSARY.slice(0, 8);
const starts = (term: string, letter: string) => term.toUpperCase().startsWith(letter);

export default function FinanceGlossary() {
  const [letter, setLetter] = useState("");
  const [picked, setPicked] = useState(TERMS[0].slug);
  const visible = TERMS.filter((t) => !letter || starts(t.term, letter));
  const current = visible.find((t) => t.slug === picked) ?? visible[0];

  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>Glossary</p>
        <h2 className={s.h2}>A-Z Finance Terms</h2>
        <p className={s.sub}>Plain-English definitions of key finance and AI terms.</p>
        <details className={s.more}>
          <summary>More about this</summary>
          <p>Financial jargon can be a barrier to making good decisions. Our glossary explains terms like CAGR, NAV, TDS, and XIRR in plain English with real-world examples, so you always understand exactly what a number means before you act on it.</p>
        </details>
      </div>
      <div className={s.az} role="group" aria-label="Filter by letter">
        {ALPHABETS.map((l) => (
          <button key={l} type="button" disabled={!TERMS.some((t) => starts(t.term, l))} aria-pressed={letter === l}
            onClick={() => setLetter(letter === l ? "" : l)}>{l}</button>
        ))}
      </div>
      <div className={s.terms} role="tablist" aria-label="Terms">
        {visible.map((t) => (
          <button key={t.slug} type="button" role="tab" id={`term-${t.slug}`} aria-controls={`mean-${t.slug}`}
            aria-selected={t.slug === current?.slug} onClick={() => setPicked(t.slug)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(t.slug)}>
            {t.term}
          </button>
        ))}
      </div>
      {TERMS.map((t) => (
        <div key={t.slug} className={s.meaning} role="tabpanel" id={`mean-${t.slug}`} aria-labelledby={`term-${t.slug}`} hidden={t.slug !== current?.slug}>
          <p>{t.short}</p>
          <Link href={`/glossary/${t.slug}`} className={s.textLink}>{t.term} →</Link>
        </div>
      ))}
      <p style={{ textAlign: "center", marginTop: 32 }}>
        <Link href="/glossary" className={s.btn}>Browse full glossary</Link>
      </p>
    </section>
  );
}
