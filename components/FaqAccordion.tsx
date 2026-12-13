"use client";

import { ReactNode, useEffect, useId, useRef } from "react";

export interface FaqAccordionItem {
  q: string;
  a: ReactNode;
}

interface FaqAccordionProps {
  items: FaqAccordionItem[];
  variant?: "default" | "bleep";
  openFirst?: boolean;
  openCount?: number;
  className?: string;
}

/**
 * Compact FAQ. A plain list on phones; on wide boxes the questions sit on the
 * left and one answer on the right. Every answer is in the server HTML.
 */
export default function FaqAccordion({ items, openFirst = true, openCount, className = "" }: FaqAccordionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const name = useId();
  const startOpen = (openCount ?? (openFirst ? 1 : 0)) > 0;

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const all = Array.from(box.querySelectorAll<HTMLDetailsElement>(":scope > details"));
    const open = () => all.find((d) => d.open);
    const height = () => {
      const d = box.classList.contains("two") ? open() : undefined;
      box.style.minHeight = d ? `${d.querySelector<HTMLElement>(".fq-a")!.offsetHeight}px` : "";
    };
    const fit = () => {
      const two = all.length > 1 && box.clientWidth >= 640;
      box.classList.toggle("two", two);
      if (two && !open()) all[0].open = true;
      height();
    };
    // Side by side, one answer always stays open.
    const keepOpen = (e: Event) => {
      const d = (e.target as Element).closest("summary")?.parentElement as HTMLDetailsElement | undefined;
      if (d?.open && box.classList.contains("two")) e.preventDefault();
    };
    const watch = new ResizeObserver(fit);
    watch.observe(box);
    box.addEventListener("click", keepOpen);
    all.forEach((d) => d.addEventListener("toggle", height));
    return () => {
      watch.disconnect();
      box.removeEventListener("click", keepOpen);
      all.forEach((d) => d.removeEventListener("toggle", height));
    };
  }, [items.length]);

  if (!items.length) return null;

  return (
    <div ref={ref} className={`fq faq-accordion not-prose ${className}`}>
      {items.map((item, i) => (
        <details key={`${i}-${item.q}`} name={name} open={startOpen && i === 0}>
          <summary>{item.q}</summary>
          <div className="fq-a">{typeof item.a === "string" ? <p>{item.a}</p> : item.a}</div>
        </details>
      ))}
    </div>
  );
}
