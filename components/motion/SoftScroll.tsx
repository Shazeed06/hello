"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Soft scroll motion for every page: a reading-progress line (pure CSS) and a
// gentle rise for blocks that start below the screen. Nothing is hidden in the
// HTML itself, so without JavaScript, or with reduced motion, all content shows.

const WHOLE = "table,svg,form,pre,details,figure,a,button,.card,.formula,.calc-grid,[role='tabpanel']";
const SKIP = "script,style,.sr-only,.article-sidebar,[data-no-reveal]";

function collect(parent: Element, screen: number, out: HTMLElement[]) {
  for (const el of Array.from(parent.children) as HTMLElement[]) {
    if (el.matches(SKIP)) continue;
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height) continue;
    const style = getComputedStyle(el);
    if (style.position === "fixed" || style.position === "sticky" || style.position === "absolute") continue;
    const hasOwnText = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent?.trim());
    const split =
      !hasOwnText &&
      el.children.length > 0 &&
      !el.matches(WHOLE) &&
      (el.matches("section, section > div") || box.height > screen * 0.6 || (style.display === "grid" && el.children.length > 1));
    if (split) collect(el, screen, out);
    else out.push(el);
  }
}

export default function SoftScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("main-content");
    if (!main || !("IntersectionObserver" in window)) return;

    const timers: number[] = [];
    let waiting: HTMLElement[] = [];
    const done = (el: HTMLElement) => {
      el.removeAttribute("data-reveal");
      el.style.removeProperty("--reveal-delay");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.setAttribute("data-reveal", "in");
          timers.push(window.setTimeout(() => done(el), 1700));
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    const frame = window.requestAnimationFrame(() => {
      const blocks: HTMLElement[] = [];
      collect(main, window.innerHeight, blocks);
      let row = { parent: null as Element | null, top: 0, index: 0 };
      waiting = blocks.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.94);
      for (const el of waiting) {
        // Cards that sit side by side arrive one after another.
        const top = Math.round(el.getBoundingClientRect().top);
        row = row.parent === el.parentElement && row.top === top ? { ...row, index: row.index + 1 } : { parent: el.parentElement, top, index: 0 };
        el.style.setProperty("--reveal-delay", `${Math.min(row.index, 4) * 90}ms`);
        el.setAttribute("data-reveal", "wait");
        observer.observe(el);
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      observer.disconnect();
      waiting.forEach(done);
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
