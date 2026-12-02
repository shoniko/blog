(() => {
  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl', { antialias: !1, alpha: !1, powerPreference: 'low-power' });
  if (!gl || reduce) {
    canvas.style.background = 'radial-gradient(700px 450px at 35% 25%, #123028, #05070b)';
    return;
  }

  function hash(s){ let h=2166136261; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);} return (h>>>0)/4294967295; }
  const source = canvas.dataset.source || document.body.innerText.slice(0,4000);
  const seeds = Array.from({length:8}, (_,i)=>hash(source+':'+i));
  const headings = [...document.querySelectorAll('h1,h2')].map(e=>e.textContent.trim());
  const attractors = [];
  for (let i=0;i<4;i++){ attractors.push(hash((headings[i]||source)+'#a'+i), hash((headings[i]||'x')+'#b'+i)); }

  const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const fs = `
    precision highp float;
    uniform vec2 u_res; uniform float u_time; uniform vec2 u_mouse; uniform float u_scroll;
    uniform vec4 u_seed,u_seed2,u_attr,u_attr2;
    float n2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);float a=n2(i),b=n2(i+vec2(1.,0.)),c=n2(i+vec2(0.,1.)),d=n2(i+vec2(1.,1.));vec2 u=f*f*(3.-2.*f);return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;}
    float fbm(vec2 p){float v=0.,a=0.5;for(int i=0;i<5;i++){v+=a*vnoise(p);p*=2.03;a*=0.5;}return v;}
    void main(){
      vec2 uv=gl_FragCoord.xy/u_res; vec2 p=(gl_FragCoord.xy-0.5*u_res)/u_res.y; float t=u_time*0.12;
      vec2 a1=vec2(u_attr.x*2.-1.,u_attr.y*2.-1.)*0.7;
      vec2 a2=vec2(u_attr.z*2.-1.,u_attr.w*2.-1.)*0.7;
      vec2 a3=vec2(u_attr2.x*2.-1.,u_attr2.y*2.-1.)*0.55;
      float d1=length(p-a1), d2=length(p-a2), d3=length(p-a3);
      vec2 m=(u_mouse-0.5*u_res)/u_res.y; float md=length(p-m);
      float field=fbm(p*1.8+vec2(u_seed.x,u_seed.y)*3.+vec2(t*0.2,-t*0.13));
      field+=0.35*fbm(p*3.2-vec2(t*0.1,t*0.08)+u_seed2.xy*2.);
      field+=0.22/(0.18+d1*d1)+0.18/(0.22+d2*d2)+0.14/(0.25+d3*d3);
      field+=0.25*exp(-md*md*8.);
      field+=u_scroll*0.1*fbm(p*0.7+t);
      float bands=abs(fract(field*4.5)-0.5);
      float lines=smoothstep(0.08,0.02,bands);
      vec3 deep=vec3(0.02,0.035,0.06), mid=vec3(0.05,0.14,0.18), hi=vec3(0.25,0.95,0.72), cool=vec3(0.35,0.55,0.95);
      vec3 col=mix(deep,mid,smoothstep(0.1,0.55,field));
      col=mix(col,cool,smoothstep(0.45,0.9,field)*u_seed.w);
      col=mix(col,hi,lines*0.8);
      col*=1.-0.3*length(uv-0.5);
      gl_FragColor=vec4(col,1.);
    }`;

  function compile(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
  const prog=gl.createProgram();
  gl.attachShader(prog,compile(gl.VERTEX_SHADER,vs));
  gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,fs));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(prog,'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,!1,0,0);
  const U={
    res:gl.getUniformLocation(prog,'u_res'), time:gl.getUniformLocation(prog,'u_time'),
    mouse:gl.getUniformLocation(prog,'u_mouse'), scroll:gl.getUniformLocation(prog,'u_scroll'),
    seed:gl.getUniformLocation(prog,'u_seed'), seed2:gl.getUniformLocation(prog,'u_seed2'),
    attr:gl.getUniformLocation(prog,'u_attr'), attr2:gl.getUniformLocation(prog,'u_attr2')
  };
  gl.uniform4f(U.seed,seeds[0],seeds[1],seeds[2],seeds[3]);
  gl.uniform4f(U.seed2,seeds[4],seeds[5],seeds[6],seeds[7]);
  gl.uniform4f(U.attr,attractors[0],attractors[1],attractors[2],attractors[3]);
  gl.uniform4f(U.attr2,attractors[4],attractors[5],attractors[6],attractors[7]);

  // Particles on 2D canvas overlay
  const overlay = document.createElement('canvas');
  overlay.className = 'fx-canvas';
  overlay.style.zIndex = '1';
  overlay.style.pointerEvents = 'none';
  canvas.parentNode.insertBefore(overlay, canvas.nextSibling);
  const octx = overlay.getContext('2d');
  const PN = 900;
  let parts = [];
  let mx=0,my=0,tmx=0,tmy=0;

  function fieldSample(nx, ny, t) {
    // cheap CPU echo of attractor field for particle steering
    const p = { x: (nx - 0.5) * (innerWidth / innerHeight), y: ny - 0.5 };
    let fx = 0, fy = 0;
    for (let i = 0; i < 4; i++) {
      const ax = attractors[i * 2] * 2 - 1;
      const ay = attractors[i * 2 + 1] * 2 - 1;
      const dx = p.x - ax * 0.7, dy = p.y - ay * 0.7;
      const d2 = dx * dx + dy * dy + 0.08;
      fx += -dx / d2; fy += -dy / d2;
    }
    // swirl
    fx += Math.sin(ny * 6 + t * 0.2) * 0.15;
    fy += Math.cos(nx * 6 - t * 0.15) * 0.15;
    return { fx, fy };
  }

  function resizeParticles() {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    overlay.width = Math.floor(innerWidth * dpr);
    overlay.height = Math.floor(innerHeight * dpr);
    overlay.style.width = innerWidth + 'px';
    overlay.style.height = innerHeight + 'px';
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!parts.length) {
      parts = Array.from({ length: PN }, (_, i) => ({
        x: hash(source + 'px' + i) * innerWidth,
        y: hash(source + 'py' + i) * innerHeight,
        vx: 0, vy: 0,
        life: hash(source + 'pl' + i)
      }));
    }
  }

  function stepParticles(t) {
    octx.clearRect(0, 0, innerWidth, innerHeight);
    // faint accumulation trails
    octx.fillStyle = 'rgba(93,255,194,0.035)';
    for (const p of parts) {
      const nx = p.x / innerWidth, ny = p.y / innerHeight;
      const f = fieldSample(nx, ny, t);
      p.vx = p.vx * 0.92 + f.fx * 0.35;
      p.vy = p.vy * 0.92 + f.fy * 0.35;
      // settle toward heading basins (section structure)
      const hi = Math.min(headings.length - 1, Math.floor(p.life * Math.max(1, headings.length)));
      if (headings.length) {
        const el = document.querySelectorAll('h1,h2')[hi];
        if (el) {
          const r = el.getBoundingClientRect();
          p.vx += ((r.left + r.width / 2) - p.x) * 0.0008;
          p.vy += ((r.top + r.height / 2) - p.y) * 0.0008;
        }
      }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x += innerWidth; if (p.x > innerWidth) p.x -= innerWidth;
      if (p.y < 0) p.y += innerHeight; if (p.y > innerHeight) p.y -= innerHeight;
      octx.beginPath(); octx.arc(p.x, p.y, 1.1, 0, Math.PI * 2); octx.fill();
    }
  }

  addEventListener('pointermove', (e) => {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    tmx = e.clientX * dpr; tmy = (innerHeight - e.clientY) * dpr;
  }, { passive: !0 });

  const start = performance.now();
  function frame(now) {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    const w = Math.floor(innerWidth * dpr), h = Math.floor(innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0,0,w,h); }
    mx += (tmx - mx) * 0.08; my += (tmy - my) * 0.08;
    const scroll = Math.min(1, scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform1f(U.time, (now - start) / 1000);
    gl.uniform2f(U.mouse, mx || w * 0.5, my || h * 0.55);
    gl.uniform1f(U.scroll, scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    resizeParticles();
    stepParticles((now - start) / 1000);
    requestAnimationFrame(frame);
  }
  tmx = mx = innerWidth * 0.5; tmy = my = innerHeight * 0.55;
  requestAnimationFrame(frame);
})();
