(() => {
  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl', { antialias: !1, alpha: !1, powerPreference: 'low-power' });
  if (!gl || reduce) {
    canvas.style.background = 'radial-gradient(600px 400px at 60% 40%, #1b2a40, #05070b)';
    return;
  }

  // Soft Lenia-like continuous CA via ring kernel convolution approximation
  const vs = 'attribute vec2 a;varying vec2 v;void main(){v=a*0.5+0.5;gl_Position=vec4(a,0.,1.);}';
  const fsSim = `
    precision highp float;
    varying vec2 v;
    uniform sampler2D u_tex;
    uniform vec2 u_px;
    uniform vec2 u_mouse;
    uniform float u_feed;
    float bell(float x, float m, float s){ return exp(-(x-m)*(x-m)/(2.*s*s)); }
    void main(){
      // approximate growth from local neighborhood average at two radii
      float s1=0., s2=0., w1=0., w2=0.;
      for(int j=-4;j<=4;j++){
        for(int i=-4;i<=4;i++){
          float d=length(vec2(float(i),float(j)));
          float val=texture2D(u_tex, v+vec2(float(i),float(j))*u_px).r;
          float k1=bell(d, 2.2, 0.7);
          float k2=bell(d, 3.6, 0.7);
          s1+=val*k1; w1+=k1;
          s2+=val*k2; w2+=k2;
        }
      }
      float u=s1/max(w1,0.001);
      float grow=bell(u, 0.28, 0.055)*2.-1.;
      float x=texture2D(u_tex,v).r;
      float nx=clamp(x+0.12*grow, 0., 1.);
      // cursor feed / disturb
      float md=length((v-u_mouse)/u_px)/40.;
      nx+=u_feed*exp(-md*md)*0.35;
      nx-= (1.-u_feed)*0.2*exp(-md*md*1.5);
      gl_FragColor=vec4(clamp(nx,0.,1.),0.,0.,1.);
    }`;
  const fsDraw = `
    precision highp float; varying vec2 v; uniform sampler2D u_tex;
    void main(){
      float x=texture2D(u_tex,v).r;
      vec3 deep=vec3(0.02,0.03,0.06);
      vec3 mid=vec3(0.15,0.35,0.55);
      vec3 hi=vec3(0.55,0.9,0.95);
      vec3 col=mix(deep,mid,smoothstep(0.05,0.4,x));
      col=mix(col,hi,smoothstep(0.35,0.8,x));
      gl_FragColor=vec4(col,1.);
    }`;

  function compile(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  function prog(fs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p); return p;
  }
  const sim = prog(fsSim), draw = prog(fsDraw);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);

  function tex(w,h,data){
    const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
    return t;
  }
  function fbo(t){ const f=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0); return f; }

  let W=0,H=0,A,B,FA,FB,ping=!0, mx=0.5, my=0.5, feeding=1;

  function seed(w,h){
    const d=new Uint8Array(w*h*4);
    for(let n=0;n<12;n++){
      const cx=(0.2+Math.random()*0.6)*w, cy=(0.2+Math.random()*0.6)*h, r=4+Math.random()*10;
      for(let y=0;y<h;y++) for(let x=0;x<w;x++){
        const dd=(x-cx)*(x-cx)+(y-cy)*(y-cy);
        if(dd<r*r){ const i=(y*w+x)*4; d[i]=200; d[i+3]=255; }
      }
    }
    return d;
  }
  function resize(){
    const dpr=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.floor(innerWidth*dpr); canvas.height=Math.floor(innerHeight*dpr);
    const w=Math.max(120, Math.floor(canvas.width/4));
    const h=Math.max(80, Math.floor(canvas.height/4));
    if(w===W&&h===H) return;
    W=w; H=h;
    A=tex(W,H,seed(W,H)); B=tex(W,H,null); FA=fbo(A); FB=fbo(B); ping=!0;
  }
  function bind(p){
    gl.useProgram(p);
    const loc=gl.getAttribLocation(p,'a');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,!1,0,0);
  }

  addEventListener('pointermove', (e)=>{
    mx=e.clientX/innerWidth; my=1-e.clientY/innerHeight;
    feeding = e.buttons ? 0 : 1; // drag disturbs, move feeds
  }, {passive:!0});
  addEventListener('pointerdown', ()=>{ feeding=0; }, {passive:!0});
  addEventListener('pointerup', ()=>{ feeding=1; }, {passive:!0});

  function frame(){
    resize();
    for(let s=0;s<2;s++){
      const read=ping?A:B, fb=ping?FB:FA;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0,0,W,H);
      bind(sim);
      gl.bindTexture(gl.TEXTURE_2D, read);
      gl.uniform1i(gl.getUniformLocation(sim,'u_tex'),0);
      gl.uniform2f(gl.getUniformLocation(sim,'u_px'),1/W,1/H);
      gl.uniform2f(gl.getUniformLocation(sim,'u_mouse'), mx, my);
      gl.uniform1f(gl.getUniformLocation(sim,'u_feed'), feeding);
      gl.drawArrays(gl.TRIANGLES,0,3);
      ping=!ping;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,canvas.width,canvas.height);
    bind(draw);
    gl.bindTexture(gl.TEXTURE_2D, ping?A:B);
    gl.uniform1i(gl.getUniformLocation(draw,'u_tex'),0);
    gl.drawArrays(gl.TRIANGLES,0,3);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
