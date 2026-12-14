'use client';

import { centroids, countries, quickJurisdictions, scoreByCode, tinyJurisdictions, tx, ui, type Locale } from '@cryptoclarity/content';
import { worldFeatures, type WorldFeature } from '@cryptoclarity/content/globe';
import { geoBounds, geoCentroid, geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NOT_COVERED, heat } from './score';

type View = { lon: number; lat: number; k: number };
export const EUROPE_VIEW: View = { lon: 13, lat: 49, k: 2.05 };
const WORLD_VIEW: View = { lon: 20, lat: 30, k: 0.95 };
const K_MIN = 0.8;
const K_MAX = 28;
const covered = new Set(countries.map((c) => c.code));
const BIG = new Set(['US', 'CA', 'AU']);

function targetZoom(code: string, current: number) {
  if (tinyJurisdictions.includes(code)) return Math.max(current, code === 'MC' || code === 'LI' ? 16 : 9);
  if (BIG.has(code)) return 1.55;
  if (['NO', 'SE', 'FI', 'FR', 'ES', 'DE', 'PL', 'IT', 'RO', 'JP', 'GB', 'IS', 'AE'].includes(code)) return Math.max(2.6, Math.min(current, 4));
  return Math.max(4.2, Math.min(current, 6));
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Prepared = { f: WorldFeature; code?: string; c: [number, number]; rad: number };

export default function Globe({ locale, code, onSelect, onUncovered, height = 560 }: { locale: Locale; code: string; onSelect: (code: string) => void; onUncovered?: (name: string) => void; height?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 800, h: height });
  const [view, setView] = useState<View>(EUROPE_VIEW);
  const viewRef = useRef(view);
  viewRef.current = view;
  const anim = useRef<number | null>(null);
  const reduce = useRef(false);
  const drag = useRef({ pts: new Map<number, { x: number; y: number }>(), moved: 0, dist: 0, vx: 0, vy: 0, t: 0 });
  const [hover, setHover] = useState<{ label: string; score?: number; x: number; y: number } | null>(null);
  const [query, setQuery] = useState('');
  const [focusList, setFocusList] = useState(false);

  const prepared = useMemo<Prepared[]>(() => {
    return worldFeatures().map((f) => {
      const c = geoCentroid(f) as [number, number];
      const [[x0, y0], [x1, y1]] = geoBounds(f);
      const wraps = x1 < x0 || x1 - x0 > 180;
      const rad = wraps ? Math.PI : Math.max(geoDistance(c, [x0, y0]), geoDistance(c, [x1, y1]), geoDistance(c, [x0, y1]), geoDistance(c, [x1, y0])) + 0.02;
      return { f, code: f.code && covered.has(f.code) ? f.code : undefined, c, rad };
    });
  }, []);
  const graticule = useMemo(() => geoGraticule10(), []);

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const r0 = Math.max(80, Math.min(size.w, size.h) / 2 - 10);
  const projection = useMemo(
    () => geoOrthographic().scale(r0 * view.k).translate([size.w / 2, size.h / 2]).rotate([-view.lon, -view.lat, 0]).clipAngle(90).precision(0.6),
    [r0, view, size],
  );
  const path = useMemo(() => geoPath(projection), [projection]);
  const center: [number, number] = [view.lon, view.lat];

  const stop = () => {
    if (anim.current) cancelAnimationFrame(anim.current);
    anim.current = null;
  };

  const flyTo = useCallback((to: View, ms = 1000) => {
    stop();
    const from = viewRef.current;
    if (reduce.current) {
      setView(to);
      return;
    }
    const interp = geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
    const dist = geoDistance([from.lon, from.lat], [to.lon, to.lat]);
    // zoom out a little mid-flight on long hops, like a camera
    const lift = Math.min(0.6, dist / Math.PI);
    const t0 = performance.now();
    const dur = ms + dist * 260;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = ease(t);
      const [lon, lat] = interp(e);
      const logk = Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e - lift * Math.sin(Math.PI * e) * Math.max(0, Math.log(Math.max(from.k, to.k)));
      setView({ lon, lat, k: Math.exp(logk) });
      if (t < 1) anim.current = requestAnimationFrame(step);
      else anim.current = null;
    };
    anim.current = requestAnimationFrame(step);
  }, []);

  // Fly when the selected jurisdiction changes from anywhere (search, chips, ranking, deep link).
  const first = useRef(true);
  useEffect(() => {
    const c = centroids[code];
    if (!c) return;
    if (first.current) {
      first.current = false;
      if (code === 'BE' && !window.location.search.includes('c=')) return;
    }
    flyTo({ lon: c[0], lat: c[1], k: targetZoom(code, viewRef.current.k) });
  }, [code, flyTo]);

  const zoomBy = (factor: number) => flyTo({ ...viewRef.current, k: Math.max(K_MIN, Math.min(K_MAX, viewRef.current.k * factor)) }, 380);

  // Wheel zoom (non-passive so the page does not scroll while zooming the globe)
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && Math.abs(e.deltaY) < 1) return;
      e.preventDefault();
      stop();
      const v = viewRef.current;
      setView({ ...v, k: Math.max(K_MIN, Math.min(K_MAX, v.k * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)))) });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    stop();
    const d = drag.current;
    d.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    d.moved = 0;
    d.vx = 0;
    d.vy = 0;
    d.t = performance.now();
    if (d.pts.size === 2) {
      const [a, b] = [...d.pts.values()];
      d.dist = Math.hypot(a.x - b.x, a.y - b.y);
    }
    const move = (ev: PointerEvent) => {
      const p = d.pts.get(ev.pointerId);
      if (!p) return;
      const dx = ev.clientX - p.x;
      const dy = ev.clientY - p.y;
      d.pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      d.moved += Math.abs(dx) + Math.abs(dy);
      const v = viewRef.current;
      if (d.pts.size >= 2) {
        const [a, b] = [...d.pts.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (d.dist > 0) setView({ ...v, k: Math.max(K_MIN, Math.min(K_MAX, v.k * (dist / d.dist))) });
        d.dist = dist;
        return;
      }
      const sens = 180 / (Math.PI * r0 * v.k);
      const now = performance.now();
      const dt = Math.max(1, now - d.t);
      d.t = now;
      d.vx = (dx * sens) / dt;
      d.vy = (dy * sens) / dt;
      setView({ ...v, lon: v.lon - dx * sens, lat: Math.max(-80, Math.min(80, v.lat + dy * sens)) });
    };
    const up = (ev: PointerEvent) => {
      d.pts.delete(ev.pointerId);
      if (d.pts.size > 0) return;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      // glide
      if (!reduce.current && d.moved > 8 && performance.now() - d.t < 80) {
        let vx = d.vx * 16;
        let vy = d.vy * 16;
        const step = () => {
          vx *= 0.93;
          vy *= 0.93;
          const v = viewRef.current;
          setView({ ...v, lon: v.lon - vx, lat: Math.max(-80, Math.min(80, v.lat + vy)) });
          if (Math.abs(vx) + Math.abs(vy) > 0.02) anim.current = requestAnimationFrame(step);
          else anim.current = null;
        };
        anim.current = requestAnimationFrame(step);
      }
    };
    if (d.pts.size === 1) {
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    }
  };

  const tap = (p: Prepared) => () => {
    if (drag.current.moved > 8) return;
    if (p.code) onSelect(p.code);
    else onUncovered?.(p.f.properties.n);
  };

  const showHover = (label: string, score: number | undefined) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || drag.current.pts.size) return;
    const box = wrap.current!.getBoundingClientRect();
    setHover({ label, score, x: e.clientX - box.left, y: e.clientY - box.top });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return countries.filter((c) => c.code.toLowerCase() === q || tx(locale, c.name).toLowerCase().includes(q) || c.name.en.toLowerCase().includes(q)).slice(0, 7);
  }, [query, locale]);

  const pick = (c: string) => {
    onSelect(c);
    setQuery('');
    setFocusList(false);
  };

  const R = r0 * view.k;
  const visible = prepared.filter((p) => geoDistance(center, p.c) < Math.PI / 2 + p.rad);
  const selected = prepared.find((p) => p.code === code);
  const pinCodes = tinyJurisdictions.filter((t) => geoDistance(center, centroids[t]) < Math.PI / 2 - 0.02);
  const label = centroids[code] && geoDistance(center, centroids[code]) < Math.PI / 2 - 0.05 ? projection(centroids[code]) : null;
  const sel = countries.find((c) => c.code === code);

  return (
    <div className="relative">
      <div ref={wrap} className="relative w-full overflow-hidden" style={{ height }}>
        <svg width={size.w} height={size.h} className="globe-svg" onPointerDown={onPointerDown} onPointerLeave={() => setHover(null)} role="img" aria-label={tx(locale, ui.mapTitle)}>
          <defs>
            <radialGradient id="g-ocean" cx="42%" cy="36%" r="70%">
              <stop offset="0" stopColor="#14171d" />
              <stop offset="0.7" stopColor="#0a0b0e" />
              <stop offset="1" stopColor="#060607" />
            </radialGradient>
            <radialGradient id="g-atmo" cx="50%" cy="50%" r="50%">
              <stop offset="0.86" stopColor="rgba(91,141,239,0)" />
              <stop offset="0.93" stopColor="rgba(91,141,239,0.16)" />
              <stop offset="1" stopColor="rgba(91,141,239,0)" />
            </radialGradient>
            <radialGradient id="g-shine" cx="35%" cy="28%" r="65%">
              <stop offset="0" stopColor="rgba(255,255,255,0.07)" />
              <stop offset="0.6" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>
          <circle cx={size.w / 2} cy={size.h / 2} r={R * 1.09} fill="url(#g-atmo)" />
          <path d={path({ type: 'Sphere' }) ?? ''} fill="url(#g-ocean)" stroke="rgba(255,255,255,0.08)" strokeWidth={0.8} />
          <path d={path(graticule) ?? ''} fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth={0.6} />
          {visible.map((p, i) => {
            const d = path(p.f);
            if (!d) return null;
            if (!p.code) return <path key={i} d={d} className="globe-other" onClick={tap(p)} onPointerMove={showHover(p.f.properties.n + ' · ' + tx(locale, ui.notCovered), undefined)} />;
            const s = scoreByCode[p.code];
            const name = tx(locale, countries.find((c) => c.code === p.code)!.name);
            return <path key={i} d={d} className="globe-land" fill={heat(s.score)} fillOpacity={p.code === code ? 1 : 0.86} data-active={p.code === code} onClick={tap(p)} onPointerMove={showHover(name, s.score)} aria-label={name + ': ' + s.score + '%'} />;
          })}
          {selected ? <path d={path(selected.f) ?? ''} fill="none" stroke="#fff" strokeWidth={1.6} pointerEvents="none" /> : null}
          <path d={path({ type: 'Sphere' }) ?? ''} fill="url(#g-shine)" pointerEvents="none" />
          {pinCodes.map((t) => {
            const xy = projection(centroids[t]);
            if (!xy) return null;
            const s = scoreByCode[t];
            const on = t === code;
            const name = tx(locale, countries.find((c) => c.code === t)!.name);
            return (
              <g key={t} transform={'translate(' + xy[0] + ' ' + xy[1] + ')'} className="cursor-pointer" onClick={() => drag.current.moved <= 8 && onSelect(t)} onPointerMove={showHover(name, s.score)} role="button" aria-label={name + ': ' + s.score + '%'}>
                <circle r={18} fill="transparent" />
                <circle r={on ? 7 : 5} fill={heat(s.score)} stroke={on ? '#fff' : '#050506'} strokeWidth={on ? 2 : 1.5} />
                {view.k > 3 ? <text x={9} y={4} fontSize={11} fill="#d1d1d6" style={{ fontWeight: 600 }}>{t}</text> : null}
              </g>
            );
          })}
          {label && sel ? (
            <g transform={'translate(' + label[0] + ' ' + (label[1] - 14) + ')'} pointerEvents="none">
              <text textAnchor="middle" fontSize={13} fill="#fff" stroke="#050506" strokeWidth={3} paintOrder="stroke" style={{ fontWeight: 700, letterSpacing: '-0.01em' }}>{tx(locale, sel.name)} · {scoreByCode[code].score}%</text>
            </g>
          ) : null}
        </svg>

        {hover ? (
          <div className="surface pointer-events-none absolute z-10 rounded-xl px-3 py-2 text-[13px]" style={{ left: Math.min(hover.x + 14, size.w - 200), top: Math.max(8, hover.y - 46) }}>
            <span className="font-semibold">{hover.label}</span>
            {hover.score !== undefined ? <span className="ml-2 font-semibold" style={{ color: heat(hover.score) }}>{hover.score}%</span> : null}
          </div>
        ) : null}

        {/* Search */}
        <div className="absolute left-3 top-3 z-20 w-[min(320px,calc(100%-88px))]">
          <label className="surface flex items-center gap-2 rounded-full px-4">
            <svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="#8e8e93" strokeWidth="2" /><path d="M13 13l5 5" stroke="#8e8e93" strokeWidth="2" strokeLinecap="round" /></svg>
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setFocusList(true); }}
              onFocus={() => setFocusList(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) pick(results[0].code); if (e.key === 'Escape') setQuery(''); }}
              placeholder={tx(locale, ui.globeSearch)}
              aria-label={tx(locale, ui.globeSearch)}
              className="h-11 w-full bg-transparent text-[15px] text-white outline-none placeholder:text-[#8e8e93]"
            />
          </label>
          {focusList && results.length ? (
            <ul className="surface mt-2 overflow-hidden rounded-2xl py-1" role="listbox">
              {results.map((c) => (
                <li key={c.code}>
                  <button type="button" onClick={() => pick(c.code)} className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[15px] hover:bg-white/[0.06]">
                    <span>{tx(locale, c.name)}</span>
                    <span className="font-semibold" style={{ color: heat(scoreByCode[c.code].score) }}>{scoreByCode[c.code].score}%</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Controls */}
        <div className="absolute right-3 top-3 z-20 flex flex-col gap-2">
          <div className="surface flex flex-col overflow-hidden rounded-2xl">
            <button type="button" onClick={() => zoomBy(1.6)} className="grid h-11 w-11 place-items-center text-xl text-white hover:bg-white/[0.06]" aria-label={tx(locale, ui.zoomIn)}>+</button>
            <span className="mx-2 h-px bg-white/10" />
            <button type="button" onClick={() => zoomBy(1 / 1.6)} className="grid h-11 w-11 place-items-center text-xl text-white hover:bg-white/[0.06]" aria-label={tx(locale, ui.zoomOut)}>−</button>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 z-20 flex gap-1 rounded-full surface p-1">
          <button type="button" onClick={() => flyTo(EUROPE_VIEW)} className="min-h-9 rounded-full px-3.5 text-[13px] font-medium text-white hover:bg-white/[0.08]">{tx(locale, ui.globeEurope)}</button>
          <button type="button" onClick={() => flyTo(WORLD_VIEW)} className="min-h-9 rounded-full px-3.5 text-[13px] font-medium text-white hover:bg-white/[0.08]">{tx(locale, ui.globeWorld)}</button>
        </div>
        {/* Legend */}
        <div className="pointer-events-none absolute bottom-4 left-4 z-10 hidden text-[11px] text-[#8e8e93] sm:block">
          <div className="h-1.5 w-40 rounded-full" style={{ background: 'linear-gradient(90deg,' + heat(40) + ',' + heat(50) + ',' + heat(60) + ',' + heat(72) + ')' }} />
          <div className="mt-1 flex w-40 justify-between"><span>40%</span><span>72%+</span></div>
          <div className="mt-1.5 flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm" style={{ background: NOT_COVERED, boxShadow: '0 0 0 1px rgba(255,255,255,0.15)' }} />{tx(locale, ui.notCovered)}</div>
        </div>
      </div>

      {/* Quick chips: small jurisdictions in one tap */}
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
        {quickJurisdictions.map((q) => (
          <button key={q} type="button" className="chip shrink-0" data-on={q === code} onClick={() => onSelect(q)}>
            {tx(locale, countries.find((c) => c.code === q)!.name)}
          </button>
        ))}
      </div>
    </div>
  );
}
