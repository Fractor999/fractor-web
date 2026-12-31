(() => {
  const stage = document.getElementById('scene-stage');
  const logo = stage?.querySelector('.scene-fallback');
  if (!stage || !logo) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  function animate() {
    frame = 0;
    x += (targetX - x) * .16;
    y += (targetY - y) * .16;
    logo.style.setProperty('--tilt-x', x.toFixed(3) + 'deg');
    logo.style.setProperty('--tilt-y', y.toFixed(3) + 'deg');
    if (Math.abs(targetX - x) + Math.abs(targetY - y) > .015) {
      frame = requestAnimationFrame(animate);
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(animate);
  }
  function reset() {
    targetX = 0;
    targetY = 0;
    schedule();
  }
  stage.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType !== 'mouse') return;
    const bounds = stage.getBoundingClientRect();
    targetY = ((event.clientX - bounds.left) / bounds.width - .5) * 9;
    targetX = -((event.clientY - bounds.top) / bounds.height - .5) * 7;
    schedule();
  });
  stage.addEventListener('pointerleave', reset);
  reducedMotion.addEventListener('change', reset);
})();
