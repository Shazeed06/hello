"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./story.module.css";

const CHAPTERS = [
  {
    word: "Earn",
    title: "Payday: know what actually reaches you",
    text: "Your offer letter shows one number and your bank shows another. See the tax and PF that sit between them.",
    link: "Check your take-home salary",
    href: "/calculators/take-home-salary",
  },
  {
    word: "Protect",
    title: "A bad month should not become a bad year",
    text: "Before you invest, keep money aside for a gap between jobs or a hospital bill.",
    link: "Build an emergency fund",
    href: "/blog/emergency-fund-guide",
  },
  {
    word: "Borrow",
    title: "Read the EMI before you sign",
    text: "A longer loan feels lighter each month and costs more in total. Compare both before you choose.",
    link: "Work out your EMI",
    href: "/calculators/emi",
  },
  {
    word: "Grow",
    title: "Small amounts, left alone, add up",
    text: "A monthly SIP can earn on what you put in and on what it has already earned. Returns are not guaranteed.",
    link: "Try the SIP calculator",
    href: "/calculators/sip",
  },
  {
    word: "Retire",
    title: "The day work becomes a choice",
    text: "Estimate the savings you may need, then work backwards to a monthly amount.",
    link: "Plan your retirement",
    href: "/calculators/retirement",
  },
];

export default function MoneyStory() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // The chapter crossing the reading line drives the picture.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      // lower on phones, where the picture covers the top of the screen
      { rootMargin: window.matchMedia("(min-width: 1024px)").matches ? "-55% 0px -44% 0px" : "-66% 0px -33% 0px" },
    );
    steps.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={s.story} aria-labelledby="story-title" data-no-reveal>
      <div className={s.head}>
        <p className={s.kicker}>Your money story</p>
        <h2 id="story-title">From payday to retirement</h2>
        <p>Scroll to follow your money and open the right calculator at each step.</p>
      </div>

      <div className={s.body}>
        <div className={s.stage} data-chapter={active} aria-hidden="true">
          <p className={s.count}>Chapter {active + 1} of {CHAPTERS.length}</p>
          <p key={active} className={s.word}>{CHAPTERS[active].word}</p>
          <div className={s.bars}>
            {CHAPTERS.map((c, i) => (
              <span key={c.word} className={i <= active ? s.on : undefined} style={{ "--h": `${28 + i * 18}%` } as React.CSSProperties}>
                {i === active && <i>₹</i>}
              </span>
            ))}
          </div>
        </div>

        <ol className={s.steps}>
          {CHAPTERS.map((c, i) => (
            <li
              key={c.word}
              ref={(el) => { steps.current[i] = el; }}
              data-step={i}
              className={i === active ? s.current : undefined}
            >
              <p className={s.label}>{i + 1}. {c.word}</p>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <Link href={c.href}>{c.link} <span aria-hidden="true">→</span></Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
