"use client";

import { useEffect, useRef, useState } from "react";
import Coin from "./Coin";
import { startCoin } from "./coin3d";
import h from "./hero.module.css";

/** The hero coin: a real 3D coin (plain WebGL) that sways, spins and can be dragged.
    The flat coin stays as the fallback until it is ready. */
export default function HeroCoin() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const control = useRef<ReturnType<typeof startCoin>>(null);
  const [live, setLive] = useState(false);
  const [moving, setMoving] = useState(true);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    control.current = startCoin(canvas.current!, { still, onReady: () => setLive(true) });
    if (still) setMoving(false);
    return () => control.current?.stop();
  }, []);

  const toggle = () => {
    control.current?.setMoving(!moving);
    setMoving(!moving);
  };

  return (
    <div className={h.coinArea}>
      <div className={h.stage}>
        {!live && <div className={h.flat}><Coin /></div>}
        <canvas ref={canvas} className={h.canvas} data-ready={live || undefined} aria-hidden="true" />
      </div>
      {live && (
        <p className={h.coinNote}>
          <span>Drag the coin to spin it</span>
          <button type="button" onClick={toggle}>{moving ? "Pause" : "Play"}</button>
        </p>
      )}
    </div>
  );
}
