(() => {
  const stage = document.getElementById('planStage');
  const world = document.getElementById('planWorld');
  if (!stage || !world) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scale = 1;
  let x = 24;
  let y = 18;
  let dragging = !1;
  let px = 0;
  let py = 0;
  let vx = 0;
  let vy = 0;

  function apply() {
    world.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }
  apply();

  function zoom(factor, cx, cy) {
    const rect = stage.getBoundingClientRect();
    const ox = (cx - rect.left - x) / scale;
    const oy = (cy - rect.top - y) / scale;
    scale = Math.min(2.4, Math.max(0.55, scale * factor));
    x = cx - rect.left - ox * scale;
    y = cy - rect.top - oy * scale;
    apply();
  }

  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.08 : 0.92, e.clientX, e.clientY);
  }, { passive: !1 });

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a,button,.room')) return;
    dragging = !0;
    stage.setPointerCapture(e.pointerId);
    px = e.clientX;
    py = e.clientY;
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - px;
    const dy = e.clientY - py;
    x += dx;
    y += dy;
    vx = dx;
    vy = dy;
    px = e.clientX;
    py = e.clientY;
    apply();
  });
  function endDrag() {
    if (!dragging) return;
    dragging = !1;
    if (reduce) return;
    let frames = 18;
    const tick = () => {
      if (dragging || frames-- <= 0) return;
      x += vx;
      y += vy;
      vx *= 0.86;
      vy *= 0.86;
      apply();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  document.getElementById('zoomIn')?.addEventListener('click', () => {
    const r = stage.getBoundingClientRect();
    zoom(1.15, r.left + r.width / 2, r.top + r.height / 2);
  });
  document.getElementById('zoomOut')?.addEventListener('click', () => {
    const r = stage.getBoundingClientRect();
    zoom(0.87, r.left + r.width / 2, r.top + r.height / 2);
  });
  document.getElementById('resetView')?.addEventListener('click', () => {
    scale = 1; x = 24; y = 18; apply();
  });

  // Keyboard: rooms as links already; + / - zoom
  window.addEventListener('keydown', (e) => {
    if (e.key === '=' || e.key === '+') document.getElementById('zoomIn')?.click();
    if (e.key === '-') document.getElementById('zoomOut')?.click();
  });
})();
