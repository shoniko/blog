(() => {
  const canvas = document.getElementById('field');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let pal = {
    deep: [0.02, 0.035, 0.06],
    mid: [0.05, 0.14, 0.18],
    hi: [0.25, 0.95, 0.72],
    cool: [0.35, 0.55, 0.95],
    mode: 0,
    fallback: 'radial-gradient(800px 500px at 30% 20%, #123028, transparent), #05070b'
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

  const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const fs = `
    precision highp float;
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

    float n2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float vnoise(vec2 p){
      vec2 i=floor(p), f=fract(p);
      float a=n2(i), b=n2(i+vec2(1.,0.));
      float c=n2(i+vec2(0.,1.)), d=n2(i+vec2(1.,1.));
      vec2 u=f*f*(3.-2.*f);
      return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
    }
    float fbm(vec2 p){
      float v=0., a=0.5;
      for(int i=0;i<5;i++){ v+=a*vnoise(p); p*=2.03; a*=0.5; }
      return v;
    }
    vec3 hsv2rgb(vec3 c){
      vec3 rgb = clamp(abs(mod(c.x*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);
      rgb = rgb*rgb*(3.-2.*rgb);
      return c.z * mix(vec3(1.), rgb, c.y);
    }

    void main(){
      vec2 uv = gl_FragCoord.xy / u_res;
      vec2 p = (gl_FragCoord.xy - 0.5*u_res) / u_res.y;
      float t = u_time * 0.15;

      vec2 a1 = vec2(u_attr.x*2.-1., u_attr.y*2.-1.) * 0.7;
      vec2 a2 = vec2(u_attr.z*2.-1., u_attr.w*2.-1.) * 0.7;
      vec2 a3 = vec2(u_attr2.x*2.-1., u_attr2.y*2.-1.) * 0.55;
      float d1 = length(p - a1);
      float d2 = length(p - a2);
      float d3 = length(p - a3);

      vec2 m = (u_mouse - 0.5*u_res) / u_res.y;
      float md = length(p - m);

      float field = fbm(p*1.8 + vec2(u_seed.x, u_seed.y)*3.0 + vec2(t*0.2, -t*0.13));
      field += 0.35 * fbm(p*3.2 - vec2(t*0.1, t*0.08) + u_seed2.xy*2.0);
      field += 0.22 / (0.18 + d1*d1);
      field += 0.18 / (0.22 + d2*d2);
      field += 0.14 / (0.25 + d3*d3);
      field += 0.28 * exp(-md*md*8.0) * (0.6 + 0.4*sin(t*6.0 + u_seed.z*6.28));
      field += u_scroll * 0.12 * fbm(p*0.7 + t);

      float bands = abs(fract(field*4.5) - 0.5);
      float lines = smoothstep(0.08, 0.02, bands);

      vec3 deep = u_deep;
      vec3 mid = u_mid;
      vec3 hi = u_hi;
      vec3 cool = u_cool;

      // Iridescent thin-film: hue-shift isolines
      if (u_mode > 0.5) {
        float hue = fract(field * 0.55 + t * 0.08 + u_seed.w * 0.3);
        vec3 film = hsv2rgb(vec3(hue, 0.55, 0.95));
        hi = mix(hi, film, 0.85);
        cool = mix(cool, hsv2rgb(vec3(fract(hue+0.18), 0.4, 0.75)), 0.7);
      }

      vec3 col = mix(deep, mid, smoothstep(0.1, 0.55, field));
      col = mix(col, cool, smoothstep(0.45, 0.9, field) * u_seed.w);
      col = mix(col, hi, lines * 0.85);
      col += hi * exp(-md*md*14.0) * 0.25;
      col *= 1.0 - 0.28 * length(uv-0.5);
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
  };
  gl.uniform4f(U.seed, seeds[0], seeds[1], seeds[2], seeds[3]);
  gl.uniform4f(U.seed2, seeds[4], seeds[5], seeds[6], seeds[7]);
  gl.uniform4f(U.attr, attractors[0], attractors[1], attractors[2], attractors[3]);
  gl.uniform4f(U.attr2, attractors[4], attractors[5], attractors[6], attractors[7]);
  gl.uniform3f(U.deep, pal.deep[0], pal.deep[1], pal.deep[2]);
  gl.uniform3f(U.mid, pal.mid[0], pal.mid[1], pal.mid[2]);
  gl.uniform3f(U.hi, pal.hi[0], pal.hi[1], pal.hi[2]);
  gl.uniform3f(U.cool, pal.cool[0], pal.cool[1], pal.cool[2]);
  gl.uniform1f(U.mode, pal.mode || 0);

  let mx = 0, my = 0, tmx = 0, tmy = 0;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    const w = Math.floor(innerWidth * dpr);
    const h = Math.floor(innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }
  addEventListener('pointermove', (e) => {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    tmx = e.clientX * dpr;
    tmy = (innerHeight - e.clientY) * dpr;
  }, { passive: !0 });

  // Pre-warm: start mid-evolution so first visible frame already has isolines
  const WARM = 4.2;
  const start = performance.now() - WARM * 1000;

  function draw(now) {
    resize();
    mx += (tmx - mx) * 0.08;
    my += (tmy - my) * 0.08;
    const scroll = Math.min(1, scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform1f(U.time, (now - start) / 1000);
    gl.uniform2f(U.mouse, mx || canvas.width * 0.55, my || canvas.height * 0.45);
    gl.uniform1f(U.scroll, scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  resize();
  tmx = mx = canvas.width * 0.55;
  tmy = my = canvas.height * 0.45;
  // Sync warm frames before revealing
  for (let i = 0; i < 4; i++) draw(performance.now() + i * 16);
  canvas.style.opacity = '1';

  function frame(now) {
    draw(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
