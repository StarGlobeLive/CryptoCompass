'use client';

import { useEffect, useRef } from 'react';

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
  float hz=-0.12;
  vec3 orange=vec3(0.97,0.58,0.10);
  vec3 cyan=vec3(0.37,0.95,0.90);
  vec3 col=vec3(0.010,0.008,0.007);
  float d=abs(p.y-hz);
  col+=orange*0.30*exp(-d*9.0);
  col+=orange*0.10*exp(-length(p-vec2(0.25,hz+0.1))*2.2);
  vec2 sp=p-vec2(0.42,hz+0.22);
  float sd=length(sp);
  float cut=clamp(step(0.45,fract(sp.y*30.0-t*0.35))+step(0.02,sp.y),0.,1.);
  col=mix(col,vec3(1.0,0.64,0.18),smoothstep(0.205,0.198,sd)*cut*0.9);
  col+=orange*0.22*exp(-sd*4.5);
  if(p.y<hz){
    float z=0.32/(hz-p.y);
    vec2 g=vec2(p.x*z*2.2,z+t*0.45);
    vec2 f=0.5-abs(fract(g)-0.5);
    float wx=1.4*z*2.2/r.y;
    float wy=1.4*z*z/0.32/r.y;
    float lx=1.0-smoothstep(0.0,wx,f.x);
    float ly=1.0-smoothstep(0.0,wy,f.y);
    float fade=smoothstep(26.0,1.5,z)*smoothstep(0.0,0.6,z);
    float accent=step(0.5,fract(floor(g.x)/5.0+0.1))*0.0+step(4.5,mod(floor(g.x+0.5),5.0));
    col+=mix(orange,cyan,accent*0.8)*(lx*0.8+ly*0.55)*fade;
    col+=orange*0.05*fade;
  }
  vec2 q=vec2(p.x*70.0,p.y*3.0+t*2.4);
  float id=floor(q.x);
  float rn=h(vec2(id,3.1));
  float y=fract(q.y*0.25+rn*7.0);
  float streak=smoothstep(0.92,1.0,1.0-abs(fract(q.x)-0.5)*2.0)*smoothstep(0.0,0.1,y)*smoothstep(0.35,0.1,y)*step(0.9,rn);
  col+=cyan*0.10*streak;
  vec2 vv=uv-0.5;
  col*=1.0-1.1*dot(vv,vv);
  col+=(h(gl_FragCoord.xy+fract(t))-0.5)*0.03;
  gl_FragColor=vec4(col,1.0);
}`;

/** Blade-Runner horizon shader: perspective grid, cut sun, haze and rain. Pauses off-screen; static under reduced motion. */
export function HoloCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, 'r');
    const uT = gl.getUniformLocation(prog, 't');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let raf = 0;
    let visible = true;
    const start = performance.now();
    const resize = () => {
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const hgt = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== hgt) {
        canvas.width = w;
        canvas.height = hgt;
        gl.viewport(0, 0, w, hgt);
      }
    };
    const draw = (now: number) => {
      resize();
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, reduce ? 4 : (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

/** Holographic compass sigil with a ₿ north. Crisp SVG at any resolution. */
export function Sigil({ size = 420 }: { size?: number }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 400" width={size} height={size} className="sigil h-auto max-w-full" aria-hidden="true">
      <defs>
        <linearGradient id="holo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd696" />
          <stop offset="0.3" stopColor="#f7931a" />
          <stop offset="0.55" stopColor="#8fb0f5" />
          <stop offset="0.75" stopColor="#ff5cd2" stopOpacity="0.7" />
          <stop offset="1" stopColor="#f7931a" />
        </linearGradient>
        <radialGradient id="core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f7931a" stopOpacity="0.35" />
          <stop offset="0.6" stopColor="#f7931a" stopOpacity="0.06" />
          <stop offset="1" stopColor="#f7931a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="needleN" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe2b0" />
          <stop offset="1" stopColor="#f7931a" />
        </linearGradient>
        <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="200" cy="200" r="196" fill="url(#core)" />
      <g className="spin">
        <circle cx="200" cy="200" r="182" fill="none" stroke="url(#holo)" strokeWidth="1.5" opacity="0.9" />
        {ticks.map((i) => {
          const major = i % 6 === 0;
          const a = (i / 72) * Math.PI * 2;
          const r1 = major ? 164 : 172;
          return <line key={i} x1={200 + Math.sin(a) * r1} y1={200 - Math.cos(a) * r1} x2={200 + Math.sin(a) * 180} y2={200 - Math.cos(a) * 180} stroke={major ? '#f7931a' : 'rgba(247,147,26,0.45)'} strokeWidth={major ? 2 : 1} />;
        })}
      </g>
      <g className="spin-rev">
        <circle cx="200" cy="200" r="148" fill="none" stroke="#8fb0f5" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 10 30 10" />
        <circle cx="200" cy="200" r="138" fill="none" stroke="rgba(247,147,26,0.25)" strokeWidth="0.75" />
      </g>
      {[
        ['N', 200, 98],
        ['E', 304, 206],
        ['S', 200, 312],
        ['W', 96, 206],
      ].map(([l, x, y]) => (
        <text key={l as string} x={x as number} y={y as number} textAnchor="middle" fill={l === 'N' ? '#f7931a' : 'rgba(246,241,232,0.55)'} style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, letterSpacing: 2 }}>
          {l as string}
        </text>
      ))}
      <g className="sway" filter="url(#bloom)">
        <path d="M200 52 L222 200 L200 214 L178 200 Z" fill="url(#needleN)" />
        <path d="M200 348 L222 200 L200 186 L178 200 Z" fill="#2a1a0c" stroke="rgba(143,176,245,0.55)" strokeWidth="1" />
        <circle cx="200" cy="200" r="13" fill="#040303" stroke="#f7931a" strokeWidth="2.5" />
        <text x="200" y="144" textAnchor="middle" fill="#040303" style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800 }}>₿</text>
      </g>
      <circle cx="200" cy="200" r="3.5" fill="#8fb0f5" />
    </svg>
  );
}

function seeded(n: number) {
  let s = n;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Deterministic scrolling column of block-like hashes (decorative). */
export function DataStream({ lines = 28, seed = 7, className = '' }: { lines?: number; seed?: number; className?: string }) {
  const rand = seeded(seed);
  const hex = '0123456789abcdef';
  const rows = Array.from({ length: lines }, (_, i) => {
    const hash = Array.from({ length: 16 }, () => hex[Math.floor(rand() * 16)]).join('');
    return `${String(880000 + i * 7).padStart(6, '0')} 0000${hash}`;
  });
  return (
    <div aria-hidden="true" className={`stream mono text-[10px] leading-5 text-[rgba(143,176,245,0.35)] ${className}`}>
      <div>
        {[...rows, ...rows].map((row, i) => (
          <p key={i} className={i % 9 === 3 ? 'text-[rgba(247,147,26,0.7)]' : ''}>{row}</p>
        ))}
      </div>
    </div>
  );
}
