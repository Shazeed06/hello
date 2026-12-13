"use client";

import { ReactNode, useId, useState } from "react";

/** Accessible tabs. Every panel is in the server HTML; only one is shown. */
export default function Tabs({
  label, tabs, panels, listClass, stageClass, wrapClass,
}: {
  label: string;
  tabs: ReactNode[];
  panels: ReactNode[];
  listClass: string;
  stageClass?: string;
  wrapClass?: string;
}) {
  const [on, setOn] = useState(0);
  const id = useId();
  const move = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + tabs.length) % tabs.length;
    setOn(next);
    document.getElementById(`${id}t${next}`)?.focus();
  };
  return (
    <div className={wrapClass}>
      <div className={listClass} role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button key={i} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === on}
            tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)} onKeyDown={(e) => move(e, i)}>
            {t}
          </button>
        ))}
      </div>
      <div className={stageClass}>
        {panels.map((p, i) => (
          <div key={i} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={i !== on} style={i === on ? { height: "100%" } : undefined}>
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}
