/* Clean kit: compact FAQ (split on wide screens), scroll reveal and count-up. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- FAQ ----------
  const groups = new Set();
  document.querySelectorAll('details.faq, .qa details').forEach(d => groups.add(d.parentElement));
  groups.forEach(parent => {
    const items = [...parent.children].filter(el => el.tagName === 'DETAILS');
    let box = parent;
    if (parent.children.length !== items.length) {
      box = document.createElement('div');
      parent.insertBefore(box, items[0]);
      items.forEach(d => box.appendChild(d));
    }
    box.classList.add('fq');
    items.forEach(d => {
      d.classList.remove('faq');
      const summary = d.querySelector('summary');
      const answer = document.createElement('div');
      answer.className = 'ans';
      while (summary.nextSibling) answer.appendChild(summary.nextSibling);
      d.appendChild(answer);
    });
    let split = false;
    const open = () => items.find(d => d.open);
    const height = () => {
      if (!split) { box.style.minHeight = ''; return; }
      const d = open();
      box.style.minHeight = d ? d.querySelector('.ans').offsetHeight + 'px' : '';
    };
    const fit = () => {
      const next = items.length > 1 && box.clientWidth >= 640;
      if (next !== split) {
        split = next;
        box.classList.toggle('two', split);
        const keep = open() || items[0];
        items.forEach(d => { d.open = split && d === keep; });
      }
      height();
    };
    items.forEach(d => {
      d.querySelector('summary').addEventListener('click', e => { if (split && d.open) e.preventDefault(); });
      d.addEventListener('toggle', () => {
        if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
        height();
      });
    });
    let last = 0;
    new ResizeObserver(([entry]) => {
      if (entry.contentRect.width !== last) { last = entry.contentRect.width; fit(); }
    }).observe(box);
    fit();
  });

  if (calm || !('IntersectionObserver' in window)) return;

  // ---------- reveal on scroll ----------
  const show = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    show.unobserve(e.target);
    setTimeout(() => e.target.classList.remove('rv', 'in'), 900);
  }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.fx .stackp>*, .blk, [data-rv]').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('rv');
    show.observe(el);
  });

  // ---------- count up fixed figures ----------
  const count = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    count.unobserve(e.target);
    const el = e.target, full = el.textContent, m = full.match(/^(\D{0,3}?)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const digits = m[2].replace(/,/g, ''), to = +digits, places = (digits.split('.')[1] || '').length;
    if (!(to > 1) || /^(19|20)\d\d$/.test(digits)) return;
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 1100), v = to * (1 - Math.pow(1 - k, 3));
      el.textContent = k < 1 ? m[1] + v.toLocaleString('en-IN', { minimumFractionDigits: places, maximumFractionDigits: places }) + m[3] : full;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(() => { el.textContent = full; }, 1300); // never leave a half-counted figure if frames pause
  }), { threshold: .6 });
  document.querySelectorAll('.tile b:not([id]), .lane .num b, [data-count]').forEach(el => {
    if (!el.closest('.wbox')) count.observe(el);
  });
})();
