(() => {
  const canvas = document.getElementById('field');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const light = document.documentElement.dataset.theme === 'light' || canvas.dataset.theme === 'light';

  let pal = {
    deep: light ? [0.94, 0.93, 0.96] : [0.02, 0.02, 0.035],
    mid: light ? [0.86, 0.84, 0.90] : [0.07, 0.06, 0.11],
    hi: light ? [0.35, 0.45, 0.70] : [0.62, 0.82, 0.92],
    cool: light ? [0.55, 0.48, 0.68] : [0.42, 0.30, 0.58],
    mode: 1,
    fallback: light
      ? 'radial-gradient(900px 560px at 30% 20%, #ddd8ea, #f3f1f7)'
      : 'radial-gradient(900px 560px at 40% 28%, #16122a, #050508)'
  };
  try {
    if (canvas.dataset.palette) Object.assign(pal, JSON.parse(canvas.dataset.palette));
  } catch (e) {}

  const gl = canvas.getContext('webgl', { antialias: !1, alpha: !1, powerPreference: 'low-power' });
  if (!gl || reduce) {
    canvas.style.background = pal.fallback || '#111';
    canvas.style.opacity = '1';
    return;
  }

  const source = (canvas.dataset.source || document.body.innerText || '').slice(0, 2800);
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
  }
  const seeds = [];
  for (let i = 0; i < 8; i++) seeds.push(hash(source + ':' + i));
  const headings = [...document.querySelectorAll('h1,h2')].map((el) => el.textContent.trim()).filter(Boolean);
  const attractors = [];
  for (let i = 0; i < 4; i++) {
    const h = hash((headings[i] || source.slice(i * 40, i * 40 + 40)) + '#a' + i);
    const h2 = hash((headings[i] || 'x') + '#b' + i);
    attractors.push(h, h2);
  }

  const vs = 'attribute vec2 a;varying vec2 v;void main(){v=a*0.5+0.5;gl_Position=vec4(a,0.,1.);}';
  const fs = `
    precision highp float;
    varying vec2 v;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_scroll;
    uniform vec4 u_seed;
    uniform vec4 u_seed2;
    uniform vec4 u_attr;
    uniform vec4 u_attr2;
    uniform vec3 u_deep;
    uniform vec3 u_mid;
    uniform vec3 u_hi;
    uniform vec3 u_cool;
    uniform float u_mode;
    uniform float u_light;
    uniform float u_read;
    uniform sampler2D u_mask;

    float n2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float vnoise(vec2 p){
      vec2 i=floor(p), f=fract(p);
      float a=n2(i), b=n2(i+vec2(1.,0.));
      float c=n2(i+vec2(0.,1.)), d=n2(i+vec2(1.,1.));
      vec2 u=f*f*(3.-2.*f);
      return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
    }
    float fbm(vec2 p){
      float val=0., a=0.5;
      for(int i=0;i<5;i++){ val+=a*vnoise(p); p*=2.03; a*=0.5; }
      return val;
    }
    vec3 hsv2rgb(vec3 c){
      vec3 rgb = clamp(abs(mod(c.x*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);
      rgb = rgb*rgb*(3.-2.*rgb);
      return c.z * mix(vec3(1.), rgb, c.y);
    }

    void main(){
      vec2 uv = gl_FragCoord.xy / u_res;
      vec2 p = (gl_FragCoord.xy - 0.5*u_res) / u_res.y;
      // Slower evolution — restrained
      float t = u_time * 0.085;

      vec2 a1 = vec2(u_attr.x*2.-1., u_attr.y*2.-1.) * 0.7;
      vec2 a2 = vec2(u_attr.z*2.-1., u_attr.w*2.-1.) * 0.7;
      vec2 a3 = vec2(u_attr2.x*2.-1., u_attr2.y*2.-1.) * 0.55;
      float d1 = length(p - a1);
      float d2 = length(p - a2);
      float d3 = length(p - a3);

      vec2 m = (u_mouse - 0.5*u_res) / u_res.y;
      float md = length(p - m);

      float field = fbm(p*1.75 + vec2(u_seed.x, u_seed.y)*3.0 + vec2(t*0.18, -t*0.11));
      field += 0.32 * fbm(p*3.0 - vec2(t*0.08, t*0.06) + u_seed2.xy*2.0);
      field += 0.20 / (0.18 + d1*d1);
      field += 0.16 / (0.22 + d2*d2);
      field += 0.12 / (0.25 + d3*d3);
      field += 0.18 * exp(-md*md*7.0) * (0.55 + 0.45*sin(t*3.2 + u_seed.z*6.28));
      field += u_scroll * 0.10 * fbm(p*0.7 + t);

      float bands = abs(fract(field*4.2) - 0.5);
      float lines = smoothstep(0.075, 0.018, bands);

      vec3 deep = u_deep;
      vec3 midc = u_mid;
      vec3 hi = u_hi;
      vec3 cool = u_cool;

      if (u_mode > 0.5) {
        // Soft thin-film: lower sat, slower hue crawl
        float hue = fract(field * 0.42 + t * 0.045 + u_seed.w * 0.25);
        float sat = mix(0.28, 0.42, u_light < 0.5 ? 1.0 : 0.55);
        vec3 film = hsv2rgb(vec3(hue, sat, mix(0.88, 0.72, u_light)));
        hi = mix(hi, film, 0.72);
        cool = mix(cool, hsv2rgb(vec3(fract(hue+0.16), sat*0.75, mix(0.62, 0.55, u_light))), 0.55);
      }

      vec3 col = mix(deep, midc, smoothstep(0.12, 0.55, field));
      col = mix(col, cool, smoothstep(0.48, 0.92, field) * u_seed.w * 0.75);
      col = mix(col, hi, lines * 0.58);
      col += hi * exp(-md*md*12.0) * 0.14;

      // Text-aware: soft local dim (dark) or lift (light) under readable regions
      // u_read boosts opacity of the reading veil on small screens / while scrolling
      float mask = texture2D(u_mask, vec2(uv.x, 1.0 - uv.y)).r;
      float read = clamp(u_read, 0.0, 1.0);
      if (u_light > 0.5) {
        float lift = mix(0.55, 0.88, read);
        col = mix(col, mix(col, deep, mix(0.42, 0.78, read)), mask * lift);
        col = mix(col, col * mix(0.94, 0.82, read), mask * lines * mix(0.28, 0.55, read));
      } else {
        float dimAmt = mix(0.58, 0.92, read);
        float floorC = mix(0.38, 0.12, read);
        col = mix(col, col * floorC, mask * dimAmt);
        col = mix(col, col * mix(0.72, 0.35, read), mask * lines * mix(0.32, 0.6, read));
      }

      col *= 1.0 - 0.22 * length(uv - 0.5);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  const prog = gl.createProgram();
  const vsh = compile(gl.VERTEX_SHADER, vs);
  const fsh = compile(gl.FRAGMENT_SHADER, fs);
  if (!vsh || !fsh) return;
  gl.attachShader(prog, vsh); gl.attachShader(prog, fsh); gl.linkProgram(prog); gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, !1, 0, 0);

  // Offscreen mask of text regions (soft rounded rects)
  const maskCanvas = document.createElement('canvas');
  const mctx = maskCanvas.getContext('2d');
  const maskTex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, maskTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  function paintMask() {
    const w = Math.max(1, Math.floor(innerWidth / 2));
    const h = Math.max(1, Math.floor(innerHeight / 2));
    if (maskCanvas.width !== w || maskCanvas.height !== h) {
      maskCanvas.width = w; maskCanvas.height = h;
    }
    mctx.setTransform(1,0,0,1,0,0);
    mctx.clearRect(0, 0, w, h);
    mctx.fillStyle = '#000';
    mctx.fillRect(0, 0, w, h);
    const sx = w / innerWidth;
    const sy = h / innerHeight;
    const els = document.querySelectorAll('[data-veil]');
    for (let i = 0; i < els.length; i++) {
      const r = els[i].getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const pad = 14;
      const x = (r.left - pad) * sx;
      const y = (r.top - pad) * sy;
      const rw = (r.width + pad * 2) * sx;
      const rh = (r.height + pad * 2) * sy;
      const rad = Math.min(18 * sx, rw * 0.15, rh * 0.2);
      mctx.fillStyle = '#fff';
      mctx.beginPath();
      // rounded rect
      const x2 = x + rw, y2 = y + rh;
      mctx.moveTo(x + rad, y);
      mctx.arcTo(x2, y, x2, y2, rad);
      mctx.arcTo(x2, y2, x, y2, rad);
      mctx.arcTo(x, y2, x, y, rad);
      mctx.arcTo(x, y, x2, y, rad);
      mctx.closePath();
      mctx.fill();
    }
    // Soft blur by downscale upsample already + slight extra passes
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, maskTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, maskCanvas);
  }

  const U = {
    res: gl.getUniformLocation(prog, 'u_res'),
    time: gl.getUniformLocation(prog, 'u_time'),
    mouse: gl.getUniformLocation(prog, 'u_mouse'),
    scroll: gl.getUniformLocation(prog, 'u_scroll'),
    seed: gl.getUniformLocation(prog, 'u_seed'),
    seed2: gl.getUniformLocation(prog, 'u_seed2'),
    attr: gl.getUniformLocation(prog, 'u_attr'),
    attr2: gl.getUniformLocation(prog, 'u_attr2'),
    deep: gl.getUniformLocation(prog, 'u_deep'),
    mid: gl.getUniformLocation(prog, 'u_mid'),
    hi: gl.getUniformLocation(prog, 'u_hi'),
    cool: gl.getUniformLocation(prog, 'u_cool'),
    mode: gl.getUniformLocation(prog, 'u_mode'),
    light: gl.getUniformLocation(prog, 'u_light'),
    read: gl.getUniformLocation(prog, 'u_read'),
    mask: gl.getUniformLocation(prog, 'u_mask'),
  };
  gl.uniform4f(U.seed, seeds[0], seeds[1], seeds[2], seeds[3]);
  gl.uniform4f(U.seed2, seeds[4], seeds[5], seeds[6], seeds[7]);
  gl.uniform4f(U.attr, attractors[0], attractors[1], attractors[2], attractors[3]);
  gl.uniform4f(U.attr2, attractors[4], attractors[5], attractors[6], attractors[7]);
  gl.uniform3f(U.deep, pal.deep[0], pal.deep[1], pal.deep[2]);
  gl.uniform3f(U.mid, pal.mid[0], pal.mid[1], pal.mid[2]);
  gl.uniform3f(U.hi, pal.hi[0], pal.hi[1], pal.hi[2]);
  gl.uniform3f(U.cool, pal.cool[0], pal.cool[1], pal.cool[2]);
  gl.uniform1f(U.mode, pal.mode || 1);
  gl.uniform1f(U.light, light ? 1 : 0);
  gl.uniform1f(U.read, 0);
  gl.uniform1i(U.mask, 0);

  let mx = 0, my = 0, tmx = 0, tmy = 0, maskDirty = !0;
  let scrolling = !1, scrollTimer = 0, pausedTime = 0, pauseStarted = 0;
  const isArticle = !!document.querySelector('.article-wrap .content');
  const isNarrow = () => innerWidth <= 700;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, isNarrow() ? 1.25 : 1.75);
    const w = Math.floor(innerWidth * dpr);
    const h = Math.floor(innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
      maskDirty = !0;
    }
  }
  addEventListener('pointermove', (e) => {
    if (isNarrow() && scrolling) return;
    const dpr = Math.min(devicePixelRatio || 1, isNarrow() ? 1.25 : 1.75);
    tmx = e.clientX * dpr;
    tmy = (innerHeight - e.clientY) * dpr;
  }, { passive: !0 });
  addEventListener('scroll', () => {
    maskDirty = !0;
    if (isNarrow() && isArticle) {
      if (!scrolling) {
        scrolling = !0;
        pauseStarted = performance.now();
        document.documentElement.classList.add('is-reading');
      }
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        scrolling = !1;
        pausedTime += performance.now() - pauseStarted;
        document.documentElement.classList.remove('is-reading');
      }, 180);
    }
  }, { passive: !0 });
  addEventListener('resize', () => { maskDirty = !0; }, { passive: !0 });

  const WARM = 5.0;
  const start = performance.now() - WARM * 1000;
  let lastDraw = 0;

  function readBoost() {
    if (!isNarrow()) return 0.15;
    if (isArticle) return scrolling ? 1.0 : 0.78;
    return 0.55;
  }

  function draw(now) {
    resize();
    if (maskDirty) { paintMask(); maskDirty = !1; }
    mx += (tmx - mx) * 0.08;
    my += (tmy - my) * 0.08;
    const scroll = Math.min(1, scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
    const tNow = scrolling ? (pauseStarted - start - pausedTime) / 1000 : (now - start - pausedTime) / 1000;
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform1f(U.time, tNow);
    gl.uniform2f(U.mouse, mx || canvas.width * 0.55, my || canvas.height * 0.45);
    gl.uniform1f(U.scroll, scroll);
    gl.uniform1f(U.read, readBoost());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  resize();
  tmx = mx = canvas.width * 0.55;
  tmy = my = canvas.height * 0.45;
  paintMask();
  for (let i = 0; i < 4; i++) draw(performance.now() + i * 16);
  canvas.style.opacity = '1';
  function frame(now) {
    // On narrow article pages, throttle while idle and freeze frames while scrolling
    const minGap = (isNarrow() && isArticle) ? (scrolling ? 80 : 48) : 16;
    if (now - lastDraw >= minGap) {
      draw(now);
      lastDraw = now;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
