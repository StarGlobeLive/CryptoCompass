'use client';

import { countries, europeMap, scoreByCode, scoreCopy, tx, ui, type Locale } from '@cryptoclarity/content';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { heat } from './score';

type View = { x: number; y: number; w: number };
const MAP_W = 1000;
const MAP_H = 700;
const MIN_W = 14;
const SMALL = ['LU', 'MT', 'CY', 'MC', 'LI'];
const QUICK = ['BE', 'NL', 'LU', 'MT', 'CY', 'MC', 'LI', 'CH'];

/** Mainland frames for countries whose paths include far-away territories (overseas, Svalbard, Atlantic islands). */
const FRAME: Record<string, { x: number; y: number; w: number; h: number }> = {
  FR: { x: 516, y: 350, w: 52, h: 52 },
  NL: { x: 540, y: 336, w: 15, h: 14 },
  NO: { x: 535, y: 200, w: 105, h: 105 },
  ES: { x: 500, y: 398, w: 46, h: 40 },
  PT: { x: 496, y: 404, w: 16, h: 32 },
};

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function EuropeMap({ locale, code, onSelect }: { locale: Locale; code: string; onSelect: (code: string) => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const [aspect, setAspect] = useState(1.5);
  const [px, setPx] = useState(1000);
  const [view, setView] = useState<View>({ x: 300, y: 120, w: 560 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const anim = useRef<number | null>(null);
  const reduce = useRef(false);
  const [hover, setHover] = useState<{ code: string; x: number; y: number } | null>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [bboxes, setBboxes] = useState<Record<string, { x: number; y: number; w: number; h: number }>>({});
  const drag = useRef<{ pointers: Map<number, { x: number; y: number }>; moved: number; lastDist: number; lastTap: number; lastTapX: number; lastTapY: number }>({ pointers: new Map(), moved: 0, lastDist: 0, lastTap: 0, lastTapX: 0, lastTapY: 0 });

  const h = view.w / aspect;
  const zoom = MAP_W / view.w;

  // Measure container, compute bboxes once.
  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setAspect(el.clientWidth / Math.max(1, el.clientHeight));
      setPx(el.clientWidth);
    });
    ro.observe(el);
    const next: Record<string, { x: number; y: number; w: number; h: number }> = {};
    for (const [id, node] of Object.entries(pathRefs.current)) {
      if (!node) continue;
      const b = node.getBBox();
      next[id] = FRAME[id] ?? { x: b.x, y: b.y, w: b.width, h: b.height };
    }
    setBboxes(next);
    return () => ro.disconnect();
  }, []);

  const clamp = useCallback(
    (v: View): View => {
      const w = Math.max(MIN_W, Math.min(MAP_W * 1.1, v.w));
      const hh = w / aspect;
      const x = Math.max(-w * 0.4, Math.min(MAP_W - w * 0.6, v.x));
      const y = Math.max(-hh * 0.4, Math.min(MAP_H - hh * 0.6, v.y));
      return { x, y, w };
    },
    [aspect],
  );

  const homeView = useCallback((): View => {
    // Focus area of the 32 jurisdictions (Iceland to Cyprus).
    const fx = 392;
    const fy = 182;
    const fw = 282;
    const fh = 306;
    const w = Math.max(fw, fh * aspect);
    return { x: fx + fw / 2 - w / 2, y: fy + fh / 2 - w / aspect / 2, w };
  }, [aspect]);

  const animateTo = useCallback(
    (target: View, ms = 650) => {
      const goal = clamp(target);
      if (anim.current) cancelAnimationFrame(anim.current);
      if (reduce.current) {
        setView(goal);
        return;
      }
      const from = viewRef.current;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / ms);
        const k = ease(t);
        setView({ x: from.x + (goal.x - from.x) * k, y: from.y + (goal.y - from.y) * k, w: from.w + (goal.w - from.w) * k });
        if (t < 1) anim.current = requestAnimationFrame(step);
      };
      anim.current = requestAnimationFrame(step);
    },
    [clamp],
  );

  const zoomAt = useCallback(
    (factor: number, cx?: number, cy?: number, animate = false) => {
      const v = viewRef.current;
      const hh = v.w / aspect;
      const px0 = cx ?? v.x + v.w / 2;
      const py0 = cy ?? v.y + hh / 2;
      const w = Math.max(MIN_W, Math.min(MAP_W * 1.1, v.w / factor));
      const k = w / v.w;
      const next = { x: px0 - (px0 - v.x) * k, y: py0 - (py0 - v.y) * k, w };
      if (animate) animateTo(next, 320);
      else setView(clamp(next));
    },
    [animateTo, aspect, clamp],
  );

  const focusCountry = useCallback(
    (id: string) => {
      const b = bboxes[id];
      const marker = europeMap.markers.find((m) => m.id === id);
      let cx: number;
      let cy: number;
      let span: number;
      if (b && b.w > 6) {
        cx = b.x + b.w / 2;
        cy = b.y + b.h / 2;
        span = Math.max(b.w * 4, b.h * 4 * aspect, 70);
      } else if (marker) {
        cx = marker.x;
        cy = marker.y;
        span = 46;
      } else return;
      animateTo({ x: cx - span / 2, y: cy - span / aspect / 2, w: span });
    },
    [animateTo, aspect, bboxes],
  );

  // Initial view + deep link (?c=BE).
  const booted = useRef(false);
  useEffect(() => {
    if (booted.current || !Object.keys(bboxes).length) return;
    booted.current = true;
    setView(clamp(homeView()));
    const param = new URLSearchParams(window.location.search).get('c')?.toUpperCase();
    if (param && countries.some((c) => c.code === param)) {
      onSelect(param);
      setTimeout(() => focusCountry(param), 60);
    }
  }, [bboxes, clamp, focusCountry, homeView, onSelect]);

  const select = useCallback(
    (id: string, zoomIn = true) => {
      onSelect(id);
      if (zoomIn) focusCountry(id);
    },
    [focusCountry, onSelect],
  );

  // Wheel zoom (non-passive).
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = toSvg(e.clientX, e.clientY);
      zoomAt(Math.exp(-e.deltaY * 0.0022), p.x, p.y);
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  });

  function toSvg(clientX: number, clientY: number) {
    const svg = svgRef.current!;
    const rect = svg.getBoundingClientRect();
    const v = viewRef.current;
    return { x: v.x + ((clientX - rect.left) / rect.width) * v.w, y: v.y + ((clientY - rect.top) / rect.height) * (v.w / aspect) };
  }

  function onPointerDown(e: React.PointerEvent<SVGSVGElement>) {
    if (anim.current) cancelAnimationFrame(anim.current);
    const d = drag.current;
    d.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (d.pointers.size === 1) d.moved = 0;
    if (d.pointers.size === 2) {
      const [a, b] = [...d.pointers.values()];
      d.lastDist = Math.hypot(a.x - b.x, a.y - b.y);
    }
  }

  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    const d = drag.current;
    const prev = d.pointers.get(e.pointerId);
    if (!prev) {
      return;
    }
    const rect = svgRef.current!.getBoundingClientRect();
    const scale = viewRef.current.w / rect.width;
    if (d.pointers.size === 1) {
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      d.moved += Math.abs(dx) + Math.abs(dy);
      if (d.moved > 6) {
        if (!svgRef.current!.hasPointerCapture(e.pointerId)) svgRef.current!.setPointerCapture(e.pointerId);
        setView((v) => clamp({ x: v.x - dx * scale, y: v.y - dy * scale, w: v.w }));
        setHover(null);
      }
    } else if (d.pointers.size === 2) {
      d.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = [...d.pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = toSvg((a.x + b.x) / 2, (a.y + b.y) / 2);
      if (d.lastDist > 0) zoomAt(dist / d.lastDist, mid.x, mid.y);
      d.lastDist = dist;
      d.moved = 99;
      return;
    }
    d.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  }

  function onPointerUp(e: React.PointerEvent<SVGSVGElement>) {
    const d = drag.current;
    d.pointers.delete(e.pointerId);
    if (svgRef.current?.hasPointerCapture(e.pointerId)) svgRef.current.releasePointerCapture(e.pointerId);
    if (e.pointerType === 'touch' && d.moved < 6) {
      const now = performance.now();
      if (now - d.lastTap < 320 && Math.hypot(e.clientX - d.lastTapX, e.clientY - d.lastTapY) < 30) {
        const p = toSvg(e.clientX, e.clientY);
        zoomAt(2, p.x, p.y, true);
        d.lastTap = 0;
        d.moved = 99;
      } else {
        d.lastTap = now;
        d.lastTapX = e.clientX;
        d.lastTapY = e.clientY;
      }
    }
  }

  function onKey(e: React.KeyboardEvent) {
    const v = viewRef.current;
    const step = v.w * 0.12;
    const map: Record<string, () => void> = {
      '+': () => zoomAt(1.5, undefined, undefined, true),
      '=': () => zoomAt(1.5, undefined, undefined, true),
      '-': () => zoomAt(1 / 1.5, undefined, undefined, true),
      _: () => zoomAt(1 / 1.5, undefined, undefined, true),
      '0': () => animateTo(homeView()),
      ArrowLeft: () => animateTo({ ...v, x: v.x - step }, 200),
      ArrowRight: () => animateTo({ ...v, x: v.x + step }, 200),
      ArrowUp: () => animateTo({ ...v, y: v.y - step }, 200),
      ArrowDown: () => animateTo({ ...v, y: v.y + step }, 200),
    };
    if (map[e.key] && (e.target === e.currentTarget || !e.key.startsWith('Arrow'))) {
      e.preventDefault();
      map[e.key]();
    }
  }

  const clickCountry = (id: string) => () => {
    if (drag.current.moved > 6) return;
    select(id, true);
  };

  const sorted = useMemo(() => [...countries].sort((a, b) => tx(locale, a.name).localeCompare(tx(locale, b.name), locale)), [locale]);
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((c) => tx(locale, c.name).toLowerCase().includes(q) || c.code.toLowerCase() === q || c.name.en.toLowerCase().includes(q));
  }, [locale, query, sorted]);

  function pick(id: string) {
    select(id, true);
    setQuery('');
    setOpen(false);
  }

  const unit = view.w / Math.max(1, px); // svg units per CSS pixel
  const focusEntries = Object.entries(europeMap.focus).sort(([a], [b]) => Number(SMALL.includes(a)) - Number(SMALL.includes(b)));
  const hovered = hover ? countries.find((c) => c.code === hover.code) : null;

  return (
    <div className="panel hud overflow-hidden rounded-[28px]">
      <div className="flex flex-wrap items-center gap-3 border-b border-[rgba(247,147,26,0.14)] p-3 sm:p-4">
        <div className="relative w-full sm:w-80">
          <input
            role="combobox"
            aria-expanded={open}
            aria-controls="country-listbox"
            aria-activedescendant={open && matches[active] ? `opt-${matches[active].code}` : undefined}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActive(0);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setOpen(true);
                setActive((a) => Math.min(matches.length - 1, a + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              } else if (e.key === 'Enter' && matches[active]) {
                e.preventDefault();
                pick(matches[active].code);
              } else if (e.key === 'Escape') setOpen(false);
            }}
            placeholder={tx(locale, ui.countrySearch)}
            aria-label={tx(locale, ui.countrySearch)}
            className="mono h-12 w-full rounded-full border border-[rgba(94,242,230,0.35)] bg-[rgba(4,3,3,0.7)] pl-11 pr-4 text-sm text-[#f6f1e8] outline-none placeholder:text-[#7d766c] focus:border-[#5ef2e6]"
          />
          <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="#5ef2e6" strokeWidth="2" /><path d="m20 20-4-4" stroke="#5ef2e6" strokeWidth="2" /></svg>
          {open ? (
            <ul id="country-listbox" role="listbox" className="panel absolute left-0 right-0 top-14 z-30 max-h-80 overflow-auto rounded-2xl p-1.5">
              {matches.map((c, i) => (
                <li
                  key={c.code}
                  id={`opt-${c.code}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(c.code);
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm ${i === active ? 'bg-[rgba(247,147,26,0.16)] text-white' : 'text-[#d9d1c5]'}`}
                >
                  <span><span className="mono mr-2 text-[11px] text-[#5ef2e6]">{c.code}</span>{tx(locale, c.name)}</span>
                  <span className="mono text-xs" style={{ color: heat(scoreByCode[c.code].score) }}>{scoreByCode[c.code].score}%</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK.map((id) => (
            <button key={id} type="button" className="chip !min-h-9 !px-3" data-on={id === code} onClick={() => select(id)} aria-label={tx(locale, countries.find((c) => c.code === id)!.name)}>
              {id}
            </button>
          ))}
        </div>
      </div>

      <div ref={wrapRef} className="relative h-[62vh] min-h-[420px] w-full sm:h-[70vh] sm:max-h-[780px]" style={{ background: 'radial-gradient(ellipse at 55% 45%, rgba(247,147,26,0.08), transparent 65%)' }}>
        <svg
          ref={svgRef}
          viewBox={`${view.x} ${view.y} ${view.w} ${h}`}
          preserveAspectRatio="none"
          className="map-svg absolute inset-0 h-full w-full"
          role="application"
          aria-roledescription="map"
          aria-label={`${tx(locale, ui.mapTitle)}. ${tx(locale, ui.mapKeys)}`}
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={() => setHover(null)}
          onDoubleClick={(e) => {
            const p = toSvg(e.clientX, e.clientY);
            zoomAt(2, p.x, p.y, true);
          }}
        >
          <defs>
            <filter id="map-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation={2.5 * unit} result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <pattern id="hatch" width={6 * unit} height={6 * unit} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={2 * unit} height={6 * unit} fill="rgba(0,0,0,0.45)" />
            </pattern>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="rgba(94,242,230,0.06)" strokeWidth={0.5} />
            </pattern>
          </defs>
          <rect x={-500} y={-500} width={2000} height={1700} fill="url(#grid)" />
          {europeMap.context.map((shape) => (
            <path key={shape.id} d={shape.d} className="map-context" />
          ))}
          {/* Enlarged hit areas (under the fills, so they only extend into the sea). */}
          {focusEntries.map(([id, d]) => (
            <path key={`hit-${id}`} d={d} className="map-hit" onClick={clickCountry(id)} />
          ))}
          {focusEntries.map(([id, d]) => {
            const item = countries.find((c) => c.code === id);
            if (!item) return null;
            const s = scoreByCode[id];
            return (
              <g key={id}>
                <path
                  ref={(node) => {
                    pathRefs.current[id] = node;
                  }}
                  d={d}
                  className="map-land"
                  fill={heat(s.score)}
                  data-active={id === code}
                  tabIndex={0}
                  role="button"
                  aria-label={`${tx(locale, item.name)}: ${s.score}%`}
                  onClick={clickCountry(id)}
                  onPointerEnter={(e) => setHover({ code: id, x: e.clientX, y: e.clientY })}
                  onPointerMove={(e) => e.pointerType === 'mouse' && setHover({ code: id, x: e.clientX, y: e.clientY })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      select(id);
                    }
                  }}
                />
                {s.level === 'low' ? <path d={d} fill="url(#hatch)" pointerEvents="none" /> : null}
              </g>
            );
          })}
          {zoom > 1.6
            ? Object.entries(bboxes)
                .filter(([id, b]) => !SMALL.includes(id) && b.w / unit > 34)
                .map(([id, b]) => (
                  <text key={`l-${id}`} x={b.x + b.w / 2} y={b.y + b.h / 2} textAnchor="middle" dominantBaseline="middle" pointerEvents="none" fill="#0a0603" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 11 * unit }}>
                    {id} {scoreByCode[id]?.score}
                  </text>
                ))
            : null}
          {europeMap.markers
            .filter((m) => SMALL.includes(m.id))
            .map((m) => {
              const on = m.id === code;
              const s = scoreByCode[m.id];
              return (
                <g key={m.id} transform={`translate(${m.x} ${m.y})`} className="cursor-pointer" onClick={clickCountry(m.id)} role="button" tabIndex={0} aria-label={`${tx(locale, countries.find((c) => c.code === m.id)!.name)}: ${s.score}%`} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), select(m.id))}>
                  <circle r={18 * unit} fill="transparent" />
                  <circle r={9 * unit} fill="none" stroke={on ? '#fff' : '#5ef2e6'} strokeOpacity={0.5} strokeWidth={1 * unit}>
                    <animate attributeName="r" values={`${7 * unit};${14 * unit};${7 * unit}`} dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values="0.7;0;0.7" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <circle r={6 * unit} fill={on ? '#fff' : heat(s.score)} stroke={on ? '#f7931a' : '#0a0603'} strokeWidth={2 * unit} />
                  <text x={10 * unit} y={4 * unit} fill={on ? '#fff' : '#5ef2e6'} style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 11 * unit }}>
                    {m.id}
                  </text>
                </g>
              );
            })}
        </svg>

        {hover && hovered ? (
          <div className="panel pointer-events-none fixed z-50 rounded-xl px-3 py-2 text-sm" style={{ left: hover.x + 14, top: hover.y + 14 }}>
            <p className="font-semibold">{tx(locale, hovered.name)}</p>
            <p className="mono text-xs text-[#f7931a]">{scoreByCode[hovered.code].score}% · {tx(locale, scoreCopy.levels[scoreByCode[hovered.code].level])}</p>
          </div>
        ) : null}

        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          {[
            ['+', ui.mapZoomIn, () => zoomAt(1.6, undefined, undefined, true)],
            ['−', ui.mapZoomOut, () => zoomAt(1 / 1.6, undefined, undefined, true)],
            ['reset', ui.mapReset, () => animateTo(homeView())],
          ].map(([glyph, label, fn]) => (
            <button key={glyph as string} type="button" onClick={fn as () => void} aria-label={tx(locale, label as typeof ui.mapReset)} title={tx(locale, label as typeof ui.mapReset)} className="mono grid h-11 w-11 place-items-center rounded-xl border border-[rgba(94,242,230,0.35)] bg-[rgba(4,3,3,0.75)] text-lg text-[#5ef2e6] backdrop-blur hover:border-[#5ef2e6] hover:text-white">
              {glyph === 'reset' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="currentColor" strokeWidth="1.8" /></svg>
              ) : (
                (glyph as string)
              )}
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-3">
          <div className="panel rounded-xl px-3 py-2">
            <p className="kicker !text-[10px]">{tx(locale, scoreCopy.title)}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="mono text-[10px] text-[#a9a297]">{tx(locale, scoreCopy.legendLow)}</span>
              <span className="h-2 w-28 rounded-full sm:w-40" style={{ background: `linear-gradient(90deg, ${heat(42)}, ${heat(54)}, ${heat(66)}, ${heat(78)})` }} />
              <span className="mono text-[10px] text-[#a9a297]">{tx(locale, scoreCopy.legendHigh)}</span>
            </div>
            <p className="mono mt-1 flex items-center gap-1.5 text-[10px] text-[#a9a297]">
              <span className="inline-block h-2.5 w-4 rounded-sm" style={{ background: `repeating-linear-gradient(45deg, ${heat(60)} 0 3px, #2a1608 3px 5px)` }} />
              {tx(locale, scoreCopy.confidence)} {tx(locale, scoreCopy.levels.low).toLowerCase()}
            </p>
          </div>
          <p className="mono hidden rounded-lg bg-[rgba(4,3,3,0.7)] px-2 py-1 text-[10px] text-[#7d766c] sm:block">
            ×{zoom.toFixed(1)} · {tx(locale, ui.mapKeys)}
          </p>
        </div>
      </div>
    </div>
  );
}
