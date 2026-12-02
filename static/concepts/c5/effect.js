(() => {
  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d', { alpha: !1 });
  if (!ctx || reduce) {
    canvas.style.background = 'radial-gradient(800px 500px at 50% 40%, #163028, #05070b)';
    return;
  }

  const N = 4500;
  let W = 0, H = 0, trail, agents, foods;

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
  }

  function collectFood() {
    const cards = [...document.querySelectorAll('.card')];
    const list = cards.map((el) => {
      const r = el.getBoundingClientRect();
      const tags = (el.dataset.tags || '').toLowerCase().split(/[,\s]+/).filter(Boolean);
      const title = (el.dataset.title || el.textContent || '').toLowerCase();
      const words = title.split(/[^a-z0-9]+/).filter((w) => w.length > 3);
      return {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        tags, words,
        strength: 1
      };
    });
    if (!list.length) {
      return [
        { x: innerWidth * 0.3, y: innerHeight * 0.55, tags: ['ai'], words: ['world'], strength: 1 },
        { x: innerWidth * 0.7, y: innerHeight * 0.6, tags: ['ai'], words: ['beauty'], strength: 1 },
      ];
    }
    // relatedness boosts mutual attraction
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const shared = list[i].tags.filter((t) => list[j].tags.includes(t)).length
          + list[i].words.filter((w) => list[j].words.includes(w)).length;
        if (shared > 0) {
          list[i].strength += 0.15 * shared;
          list[j].strength += 0.15 * shared;
        }
      }
    }
    return list;
  }

  let scale = 1;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    // Simulate at reduced resolution for speed, stretch on draw
    scale = 2;
    W = Math.max(160, Math.floor(innerWidth / scale));
    H = Math.max(100, Math.floor(innerHeight / scale));
    canvas.width = Math.floor(innerWidth * dpr);
    canvas.height = Math.floor(innerHeight * dpr);
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    trail = new Float32Array(W * H);
    foods = collectFood().map((f) => ({
      x: f.x / scale, y: f.y / scale, strength: f.strength
    }));
    agents = new Float32Array(N * 3); // x,y,angle
    const src = canvas.dataset.source || 'physarum';
    for (let i = 0; i < N; i++) {
      agents[i * 3] = hash(src + 'x' + i) * W;
      agents[i * 3 + 1] = hash(src + 'y' + i) * H;
      agents[i * 3 + 2] = hash(src + 'a' + i) * Math.PI * 2;
    }
  }

  function sense(x, y) {
    const ix = Math.max(0, Math.min(W - 1, x | 0));
    const iy = Math.max(0, Math.min(H - 1, y | 0));
    return trail[iy * W + ix];
  }

  function deposit(x, y, amt) {
    const ix = Math.max(0, Math.min(W - 1, x | 0));
    const iy = Math.max(0, Math.min(H - 1, y | 0));
    const i = iy * W + ix;
    trail[i] = Math.min(1, trail[i] + amt);
  }

  function diffuseEvaporate() {
    // cheap blur + evaporate
    const next = new Float32Array(trail.length);
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        let s = trail[i] * 4;
        s += trail[i - 1] + trail[i + 1] + trail[i - W] + trail[i + W];
        next[i] = s * (0.125 * 0.92);
      }
    }
    trail = next;
    // food deposits
    for (const f of foods) {
      for (let k = 0; k < 40; k++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.random() * 18 * f.strength;
        deposit(f.x + Math.cos(ang) * rad, f.y + Math.sin(ang) * rad, 0.08 * f.strength);
      }
    }
  }

  const SA = 0.4, RA = 0.35, SO = 9, SS = 1.35;

  function stepAgents() {
    for (let i = 0; i < N; i++) {
      let x = agents[i * 3], y = agents[i * 3 + 1], a = agents[i * 3 + 2];
      const f = sense(x + Math.cos(a) * SO, y + Math.sin(a) * SO);
      const fl = sense(x + Math.cos(a - SA) * SO, y + Math.sin(a - SA) * SO);
      const fr = sense(x + Math.cos(a + SA) * SO, y + Math.sin(a + SA) * SO);
      if (f > fl && f > fr) { /* keep */ }
      else if (f < fl && f < fr) a += (Math.random() > 0.5 ? 1 : -1) * RA;
      else if (fl > fr) a -= RA;
      else if (fr > fl) a += RA;
      x += Math.cos(a) * SS;
      y += Math.sin(a) * SS;
      if (x < 0) x += W; if (x >= W) x -= W;
      if (y < 0) y += H; if (y >= H) y -= H;
      agents[i * 3] = x; agents[i * 3 + 1] = y; agents[i * 3 + 2] = a;
      deposit(x, y, 0.045);
    }
  }

  const off = document.createElement('canvas');
  const octx = off.getContext('2d');
  let frameImg;
  function draw() {
    if (off.width !== W || off.height !== H) { off.width = W; off.height = H; frameImg = octx.createImageData(W, H); }
    const d = frameImg.data;
    for (let i = 0; i < trail.length; i++) {
      const t = trail[i];
      const j = i * 4;
      d[j] = 8 + t * 40;
      d[j + 1] = 20 + t * 200;
      d[j + 2] = 30 + t * 140;
      d[j + 3] = 255;
    }
    octx.putImageData(frameImg, 0, 0);
    ctx.imageSmoothingEnabled = !0;
    ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
  }

  function frame() {
    if (!trail) resize();
    diffuseEvaporate();
    stepAgents();
    stepAgents();
    draw();
    requestAnimationFrame(frame);
  }

  addEventListener('resize', () => { trail = null; }, { passive: !0 });
  // refresh food positions after layout
  addEventListener('load', () => { trail = null; });
  setTimeout(() => { trail = null; }, 500);
  requestAnimationFrame(frame);
})();
