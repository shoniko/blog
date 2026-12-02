(() => {
  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl', { antialias: !1, alpha: !1, powerPreference: 'low-power' });
  if (!gl || reduce) {
    canvas.style.background = 'radial-gradient(700px 500px at 40% 30%, #1a3a2c, #05070b)';
    return;
  }

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
  }
  const source = canvas.dataset.source || document.body.innerText.slice(0, 2800);
  const seed = hash(source);
  // Gray-Scott params vary slightly by text
  const feed = 0.035 + seed * 0.02;
  const kill = 0.058 + hash(source + 'k') * 0.015;

  const vs = 'attribute vec2 a;varying vec2 v;void main(){v=a*0.5+0.5;gl_Position=vec4(a,0.,1.);}';
  const fsSim = `
    precision highp float;
    varying vec2 v;
    uniform sampler2D u_tex;
    uniform vec2 u_px;
    uniform float u_f,u_k,u_dt;
    uniform sampler2D u_obs;
    void main(){
      vec2 uv=v;
      float obs=texture2D(u_obs,uv).r;
      vec4 c=texture2D(u_tex,uv);
      float a=c.r, b=c.g;
      float lapA=0., lapB=0.;
      lapA+=texture2D(u_tex,uv+vec2(-u_px.x,0.)).r;
      lapA+=texture2D(u_tex,uv+vec2(u_px.x,0.)).r;
      lapA+=texture2D(u_tex,uv+vec2(0.,-u_px.y)).r;
      lapA+=texture2D(u_tex,uv+vec2(0.,u_px.y)).r;
      lapA-=4.*a;
      lapB+=texture2D(u_tex,uv+vec2(-u_px.x,0.)).g;
      lapB+=texture2D(u_tex,uv+vec2(u_px.x,0.)).g;
      lapB+=texture2D(u_tex,uv+vec2(0.,-u_px.y)).g;
      lapB+=texture2D(u_tex,uv+vec2(0.,u_px.y)).g;
      lapB-=4.*b;
      float da=0.16, db=0.08;
      float abb=a*b*b;
      float na=a+(da*lapA-abb+u_f*(1.-a))*u_dt;
      float nb=b+(db*lapB+abb-(u_k+u_f)*b)*u_dt;
      // obstacles: freeze / damp pattern
      na=mix(na, a, obs*0.85);
      nb=mix(nb, 0.0, obs*0.7);
      gl_FragColor=vec4(clamp(na,0.,1.), clamp(nb,0.,1.), 0., 1.);
    }`;
  const fsDraw = `
    precision highp float;
    varying vec2 v;
    uniform sampler2D u_tex;
    uniform sampler2D u_obs;
    void main(){
      float b=texture2D(u_tex,v).g;
      float obs=texture2D(u_obs,v).r;
      vec3 deep=vec3(0.02,0.04,0.07);
      vec3 mid=vec3(0.08,0.35,0.28);
      vec3 hi=vec3(0.55,0.95,0.75);
      vec3 col=mix(deep, mid, smoothstep(0.1,0.45,b));
      col=mix(col, hi, smoothstep(0.4,0.75,b));
      col=mix(col, vec3(0.12,0.14,0.2), obs*0.55);
      gl_FragColor=vec4(col,1.);
    }`;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  function program(fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p); return p;
  }
  const sim = program(fsSim);
  const draw = program(fsDraw);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);

  function makeTex(w, h, data) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    return t;
  }
  function makeFBO(tex) {
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    return f;
  }

  let W = 0, H = 0, texA, texB, fboA, fboB, obsTex, ping = !0;

  function buildObstacles(w, h) {
    const data = new Uint8Array(w * h * 4);
    const heads = [...document.querySelectorAll('h1,h2')];
    const shell = document.querySelector('.shell');
    const sr = shell ? shell.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    heads.forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      const x0 = Math.floor(((r.left - sr.left) / sr.width) * w);
      const y0 = Math.floor(((r.top - sr.top) / sr.height) * h);
      const x1 = Math.ceil(((r.right - sr.left) / sr.width) * w);
      const y1 = Math.ceil(((r.bottom - sr.top) / sr.height) * h);
      const pad = 4 + (idx % 3);
      for (let y = Math.max(0, y0 - pad); y < Math.min(h, y1 + pad); y++) {
        for (let x = Math.max(0, x0 - pad); x < Math.min(w, x1 + pad); x++) {
          const i = (y * w + x) * 4;
          data[i] = 220; data[i + 3] = 255;
        }
      }
    });
    return data;
  }

  function seedState(w, h) {
    const data = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      data[i * 4] = 255; // A
      data[i * 4 + 3] = 255;
    }
    // seed blobs from text hash
    for (let n = 0; n < 28; n++) {
      const cx = Math.floor(hash(source + 'x' + n) * w);
      const cy = Math.floor(hash(source + 'y' + n) * h);
      const rad = 3 + Math.floor(hash(source + 'r' + n) * 8);
      for (let y = cy - rad; y <= cy + rad; y++) {
        for (let x = cx - rad; x <= cx + rad; x++) {
          if (x < 0 || y < 0 || x >= w || y >= h) continue;
          if ((x - cx) * (x - cx) + (y - cy) * (y - cy) > rad * rad) continue;
          const i = (y * w + x) * 4;
          data[i + 1] = 255; // B
        }
      }
    }
    return data;
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const cw = Math.floor(innerWidth * dpr);
    const ch = Math.floor(innerHeight * dpr);
    canvas.width = cw; canvas.height = ch;
    const simW = Math.max(160, Math.floor(cw / 3));
    const simH = Math.max(100, Math.floor(ch / 3));
    if (simW === W && simH === H) return;
    W = simW; H = simH;
    texA = makeTex(W, H, seedState(W, H));
    texB = makeTex(W, H, null);
    fboA = makeFBO(texA); fboB = makeFBO(texB);
    obsTex = makeTex(W, H, buildObstacles(W, H));
    ping = !0;
  }

  function bindQuad(prog) {
    gl.useProgram(prog);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, !1, 0, 0);
  }

  function frame() {
    resize();
    for (let step = 0; step < 4; step++) {
      const read = ping ? texA : texB;
      const fbo = ping ? fboB : fboA;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, W, H);
      bindQuad(sim);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, read);
      gl.uniform1i(gl.getUniformLocation(sim, 'u_tex'), 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, obsTex);
      gl.uniform1i(gl.getUniformLocation(sim, 'u_obs'), 1);
      gl.uniform2f(gl.getUniformLocation(sim, 'u_px'), 1 / W, 1 / H);
      gl.uniform1f(gl.getUniformLocation(sim, 'u_f'), feed);
      gl.uniform1f(gl.getUniformLocation(sim, 'u_k'), kill);
      gl.uniform1f(gl.getUniformLocation(sim, 'u_dt'), 1.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      ping = !ping;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    bindQuad(draw);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ping ? texA : texB);
    gl.uniform1i(gl.getUniformLocation(draw, 'u_tex'), 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, obsTex);
    gl.uniform1i(gl.getUniformLocation(draw, 'u_obs'), 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(frame);
  }
  addEventListener('resize', () => { W = 0; }, { passive: !0 });
  requestAnimationFrame(frame);
})();
