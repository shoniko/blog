(() => {
  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  const title = (document.querySelector('.hero h1, .article-wrap h1')?.textContent || 'Oleksandr Paraska').trim();
  if (reduce) {
    canvas.style.display = 'none';
    return;
  }

  let W = 0, H = 0, agents = [];
  const lines = title.length > 18 && title.includes(' ')
    ? [title.split(' ').slice(0, Math.ceil(title.split(' ').length / 2)).join(' '),
       title.split(' ').slice(Math.ceil(title.split(' ').length / 2)).join(' ')]
    : [title];

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = Math.floor(innerWidth * dpr);
    H = Math.floor(innerHeight * dpr);
    canvas.width = W; canvas.height = H;
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    layoutTargets(dpr);
  }

  function layoutTargets(dpr) {
    const fontSize = Math.min(90, Math.max(36, innerWidth * 0.09)) * dpr;
    ctx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
    const lineH = fontSize * 1.05;
    const totalH = lines.length * lineH;
    const startY = H * 0.28;
    const targets = [];
    lines.forEach((line, li) => {
      const tw = ctx.measureText(line).width;
      let x = (W - tw) / 2;
      const y = startY + li * lineH;
      for (const ch of line) {
        const cw = ctx.measureText(ch).width;
        if (ch !== ' ') {
          targets.push({ ch, tx: x + cw / 2, ty: y, size: fontSize });
        }
        x += cw;
      }
    });
    // init agents near random positions — NOT at targets
    agents = targets.map((t, i) => {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.min(W, H) * (0.2 + Math.random() * 0.45);
      return {
        ch: t.ch, size: t.size,
        x: W * 0.5 + Math.cos(ang) * rad,
        y: H * 0.45 + Math.sin(ang) * rad,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        tx: t.tx, ty: t.ty,
        phase: Math.random() * 100
      };
    });
  }

  function boidStep() {
    const n = agents.length;
    for (let i = 0; i < n; i++) {
      const a = agents[i];
      let sx = 0, sy = 0, cx = 0, cy = 0, ax = 0, ay = 0, count = 0;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const b = agents[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 1 || d2 > 140 * 140) continue;
        count++;
        // separation
        if (d2 < 36 * 36) { sx += dx / d2; sy += dy / d2; }
        // cohesion
        cx += b.x; cy += b.y;
        // alignment
        ax += b.vx; ay += b.vy;
      }
      if (count > 0) {
        cx = cx / count - a.x; cy = cy / count - a.y;
        ax = ax / count - a.vx; ay = ay / count - a.vy;
        a.vx += sx * 28 + cx * 0.012 + ax * 0.04;
        a.vy += sy * 28 + cy * 0.012 + ay * 0.04;
      }
      // weak attraction to eventual glyph target — increases slowly (emergence, not tween)
      const age = Math.min(1, (performance.now() / 1000 - a.phase * 0.01) / 14);
      const pull = 0.004 + age * 0.035;
      a.vx += (a.tx - a.x) * pull;
      a.vy += (a.ty - a.y) * pull;
      // limit speed
      const sp = Math.hypot(a.vx, a.vy) || 1;
      const max = 3.2 + (1 - age) * 3;
      if (sp > max) { a.vx = a.vx / sp * max; a.vy = a.vy / sp * max; }
      a.x += a.vx; a.y += a.vy;
      a.vx *= 0.98; a.vy *= 0.98;
    }
  }

  function draw() {
    ctx.fillStyle = '#05070b';
    ctx.fillRect(0, 0, W, H);
    // faint field
    for (let i = 0; i < agents.length; i++) {
      for (let j = i + 1; j < agents.length; j++) {
        const a = agents[i], b = agents[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 90) {
          ctx.strokeStyle = `rgba(93,255,194,${(1 - d / 90) * 0.12})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for (const a of agents) {
      ctx.font = `700 ${a.size}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = 'rgba(238,243,250,0.92)';
      ctx.fillText(a.ch, a.x, a.y);
    }
  }

  function frame() {
    if (!agents.length) resize();
    boidStep();
    draw();
    requestAnimationFrame(frame);
  }
  addEventListener('resize', resize, { passive: !0 });
  document.fonts?.ready?.then(resize);
  resize();
  requestAnimationFrame(frame);
})();
