(() => {
  const scene = document.querySelector('#hero-motion');
  if (!scene) return;
  const toggle = scene.querySelector('.motion-toggle');
  toggle.addEventListener('click', () => {
    const paused = scene.classList.toggle('is-paused');
    const label = paused ? 'Play animation' : 'Pause animation';
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  });
})();
