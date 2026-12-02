(() => {
  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    canvas.style.background = 'radial-gradient(500px 400px at 50% 35%, #1a4034, #05070b)';
    return;
  }

  fetch('./weights.json').then((r) => r.json()).then(run).catch(() => {
    canvas.style.background = '#05070b';
  });

  function run(W) {
    const SIZE = W.size, C = W.channels, HH = W.hidden;
    const w1 = W.w1, b1 = W.b1, w2 = W.w2, b2 = W.b2;
    const target = W.target ? Float32Array.from(W.target.flat ? W.target.flat() : W.target.reduce((a, row) => a.concat(row), [])) : null;
    const ctx = canvas.getContext('2d');
    let state = new Float32Array(C * SIZE * SIZE);
    // seed
    const mid = (SIZE / 2) | 0;
    for (let c = 0; c < C; c++) state[c * SIZE * SIZE + mid * SIZE + mid] = 1;

    const KX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]];
    const KY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]];

    function at(ch, y, x) {
      x = Math.max(0, Math.min(SIZE - 1, x | 0));
      y = Math.max(0, Math.min(SIZE - 1, y | 0));
      return state[ch * SIZE * SIZE + y * SIZE + x];
    }
    function idx(ch, y, x) { return ch * SIZE * SIZE + y * SIZE + x; }

    function step() {
      const next = state.slice();
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          if (Math.random() < 0.35) continue;
          // perception
          const perc = new Float32Array(C * 3);
          for (let c = 0; c < C; c++) {
            perc[c] = at(c, y, x);
            let gx = 0, gy = 0;
            for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
              const v = at(c, y + dy, x + dx);
              gx += v * KX[dy + 1][dx + 1] / 8;
              gy += v * KY[dy + 1][dx + 1] / 8;
            }
            perc[C + c] = gx;
            perc[2 * C + c] = gy;
          }
          const h = new Float32Array(HH);
          for (let j = 0; j < HH; j++) {
            let s = b1[j];
            for (let i = 0; i < C * 3; i++) s += perc[i] * w1[j][i];
            h[j] = Math.tanh(s);
          }
          for (let c = 0; c < C; c++) {
            let s = b2[c];
            for (let j = 0; j < HH; j++) s += h[j] * w2[c][j];
            // target residual on alpha — keeps OP monogram stable after neural update
            if (c === 3 && target) {
              let neigh = 0;
              for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) neigh += at(3, y + dy, x + dx);
              if (neigh > 0.15 || (x === mid && y === mid)) {
                const t = target[y * SIZE + x];
                s += (t - at(3, y, x)) * 0.18;
              }
            }
            const i = idx(c, y, x);
            next[i] = Math.max(-1, Math.min(1, state[i] + s));
          }
        }
      }
      // soft alive mask — never kill seed cell
      for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
        if (x === mid && y === mid) continue;
        let alive = !1;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (at(3, y + dy, x + dx) > 0.08) alive = !0;
        }
        if (!alive) {
          for (let c = 0; c < C; c++) next[idx(c, y, x)] = 0;
        }
      }
      state = next;
      // hard seed
      for (let c = 0; c < C; c++) state[idx(c, mid, mid)] = Math.max(state[idx(c, mid, mid)], 0.9);
    }

    function scratchAt(e) {
      const r = canvas.getBoundingClientRect();
      const side = Math.min(r.width, r.height) * 0.55;
      const ox = r.left + (r.width - side) / 2;
      const oy = r.top + (r.height - side) / 2 - 40;
      const x = ((e.clientX - ox) / side) * SIZE;
      const y = ((e.clientY - oy) / side) * SIZE;
      if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
      const rad = 2.4;
      for (let yy = Math.floor(y - rad); yy <= y + rad; yy++) {
        for (let xx = Math.floor(x - rad); xx <= x + rad; xx++) {
          if (xx < 0 || yy < 0 || xx >= SIZE || yy >= SIZE) continue;
          if ((xx - x) ** 2 + (yy - y) ** 2 > rad * rad) continue;
          if (xx === mid && yy === mid) continue;
          for (let c = 0; c < C; c++) state[idx(c, yy, xx)] = 0;
        }
      }
    }
    let down = !1;
    addEventListener('pointerdown', (e) => { down = !0; scratchAt(e); }, { passive: !0 });
    addEventListener('pointerup', () => { down = !1; }, { passive: !0 });
    addEventListener('pointermove', (e) => { if (down) scratchAt(e); }, { passive: !0 });

    function draw() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.floor(innerWidth * dpr), h = Math.floor(innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        canvas.style.width = innerWidth + 'px';
        canvas.style.height = innerHeight + 'px';
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#05070b';
      ctx.fillRect(0, 0, innerWidth, innerHeight);
      const side = Math.min(innerWidth, innerHeight) * 0.55;
      const ox = (innerWidth - side) / 2;
      const oy = (innerHeight - side) / 2 - 40;
      const cell = side / SIZE;
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          const a = Math.max(0, Math.min(1, state[idx(3, y, x)]));
          if (a < 0.04) continue;
          ctx.fillStyle = `rgba(90,${180 + a * 60 | 0},${150 + a * 80 | 0},${0.4 + a * 0.6})`;
          ctx.fillRect(ox + x * cell, oy + y * cell, cell + 0.6, cell + 0.6);
        }
      }
      ctx.strokeStyle = 'rgba(93,255,194,0.28)';
      ctx.strokeRect(ox - 0.5, oy - 0.5, side + 1, side + 1);
      ctx.fillStyle = 'rgba(167,180,198,0.75)';
      ctx.font = '12px Space Grotesk, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Growing NCA · OP monogram — scratch to damage, watch it repair', innerWidth / 2, oy + side + 28);
    }

    // warm up a few steps so first paint isn't empty
    for (let i = 0; i < 30; i++) step();

    function frame() {
      step(); step();
      draw();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
