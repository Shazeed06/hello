"use client";

import s from "./home.module.css";

export default function RailControls({ target }: { target: string }) {
  const slide = (dir: number) =>
    document.getElementById(target)?.scrollBy({ left: dir * 310, behavior: "smooth" });
  return (
    <div className={s.arrows}>
      <button type="button" onClick={() => slide(-1)} aria-label="Previous calculators">←</button>
      <button type="button" onClick={() => slide(1)} aria-label="Next calculators">→</button>
    </div>
  );
}
