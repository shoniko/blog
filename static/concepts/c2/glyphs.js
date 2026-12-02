(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) document.body.classList.add('reduce');

  const canvas = document.getElementById('glyphCanvas') || document.getElementById('titleCanvas');
  const host = document.querySelector('.hero') || document.querySelector('.article');
  const titleEl = host?.querySelector('h1');
  if (!canvas || !host || !titleEl) return;

  if (reduce) {
    host.classList.add('has-settled');
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  const text = (canvas.dataset.text || titleEl.textContent || '').trim();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  let particles = [];
  let settle = 0; // 0 scattered → 1 assembled
  let raf = 0;

  function resize() {
    const rect = (canvas.id === 'titleCanvas' ? titleEl.parentElement : host).getBoundingClientRect();
    w = Math.max(320, rect.width);
    h = canvas.id === 'titleCanvas' ? Math.max(120, titleEl.offsetHeight + 48) : Math.max(420, host.clientHeight);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  function measureLayout() {
    const fontSize = canvas.id === 'titleCanvas'
      ? Math.min(54, Math.max(28, w * 0.07))
      : Math.min(92, Math.max(40, w * 0.11));
    const font = `800 ${fontSize}px Syne, sans-serif`;
    ctx.font = font;
    const lines = canvas.id === 'titleCanvas'
      ? wrap(text, w * 0.92)
      : (w < 520 ? wrap(text, w * 0.9) : [text.includes(' ') && text.length > 18 ? text.split(' ').slice(0, Math.ceil(text.split(' ').length / 2)).join(' ') : text, text.includes(' ') && text.length > 18 ? text.split(' ').slice(Math.ceil(text.split(' ').length / 2)).join(' ') : null].filter(Boolean));

    // Better line split for long names
    let drawLines = lines;
    if (canvas.id !== 'titleCanvas' && text === 'Oleksandr Paraska') {
      drawLines = ['Oleksandr', 'Paraska'];
    }

    const lineH = fontSize * 0.95;
    const totalH = drawLines.length * lineH;
    const startY = canvas.id === 'titleCanvas' ? (h - totalH) / 2 + fontSize * 0.75 : h * 0.38;
    const targets = [];
    drawLines.forEach((line, li) => {
      const tw = ctx.measureText(line).width;
      let x = (w - tw) / 2;
      if (canvas.id !== 'titleCanvas') x = 8;
      const y = startY + li * lineH;
      for (const ch of line) {
        const cw = ctx.measureText(ch).width;
        targets.push({ ch, x: x + cw / 2, y, font, color: '#f3ebe0' });
        x += cw;
      }
      // spaces already skipped if we split words; keep spaces in line
    });
    // include spaces properly
    return { targets, fontSize };
  }

  function wrap(str, maxW) {
    const words = str.split(/\s+/);
    const lines = [];
    let cur = '';
    for (const word of words) {
      const test = cur ? cur + ' ' + word : word;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = word;
      } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function build() {
    ctx.font = `800 48px Syne, sans-serif`;
    // rebuild with spaces
    const fontSize = canvas.id === 'titleCanvas'
      ? Math.min(54, Math.max(28, w * 0.07))
      : Math.min(92, Math.max(40, w * 0.1));
    const font = `800 ${fontSize}px Syne, sans-serif`;
    ctx.font = font;

    let drawLines;
    if (text === 'Oleksandr Paraska') drawLines = ['Oleksandr', 'Paraska'];
    else drawLines = wrap(text, w * (canvas.id === 'titleCanvas' ? 0.95 : 0.88));

    const lineH = fontSize * 0.98;
    const totalH = drawLines.length * lineH;
    const startY = canvas.id === 'titleCanvas' ? fontSize * 0.9 : Math.min(h * 0.42, h - totalH - 40);
    const originX = canvas.id === 'titleCanvas' ? w / 2 : 4;
    const targets = [];

    drawLines.forEach((line, li) => {
      const tw = ctx.measureText(line).width;
      let x = canvas.id === 'titleCanvas' ? (w - tw) / 2 : originX;
      const y = startY + li * lineH;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        const cw = ctx.measureText(ch).width;
        targets.push({
          ch,
          tx: x + cw / 2,
          ty: y,
          font,
          size: fontSize
        });
        x += cw;
      }
    });

    particles = targets.map((t, i) => {
      const angle = (i / targets.length) * Math.PI * 2 + Math.random();
      const rad = (Math.min(w, h) * 0.35) * (0.4 + Math.random());
      return {
        ...t,
        x: t.tx + Math.cos(angle) * rad + (Math.random() - 0.5) * 80,
        y: t.ty + Math.sin(angle) * rad + (Math.random() - 0.5) * 60,
        rot: (Math.random() - 0.5) * 2.8,
        alpha: 0.25 + Math.random() * 0.5,
        seed: Math.random() * 1000
      };
    });
  }

  function scrollSettle() {
    if (canvas.id === 'titleCanvas') {
      // settle based on time + slight scroll
      const sc = Math.min(1, window.scrollY / 180);
      return Math.min(1, settle * 0.02 + 0.35 + sc * 0.65);
    }
    const max = Math.max(1, host.clientHeight * 0.55);
    return Math.min(1, Math.max(0, window.scrollY / max));
  }

  let auto = 0;
  function frame(t) {
    auto += 0.016;
    const targetSettle = canvas.id === 'titleCanvas'
      ? Math.min(1, auto / 2.2)
      : Math.max(scrollSettle(), Math.min(1, auto / 3.5) * 0.35);
    settle += (targetSettle - settle) * 0.08;

    ctx.clearRect(0, 0, w, h);
    // soft ember dust
    for (let i = 0; i < 18; i++) {
      const px = (Math.sin(t * 0.0003 + i) * 0.5 + 0.5) * w;
      const py = (Math.cos(t * 0.00025 + i * 1.7) * 0.5 + 0.5) * h * 0.7;
      ctx.fillStyle = `rgba(232,164,90,${0.03 + (i % 5) * 0.01})`;
      ctx.beginPath();
      ctx.arc(px, py, 1.2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    particles.forEach((p, i) => {
      const jitter = (1 - settle);
      const jx = Math.sin(t * 0.002 + p.seed) * 18 * jitter;
      const jy = Math.cos(t * 0.0017 + p.seed) * 14 * jitter;
      const x = p.x + (p.tx - p.x) * settle + jx;
      const y = p.y + (p.ty - p.y) * settle + jy;
      const rot = p.rot * (1 - settle);
      const a = 0.35 + settle * 0.65;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.font = p.font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = settle > 0.85
        ? `rgba(243,235,224,${a})`
        : `rgba(232,164,90,${0.35 + settle * 0.5})`;

      ctx.fillText(p.ch, 0, 0);
      ctx.restore();
    });

    if (settle > 0.97) host.classList.add('has-settled');
    else host.classList.remove('has-settled');

    raf = requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    resize();
    raf = requestAnimationFrame(frame);
  }, { passive: !0 });
  window.addEventListener('scroll', () => {}, { passive: !0 });

  // wait for font
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => { resize(); raf = requestAnimationFrame(frame); });
  } else {
    resize();
    raf = requestAnimationFrame(frame);
  }
})();
