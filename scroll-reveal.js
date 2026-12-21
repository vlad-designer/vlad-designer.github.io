(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = [...document.querySelectorAll('#project-grid .project, #about > div')];
  if (!targets.length || reduced.matches) return;
  const grid = document.querySelector('#project-grid');
  const about = document.querySelector('#about');
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  // Measure untransformed layout coordinates so perspective never feeds back into itself.
  const layoutTop = el => {
    let y = 0;
    for (let node = el; node; node = node.offsetParent) y += node.offsetTop;
    return y;
  };

  // The initial viewport is fully rendered, including partially visible cards.
  const initialTop = window.scrollY;
  const initialBottom = initialTop + window.innerHeight;
  let frame = 0;
  let previous = new WeakMap();
  function update() {
    frame = 0;
    if (reduced.matches) return;
    const h = window.innerHeight;
    const scroll = window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - h);
    const mobile = window.innerWidth <= 720;
    // With 1050px CSS perspective, this depth projects to 65% of natural size.
    const depth = 1050 * (1 / .65 - 1);
    const lift = mobile ? 16 : 24;
    const start = h * 1.04;
    const changes = [];
    for (const el of targets) {
      if (el.hidden || !el.offsetHeight) continue;
      const top = layoutTop(el);
      const end = Math.min(start - 1, Math.max(h * .656, top - maxScroll));
      const fixed = top < h || (top < initialBottom && top + el.offsetHeight > initialTop);
      const progress = fixed ? 1 : clamp((start - (top - scroll)) / (start - end), 0, 1);
      const eased = 1 - (1 - progress) ** 2;
      const values = [Math.round(-depth * (1 - eased)), Math.round(lift * (1 - eased)), Math.round(eased * 1000) / 1000];
      const key = [fixed, ...values].join(',');
      if (previous.get(el) !== key) changes.push([el, key, values, fixed]);
    }
    for (const [el, key, [z, y, opacity], fixed] of changes) {
      previous.set(el, key);
      el.style.setProperty('--depth-z', z + 'px');
      el.style.setProperty('--depth-y', y + 'px');
      el.style.setProperty('--depth-opacity', opacity);
      el.classList.toggle('z-parallax', !fixed);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('pageshow', schedule);
  if (typeof ResizeObserver !== 'undefined') {
    const resize = new ResizeObserver(schedule);
    [document.body, grid, about].filter(Boolean).forEach(el => resize.observe(el));
  }
  if (grid && typeof MutationObserver !== 'undefined') {
    new MutationObserver(schedule).observe(grid, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  }
  reduced.addEventListener?.('change', schedule);
  update();
})();
