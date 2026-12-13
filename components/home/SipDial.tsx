"use client";

import { useRef, useState } from "react";
import s from "./home.module.css";

const MIN = 500;
const MAX = 100000;
const RATE = 12;
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const short = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : rupees.format(Math.round(n));

/** Monthly SIP paid at the start of each month, compounded monthly. */
function sip(monthly: number, years: number) {
  const r = RATE / 100 / 12;
  const n = years * 12;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

export default function SipDial() {
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(20);
  const [turning, setTurning] = useState(false);
  const dial = useRef<HTMLDivElement>(null);

  const total = sip(monthly, years);
  const put = monthly * years * 12;
  // Ring length follows the monthly amount; its two colours follow the split.
  const share = Math.sqrt(monthly / MAX);

  const at = (e: React.PointerEvent) => {
    const r = dial.current!.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    return { x, y, d: Math.hypot(x, y) / r.width };
  };
  const set = (e: React.PointerEvent) => {
    const { x, y } = at(e);
    let t = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1;
    if (Math.abs(t - share) > 0.5) t = share > 0.5 ? 1 : 0;
    setMonthly(Math.max(MIN, Math.min(MAX, Math.round(t * t * 200) * 500)));
  };

  return (
    <div className={s.sip}>
      <div>
        <p className={`${s.h2} ${s.dialTitle}`}>How big can <span>{rupees.format(monthly)}</span> a month get?</p>
        <label className="sr-only" htmlFor="home-sip">Monthly amount in rupees</label>
        <input id="home-sip" type="range" min={MIN} max={MAX} step={500} value={monthly}
          onChange={(e) => setMonthly(Number(e.target.value))}
          style={{ "--fill": `${((monthly - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties} />
        <p className={s.ends}><span>₹500</span><span>₹1,00,000</span></p>
        <p className={s.q}>For how long?</p>
        <div className={s.yrs} role="group" aria-label="Years">
          {[5, 10, 20, 30].map((y) => (
            <button key={y} type="button" aria-pressed={y === years} onClick={() => setYears(y)}>{y} yrs</button>
          ))}
        </div>
      </div>
      <div className={s.ringBox}>
        <div
          ref={dial}
          className={`${s.dial} ${turning ? s.turning : ""}`}
          onPointerDown={(e) => {
            const { d } = at(e);
            const onKnob = (e.target as Element).classList.contains(s.knob);
            if (!onKnob && (e.pointerType !== "mouse" || d < 0.3 || d > 0.52)) return;
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            setTurning(true);
            set(e);
          }}
          onPointerMove={(e) => turning && set(e)}
          onPointerUp={() => setTurning(false)}
          onPointerCancel={() => setTurning(false)}
        >
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="84" stroke="#fff" />
            <circle cx="100" cy="100" r="84" pathLength={100} stroke="var(--color-gold)" strokeDasharray={`${share * 100} 100`} />
            <circle cx="100" cy="100" r="84" pathLength={100} stroke="var(--color-ink)" strokeDasharray={`${(share * 100 * put) / total} 100`} />
          </svg>
          <div className={s.total}>
            <p>In {years} years it could be</p>
            <output aria-live="polite">{short(total)}</output>
          </div>
          <span className={s.arm} style={{ rotate: `${share}turn` }} aria-hidden="true"><span className={s.knob} /></span>
        </div>
        <p className={s.turn}>Drag the dial.</p>
        <dl className={s.split2}>
          <div><dt>You put in</dt><dd>{short(put)}</dd></div>
          <div><dt>It earns</dt><dd>{short(total - put)}</dd></div>
        </dl>
      </div>
      <p className={s.note}>Estimate at {RATE}% a year. Returns are not guaranteed. No sign-up.</p>
    </div>
  );
}
