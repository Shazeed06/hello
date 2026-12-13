"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Coin from "./Coin";
import { SHAPES, startGold } from "./gold3d";
import s from "./home.module.css";
import h from "./hero.module.css";

/** The dark hero panel: the page's copy on one side, gold dots forming shapes on the other.
    A flat coin takes their place where WebGL is not available. */
export default function HeroGold({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const gold = useRef<ReturnType<typeof startGold>>(null);
  const [state, setState] = useState<"loading" | "live" | "flat">("loading");
  const [shape, setShape] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gold.current = startGold(canvas.current!, {
      panel: panel.current!,
      stage: stage.current!,
      still: reduced,
      onReady: () => setState("live"),
      onShape: setShape,
    });
    if (!gold.current) setState("flat");
    return () => gold.current?.stop();
  }, []);

  const toggle = () => {
    gold.current?.setPaused(!paused);
    setPaused(!paused);
  };

  return (
    <div ref={panel} className={h.panel}>
      <canvas ref={canvas} className={h.canvas} aria-hidden="true" />
      <div className={`${s.wrap} ${h.inner}`}>
        <div className={h.copy}>{children}</div>
        <div className={h.art}>
          <div ref={stage} className={h.stage}>
            {state === "flat" && <Coin />}
          </div>
          {/* Keeps its space while loading, so nothing jumps. */}
          <div className={h.bar} data-ready={state === "live" || undefined}>
            <p className={h.now}>{SHAPES[shape].line}</p>
            <div className={h.chips} role="group" aria-label="Choose a shape">
              {SHAPES.map((item, i) => (
                <button key={item.name} type="button" aria-pressed={shape === i} onClick={() => gold.current?.show(i)}>
                  {item.name}
                </button>
              ))}
            </div>
            {/* Hidden by CSS under reduced motion, where nothing moves. */}
            <p className={h.hint}>
              <span className={h.byMouse}>Move over the gold to scatter it. Click to burst it.</span>
              <span className={h.byTouch}>Tap the gold to burst it.</span>
              <button type="button" onClick={toggle}>{paused ? "Play" : "Pause"}</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
