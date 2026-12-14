'use client';

import { centroids, countries, quickJurisdictions, scoreByCode, tinyJurisdictions, tx, ui, type Locale } from '@cryptoclarity/content';
import { landDots, worldFeatures, type WorldFeature } from '@cryptoclarity/content/globe';
import { geoBounds, geoCentroid, geoContains, geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { heat } from './score';

type View = { lon: number; lat: number; k: number };
export const EUROPE_VIEW: View = { lon: 12, lat: 40, k: 1.3 };
const WORLD_VIEW: View = { lon: 15, lat: 28, k: 0.92 };
const START_VIEW: View = { lon: -38, lat: 22, k: 0.9 };
const K_MIN = 0.75;
const K_MAX = 28;
const covered = new Set(countries.map((c) => c.code));
const BIG = new Set(['US', 'CA', 'AU']);
const RAD = Math.PI / 180;

function targetZoom(code: string, current: number) {
  if (tinyJurisdictions.includes(code)) return Math.max(current, code === 'MC' || code === 'LI' ? 16 : 9);
  if (BIG.has(code)) return 1.55;
  if (['NO', 'SE', 'FI', 'FR', 'ES', 'DE', 'PL', 'IT', 'RO', 'JP', 'GB', 'IS', 'AE'].includes(code)) return Math.max(2.6, Math.min(current, 4));
  return Math.max(4.2, Math.min(current, 6));
}
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const rgba = (rgb: string, a: number) => rgb.replace('rgb(', 'rgba(').replace(')', ', ' + a + ')');

type Prepared = { f: WorldFeature; code?: string; c: [number, number]; rad: number };

/**
 * The CryptoCompass globe. Canvas-rendered in the GitHub/Stripe style: dark sphere, orange halo,
 * evenly spaced dots for land we do not cover, solid score colours for jurisdictions we do.
 */
export default function Globe({ locale, code, onSelect, onUncovered, height = 560, inset = 0, chips = true }: { locale: Locale; code: string; onSelect: (code: string) => void; onUncovered?: (name: string) => void; height?: number; inset?: number; chips?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 0, h: height });
  const reduce = useRef(false);
  const [view, setView] = useState<View>(() => (prefersReduced() ? EUROPE_VIEW : START_VIEW));
  const viewRef = useRef(view);
  // Keep the ref and the state in step in one place, so event handlers never read a stale view.
  const setV = useCallback((v: View) => {
    viewRef.current = v;
    setView(v);
  }, []);
  const anim = useRef<number | null>(null);
  const drag = useRef({ pts: new Map<number, { x: number; y: number }>(), moved: 0, dist: 0, vx: 0, vy: 0, t: 0 });
  const [hover, setHover] = useState<{ id: string; label: string; score?: number; x: number; y: number } | null>(null);
  const [query, setQuery] = useState('');
  const [focusList, setFocusList] = useState(false);
  const font = useRef('system-ui');

  const prepared = useMemo<Prepared[]>(() => {
    return worldFeatures().map((f) => {
      const c = geoCentroid(f) as [number, number];
      const [[x0, y0], [x1, y1]] = geoBounds(f);
      const wraps = x1 < x0 || x1 - x0 > 180;
      const rad = wraps ? Math.PI : Math.max(geoDistance(c, [x0, y0]), geoDistance(c, [x1, y1]), geoDistance(c, [x0, y1]), geoDistance(c, [x1, y0])) + 0.02;
      return { f, code: f.code && covered.has(f.code) ? f.code : undefined, c, rad };
    });
  }, []);
  const dots = useMemo(() => {
    const groups = landDots().filter((g) => !g.code || !covered.has(g.code));
    const n = groups.reduce((s, g) => s + g.pts.length, 0);
    const all = new Float32Array(n);
    let o = 0;
    for (const g of groups) { all.set(g.pts, o); o += g.pts.length; }
    return all;
  }, []);
  const graticule = useMemo(() => geoGraticule10(), []);

  useEffect(() => {
    font.current = getComputedStyle(document.body).fontFamily || 'system-ui';
    reduce.current = prefersReduced();
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  // Wide stage: the planet rises from the bottom edge with its top limb and halo visible (GitHub).
  // Narrow stage: the whole sphere sits in the middle. k = 1.3 is the framed "Europe" shot.
  const stageW = size.w - inset;
  const wideStage = stageW > size.h * 1.2;
  const cx = stageW / 2;
  const cy = size.h * (wideStage ? 0.66 : 0.5);
  const r0 = Math.max(60, (wideStage ? cy - 30 : Math.min(0.44 * stageW, 0.44 * size.h)) / 1.3);
  const projection = useMemo(
    () => geoOrthographic().scale(r0 * view.k).translate([cx, cy]).rotate([-view.lon, -view.lat, 0]).clipAngle(90).precision(0.5),
    [r0, view, cx, cy],
  );
  const center = useMemo<[number, number]>(() => [view.lon, view.lat], [view]);
  const sel = countries.find((c) => c.code === code);

  // ---------- draw ----------
  useEffect(() => {
    const cv = canvas.current;
    if (!cv || !size.w) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round(size.w * dpr);
    const H = Math.round(size.h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    const R = r0 * view.k;
    const path = geoPath(projection, ctx);

    // halo
    const halo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.32);
    halo.addColorStop(0, 'rgba(247,147,26,0.26)');
    halo.addColorStop(0.18, 'rgba(247,147,26,0.12)');
    halo.addColorStop(0.5, 'rgba(247,120,40,0.035)');
    halo.addColorStop(1, 'rgba(247,147,26,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, size.w, size.h);

    // ocean sphere, lit from the upper left
    ctx.beginPath();
    path({ type: 'Sphere' });
    const ocean = ctx.createRadialGradient(cx - R * 0.38, cy - R * 0.45, R * 0.05, cx, cy, R * 1.05);
    ocean.addColorStop(0, '#1a1d26');
    ocean.addColorStop(0.55, '#0a0c11');
    ocean.addColorStop(1, '#020203');
    ctx.fillStyle = ocean;
    ctx.fill();

    ctx.beginPath();
    path(graticule);
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 0.6;
    ctx.stroke();

    // land we do not cover: faint fill when zoomed in, dots always
    const visible = prepared.filter((p) => geoDistance(center, p.c) < Math.PI / 2 + p.rad);
    if (view.k > 2.4) {
      ctx.beginPath();
      for (const p of visible) if (!p.code) path(p.f);
      ctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.06, (view.k - 2.4) * 0.02) + ')';
      ctx.fill();
    }
    const l0 = view.lon * RAD;
    const s0 = Math.sin(view.lat * RAD);
    const c0 = Math.cos(view.lat * RAD);
    const spacing = R * 1.2 * RAD;
    const dr = Math.max(0.65, Math.min(2.4, spacing * 0.2));
    const buckets: Path2D[] = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    for (let i = 0; i < dots.length; i += 2) {
      const lam = dots[i] * RAD;
      const phi = dots[i + 1] * RAD;
      const cphi = Math.cos(phi);
      const cosc = s0 * Math.sin(phi) + c0 * cphi * Math.cos(lam - l0);
      if (cosc <= 0.02) continue;
      const x = cx + R * cphi * Math.sin(lam - l0);
      const y = cy - R * (c0 * Math.sin(phi) - s0 * cphi * Math.cos(lam - l0));
      if (x < -4 || y < -4 || x > size.w + 4 || y > size.h + 4) continue;
      const b = cosc > 0.75 ? 3 : cosc > 0.5 ? 2 : cosc > 0.25 ? 1 : 0;
      buckets[b].moveTo(x + dr, y);
      buckets[b].arc(x, y, dr, 0, Math.PI * 2);
    }
    [0.1, 0.18, 0.26, 0.34].forEach((a, b) => {
      ctx.fillStyle = 'rgba(214,220,235,' + a + ')';
      ctx.fill(buckets[b]);
    });

    // scored jurisdictions
    ctx.lineJoin = 'round';
    for (const p of visible) {
      if (!p.code) continue;
      ctx.beginPath();
      path(p.f);
      ctx.fillStyle = rgba(heat(scoreByCode[p.code].score), p.code === code ? 1 : 0.88);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.55)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }

    // limb shading for depth + soft specular
    ctx.beginPath();
    path({ type: 'Sphere' });
    const limb = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.35, cx, cy, R);
    limb.addColorStop(0, 'rgba(0,0,0,0)');
    limb.addColorStop(0.75, 'rgba(0,0,0,0.12)');
    limb.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = limb;
    ctx.fill();
    const spec = ctx.createRadialGradient(cx - R * 0.42, cy - R * 0.5, 0, cx - R * 0.42, cy - R * 0.5, R * 0.9);
    spec.addColorStop(0, 'rgba(255,255,255,0.07)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,196,130,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // hover + selection
    const hov = hover && hover.id !== code ? visible.find((p) => p.code === hover.id) : undefined;
    if (hov) {
      ctx.beginPath();
      path(hov.f);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    const selected = visible.find((p) => p.code === code);
    if (selected) {
      ctx.save();
      ctx.beginPath();
      path(selected.f);
      ctx.shadowColor = heat(scoreByCode[code].score);
      ctx.shadowBlur = 18;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    }

    // pins for tiny jurisdictions
    for (const t of tinyJurisdictions) {
      if (geoDistance(center, centroids[t]) > Math.PI / 2 - 0.02) continue;
      const xy = projection(centroids[t]);
      if (!xy) continue;
      const on = t === code;
      ctx.beginPath();
      ctx.arc(xy[0], xy[1], on ? 6.5 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = heat(scoreByCode[t].score);
      ctx.fill();
      ctx.lineWidth = on ? 2 : 1.5;
      ctx.strokeStyle = on ? '#fff' : '#000';
      ctx.stroke();
      if (view.k > 3) {
        ctx.font = '600 11px ' + font.current;
        ctx.fillStyle = 'rgba(235,235,240,0.9)';
        ctx.fillText(t, xy[0] + 9, xy[1] + 4);
      }
    }

    // label for the selection
    const c = centroids[code];
    if (sel && c && geoDistance(center, c) < Math.PI / 2 - 0.05) {
      const xy = projection(c);
      if (xy) {
        const text = tx(locale, sel.name) + '  ' + scoreByCode[code].score + '%';
        ctx.font = '600 13px ' + font.current;
        const tw = ctx.measureText(text).width;
        const x = xy[0] - tw / 2 - 10;
        const y = xy[1] - (tinyJurisdictions.includes(code) ? 36 : 30);
        ctx.fillStyle = 'rgba(18,18,20,0.82)';
        ctx.beginPath();
        ctx.roundRect(x, y, tw + 20, 24, 12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.fillText(tx(locale, sel.name), x + 10, y + 16.5);
        const nw = ctx.measureText(tx(locale, sel.name) + '  ').width;
        ctx.fillStyle = heat(scoreByCode[code].score);
        ctx.fillText(scoreByCode[code].score + '%', x + 10 + nw, y + 16.5);
      }
    }
  }, [size, view, projection, prepared, dots, graticule, center, code, hover, sel, locale, r0, cx, cy]);

  // ---------- motion ----------
  const stop = () => {
    if (anim.current) cancelAnimationFrame(anim.current);
    anim.current = null;
  };
  const flyTo = useCallback((to: View, ms = 1000) => {
    stop();
    const from = viewRef.current;
    if (reduce.current) {
      setV(to);
      return;
    }
    const interp = geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
    const dist = geoDistance([from.lon, from.lat], [to.lon, to.lat]);
    const lift = Math.min(0.6, dist / Math.PI);
    const t0 = performance.now();
    const dur = ms + dist * 260;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = ease(t);
      const [lon, lat] = interp(e);
      const logk = Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e - lift * Math.sin(Math.PI * e) * Math.max(0, Math.log(Math.max(from.k, to.k)));
      setV({ lon, lat, k: Math.exp(logk) });
      if (t < 1) anim.current = requestAnimationFrame(step);
      else anim.current = null;
    };
    anim.current = requestAnimationFrame(step);
  }, [setV]);
  useEffect(() => stop, []);

  // Opening shot: glide in from the Atlantic to Europe (or to a deep-linked country).
  const first = useRef(true);
  useEffect(() => {
    const c = centroids[code];
    if (first.current) {
      first.current = false;
      if (code === 'BE' && !window.location.search.includes('c=')) {
        flyTo(EUROPE_VIEW, 1500);
        return;
      }
    }
    if (c) flyTo({ lon: c[0], lat: c[1], k: targetZoom(code, Math.max(viewRef.current.k, 1)) });
  }, [code, flyTo]);

  const zoomBy = (factor: number) => flyTo({ ...viewRef.current, k: Math.max(K_MIN, Math.min(K_MAX, viewRef.current.k * factor)) }, 380);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && Math.abs(e.deltaY) < 1) return;
      e.preventDefault();
      stop();
      const v = viewRef.current;
      setV({ ...v, k: Math.max(K_MIN, Math.min(K_MAX, v.k * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)))) });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [setV]);

  const hitTest = useCallback((x: number, y: number): { code?: string; name: string } | null => {
    for (const t of tinyJurisdictions) {
      if (geoDistance(center, centroids[t]) > Math.PI / 2 - 0.02) continue;
      const p = projection(centroids[t]);
      if (p && Math.hypot(p[0] - x, p[1] - y) < 20) return { code: t, name: t };
    }
    const ll = projection.invert?.([x, y]);
    if (!ll || Number.isNaN(ll[0]) || geoDistance(center, ll) > Math.PI / 2) return null;
    const hits = prepared.filter((p) => geoDistance(ll, p.c) < p.rad + 0.01 && geoContains(p.f, ll));
    const hit = hits.find((h) => h.code) ?? hits[0];
    return hit ? { code: hit.code, name: hit.f.properties.n } : null;
  }, [center, projection, prepared]);

  const onPointerDown = (e: React.PointerEvent) => {
    stop();
    const d = drag.current;
    d.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    d.moved = 0;
    d.vx = 0;
    d.vy = 0;
    d.t = performance.now();
    setHover(null);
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
        if (d.dist > 0) setV({ ...v, k: Math.max(K_MIN, Math.min(K_MAX, v.k * (dist / d.dist))) });
        d.dist = dist;
        return;
      }
      const sens = 180 / (Math.PI * r0 * v.k);
      const now = performance.now();
      const dt = Math.max(1, now - d.t);
      d.t = now;
      d.vx = 0.6 * d.vx + 0.4 * ((dx * sens) / dt);
      d.vy = 0.6 * d.vy + 0.4 * ((dy * sens) / dt);
      setV({ ...v, lon: v.lon - dx * sens, lat: Math.max(-80, Math.min(80, v.lat + dy * sens)) });
    };
    const up = (ev: PointerEvent) => {
      d.pts.delete(ev.pointerId);
      if (d.pts.size > 0) return;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (d.moved <= 8 && ev.type === 'pointerup') {
        const box = wrap.current!.getBoundingClientRect();
        const hit = hitTest(ev.clientX - box.left, ev.clientY - box.top);
        if (hit?.code) onSelect(hit.code);
        else if (hit) onUncovered?.(hit.name);
        return;
      }
      if (!reduce.current && d.moved > 8 && performance.now() - d.t < 90) {
        let vx = d.vx * 16;
        let vy = d.vy * 16;
        const step = () => {
          vx *= 0.94;
          vy *= 0.94;
          const v = viewRef.current;
          setV({ ...v, lon: v.lon - vx, lat: Math.max(-80, Math.min(80, v.lat + vy)) });
          if (Math.abs(vx) + Math.abs(vy) > 0.015) anim.current = requestAnimationFrame(step);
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

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || drag.current.pts.size || anim.current) return;
    const box = wrap.current!.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const hit = hitTest(x, y);
    if (!hit) {
      if (hover) setHover(null);
      return;
    }
    const id = hit.code ?? 'x:' + hit.name;
    const label = hit.code ? tx(locale, countries.find((c) => c.code === hit.code)!.name) : hit.name + ' · ' + tx(locale, ui.notCovered);
    setHover({ id, label, score: hit.code ? scoreByCode[hit.code].score : undefined, x, y });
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
  const atEurope = Math.abs(view.k - EUROPE_VIEW.k) < 0.6 && geoDistance(center, [EUROPE_VIEW.lon, EUROPE_VIEW.lat]) < 0.35;
  const atWorld = view.k < 1.2;

  return (
    <div className="relative">
      <div ref={wrap} className="relative w-full overflow-hidden" style={{ height }}>
        <div className="fade-edges absolute inset-0">
        <canvas
          ref={canvas}
          className="globe-svg absolute inset-0 h-full w-full"
          style={{ cursor: hover ? 'pointer' : undefined }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerLeave={() => setHover(null)}
          tabIndex={0}
          onKeyDown={(e) => {
            const v = viewRef.current;
            const step = 10 / v.k;
            const map: Record<string, View> = {
              ArrowLeft: { ...v, lon: v.lon - step },
              ArrowRight: { ...v, lon: v.lon + step },
              ArrowUp: { ...v, lat: Math.min(80, v.lat + step) },
              ArrowDown: { ...v, lat: Math.max(-80, v.lat - step) },
              '+': { ...v, k: Math.min(K_MAX, v.k * 1.4) },
              '=': { ...v, k: Math.min(K_MAX, v.k * 1.4) },
              '-': { ...v, k: Math.max(K_MIN, v.k / 1.4) },
            };
            const next = map[e.key];
            if (!next) return;
            e.preventDefault();
            flyTo(next, 260);
          }}
          role="img"
          aria-label={tx(locale, ui.mapTitle) + (sel ? ': ' + tx(locale, sel.name) + ' ' + scoreByCode[code].score + '%' : '')}
        />
        </div>

        {hover ? (
          <div className="surface pointer-events-none absolute z-10 rounded-full px-3.5 py-1.5 text-[13px]" style={{ left: Math.min(hover.x + 14, size.w - 220), top: Math.max(8, hover.y - 42) }}>
            <span className="font-medium">{hover.label}</span>
            {hover.score !== undefined ? <span className="ml-2 font-semibold tabular-nums" style={{ color: heat(hover.score) }}>{hover.score}%</span> : null}
          </div>
        ) : null}

        <div className="absolute left-3 top-3 z-20 w-[min(300px,calc(100%-76px))] sm:left-5 sm:top-5">
          <label className="surface flex items-center gap-2.5 rounded-full px-4">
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
                    <span className="font-semibold tabular-nums" style={{ color: heat(scoreByCode[c.code].score) }}>{scoreByCode[c.code].score}%</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="surface absolute right-3 top-3 z-20 flex flex-col overflow-hidden rounded-full sm:right-5 sm:top-5" style={{ right: inset ? inset + 20 : undefined }}>
          <button type="button" onClick={() => zoomBy(1.6)} className="grid h-11 w-11 place-items-center text-xl text-white hover:bg-white/[0.06]" aria-label={tx(locale, ui.zoomIn)}>+</button>
          <span className="mx-3 h-px bg-white/10" />
          <button type="button" onClick={() => zoomBy(1 / 1.6)} className="grid h-11 w-11 place-items-center text-xl text-white hover:bg-white/[0.06]" aria-label={tx(locale, ui.zoomOut)}>−</button>
        </div>

        <div className="surface absolute bottom-4 z-20 flex -translate-x-1/2 gap-1 rounded-full p-1" style={{ left: cx }}>
          {([[ui.globeEurope, EUROPE_VIEW, atEurope], [ui.globeWorld, WORLD_VIEW, atWorld]] as const).map(([label, v, on], i) => (
            <button key={i} type="button" onClick={() => flyTo(v, 1100)} aria-pressed={on} className={'min-h-9 rounded-full px-4 text-[13px] font-medium transition-colors ' + (on ? 'bg-white text-black' : 'text-white hover:bg-white/[0.08]')}>{tx(locale, label)}</button>
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-5 left-5 z-10 hidden text-[11px] text-[#8e8e93] md:block">
          <div className="h-1 w-36 rounded-full" style={{ background: 'linear-gradient(90deg,' + heat(40) + ',' + heat(50) + ',' + heat(60) + ',' + heat(72) + ')' }} />
          <div className="mt-1.5 flex w-36 justify-between tabular-nums"><span>40%</span><span>72%+</span></div>
          <div className="mt-2 flex items-center gap-1.5"><span className="flex gap-[2px]"><i className="h-[3px] w-[3px] rounded-full bg-white/40" /><i className="h-[3px] w-[3px] rounded-full bg-white/40" /><i className="h-[3px] w-[3px] rounded-full bg-white/40" /></span>{tx(locale, ui.notCovered)}</div>
        </div>
      </div>

      {chips ? (
        <div className="no-scrollbar mt-4 flex justify-start gap-2 overflow-x-auto px-4 pb-1 sm:justify-center">
          {quickJurisdictions.map((q) => (
            <button key={q} type="button" className="chip shrink-0" data-on={q === code} onClick={() => onSelect(q)}>
              {tx(locale, countries.find((c) => c.code === q)!.name)}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
