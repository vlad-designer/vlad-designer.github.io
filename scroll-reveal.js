(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = [...document.querySelectorAll('#work .section-head, #project-grid .project, #about > div')];
  if (!targets.length) return;
  const reveal = (el, delay = 0) => {
    el.style.setProperty('--reveal-delay', `${delay}ms`);
    el.classList.remove('is-reveal-pending');
    observer.unobserve(el);
  };
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting && !entry.target.hidden)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
    let previousTop = -Infinity;
    let delay = 0;
    for (const entry of visible) {
      const top = entry.boundingClientRect.top;
      delay = Math.abs(top - previousTop) < 20 ? Math.min(delay + 65, 130) : 0;
      reveal(entry.target, delay);
      previousTop = top;
    }
  }, { threshold: 0.01, rootMargin: '0px 0px -18px 0px' });
  for (const el of targets) {
    // Don't flash or hide anything already visible on the initial screen.
    if (!el.hidden) {
      const bounds = el.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) continue;
    }
    el.classList.add('scroll-reveal', 'is-reveal-pending');
    el.addEventListener('focusin', () => reveal(el), { once: true });
    observer.observe(el);
  }
})();
