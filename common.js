export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const inr = n => '\u20b9' + Math.round(n).toLocaleString('en-IN');
export const words = n => n >= 1e7 ? '\u20b9' + (n / 1e7).toFixed(2) + ' Cr' : n >= 1e5 ? '\u20b9' + (n / 1e5).toFixed(2) + ' L' : inr(n);
export function sip(P, years, rate) {
  const r = rate / 1200, out = [];
  for (let y = 1; y <= years; y++) out.push({ put: P * 12 * y, value: P * ((Math.pow(1 + r, y * 12) - 1) / r) * (1 + r) });
  return out;
}
// number that rolls to its new value
export function roller(el, fmt = words) {
  let cur = 0, raf;
  return to => {
    cancelAnimationFrame(raf);
    if (reduce) { el.textContent = fmt(to); cur = to; return; }
    const from = cur, t0 = performance.now();
    const step = t => {
      const k = Math.min(1, (t - t0) / 700), e = 1 - Math.pow(1 - k, 3);
      cur = from + (to - from) * e; el.textContent = fmt(cur);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
}
