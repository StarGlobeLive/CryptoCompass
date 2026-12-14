import { centroids, countries, quickJurisdictions, scoreByCode, tinyJurisdictions, tx, ui } from '@cryptoclarity/content';
import { landDots, worldFeatures, type WorldFeature } from '@cryptoclarity/content/globe';
import { geoBounds, geoCentroid, geoContains, geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS, useSharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, G, Path, RadialGradient, Stop, Text as SvgText } from 'react-native-svg';
import { useAppState } from './state';
import { colors, fonts, heat } from './ui-tokens';

type View3 = { lon: number; lat: number; k: number };
export const EUROPE: View3 = { lon: 12, lat: 41, k: 1.3 };
const START: View3 = { lon: -40, lat: 20, k: 0.85 };
const RAD = Math.PI / 180;
const WORLD: View3 = { lon: 15, lat: 28, k: 0.92 };
const K_MIN = 0.8;
const K_MAX = 26;
const covered = new Set(countries.map((c) => c.code));
const BIG = new Set(['US', 'CA', 'AU']);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function targetZoom(code: string, k: number) {
  if (tinyJurisdictions.includes(code)) return Math.max(k, code === 'MC' || code === 'LI' ? 16 : 9);
  if (BIG.has(code)) return 1.5;
  if (['NO', 'SE', 'FI', 'FR', 'ES', 'DE', 'PL', 'IT', 'RO', 'JP', 'GB', 'IS', 'AE'].includes(code)) return Math.max(2.5, Math.min(k, 4));
  return Math.max(4, Math.min(k, 6));
}

type Prepared = { f: WorldFeature; code?: string; c: [number, number]; rad: number };

/** Interactive score globe: drag to turn, pinch to zoom, tap to select. Opens centred on Europe. */
export function Globe({ width, code, onSelect, onUncovered }: { width: number; code: string; onSelect: (code: string) => void; onUncovered?: (name: string) => void }) {
  const { locale } = useAppState();
  const height = Math.round(Math.min(width * 1.02, 500));
  const [view, setView] = useState<View3>(START);
  const viewRef = useRef(view);
  viewRef.current = view;
  const raf = useRef<number | null>(null);
  const [query, setQuery] = useState('');

  const prepared = useMemo<Prepared[]>(() =>
    worldFeatures().map((f) => {
      const c = geoCentroid(f) as [number, number];
      const [[x0, y0], [x1, y1]] = geoBounds(f);
      const wraps = x1 < x0 || x1 - x0 > 180;
      const rad = wraps ? Math.PI : Math.max(geoDistance(c, [x0, y0]), geoDistance(c, [x1, y1]), geoDistance(c, [x0, y1]), geoDistance(c, [x1, y0])) + 0.02;
      return { f, code: f.code && covered.has(f.code) ? f.code : undefined, c, rad };
    }), []);
  const graticule = useMemo(() => geoGraticule10(), []);
  const dots = useMemo(() => {
    const groups = landDots().filter((g) => !g.code || !covered.has(g.code));
    const all: number[] = [];
    for (const g of groups) for (let i = 0; i < g.pts.length; i++) all.push(g.pts[i] * RAD);
    return all;
  }, []);

  // k = 1.3 is the framed Europe shot with the whole sphere and its halo visible.
  const r0 = (Math.min(width, height) * 0.44) / 1.3;
  const projection = useMemo(() => geoOrthographic().scale(r0 * view.k).translate([width / 2, height / 2]).rotate([-view.lon, -view.lat, 0]).clipAngle(90).precision(0.8), [r0, view, width, height]);
  const path = useMemo(() => geoPath(projection), [projection]);
  const center: [number, number] = [view.lon, view.lat];

  const stop = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
  };
  const flyTo = useCallback((to: View3, ms = 900) => {
    stop();
    const from = viewRef.current;
    const interp = geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
    const dist = geoDistance([from.lon, from.lat], [to.lon, to.lat]);
    const lift = Math.min(0.6, dist / Math.PI);
    const t0 = Date.now();
    const dur = ms + dist * 240;
    const step = () => {
      const t = Math.min(1, (Date.now() - t0) / dur);
      const e = ease(t);
      const [lon, lat] = interp(e);
      const logk = Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e - lift * Math.sin(Math.PI * e) * Math.max(0, Math.log(Math.max(from.k, to.k)));
      setView({ lon, lat, k: Math.exp(logk) });
      if (t < 1) raf.current = requestAnimationFrame(step);
      else raf.current = null;
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (code === 'BE') {
        flyTo(EUROPE, 1400);
        return;
      }
    }
    const c = centroids[code];
    if (c) flyTo({ lon: c[0], lat: c[1], k: targetZoom(code, viewRef.current.k) });
  }, [code, flyTo]);
  useEffect(() => stop, []);

  const pan = useCallback((dx: number, dy: number) => {
    stop();
    const v = viewRef.current;
    const sens = 180 / (Math.PI * r0 * v.k);
    setView({ ...v, lon: v.lon - dx * sens, lat: Math.max(-80, Math.min(80, v.lat + dy * sens)) });
  }, [r0]);
  const glide = useCallback((vx: number, vy: number) => {
    if (Math.hypot(vx, vy) < 250) return;
    stop();
    let dx = vx / 60;
    let dy = vy / 60;
    const step = () => {
      dx *= 0.93;
      dy *= 0.93;
      const v = viewRef.current;
      const sens = 180 / (Math.PI * r0 * v.k);
      setView({ ...v, lon: v.lon - dx * sens, lat: Math.max(-80, Math.min(80, v.lat + dy * sens)) });
      if (Math.abs(dx) + Math.abs(dy) > 0.4) raf.current = requestAnimationFrame(step);
      else raf.current = null;
    };
    raf.current = requestAnimationFrame(step);
  }, [r0]);
  const zoom = useCallback((ratio: number) => {
    stop();
    const v = viewRef.current;
    setView({ ...v, k: Math.max(K_MIN, Math.min(K_MAX, v.k * ratio)) });
  }, []);
  const tapAt = useCallback((x: number, y: number) => {
    const v = viewRef.current;
    const proj = geoOrthographic().scale(r0 * v.k).translate([width / 2, height / 2]).rotate([-v.lon, -v.lat, 0]).clipAngle(90);
    const ctr: [number, number] = [v.lon, v.lat];
    // pins first: generous 24px radius
    for (const t of tinyJurisdictions) {
      if (geoDistance(ctr, centroids[t]) > Math.PI / 2 - 0.02) continue;
      const p = proj(centroids[t]);
      if (p && Math.hypot(p[0] - x, p[1] - y) < 24) {
        void Haptics.selectionAsync().catch(() => undefined);
        onSelect(t);
        return;
      }
    }
    const ll = proj.invert?.([x, y]);
    if (!ll || geoDistance(ctr, ll) > Math.PI / 2) return;
    const hit = prepared.find((p) => geoDistance(ll, p.c) < p.rad + 0.01 && geoContains(p.f, ll));
    if (!hit) return;
    void Haptics.selectionAsync().catch(() => undefined);
    if (hit.code) onSelect(hit.code);
    else onUncovered?.(hit.f.properties.n);
  }, [r0, width, height, prepared, onSelect, onUncovered]);

  const lastX = useSharedValue(0);
  const lastY = useSharedValue(0);
  const lastScale = useSharedValue(1);
  const panG = Gesture.Pan()
    .minDistance(4)
    .maxPointers(1)
    .onStart((e) => {
      lastX.value = e.translationX;
      lastY.value = e.translationY;
    })
    .onUpdate((e) => {
      const dx = e.translationX - lastX.value;
      const dy = e.translationY - lastY.value;
      lastX.value = e.translationX;
      lastY.value = e.translationY;
      runOnJS(pan)(dx, dy);
    })
    .onEnd((e) => {
      runOnJS(glide)(e.velocityX, e.velocityY);
    });
  const pinchG = Gesture.Pinch()
    .onStart(() => {
      lastScale.value = 1;
    })
    .onUpdate((e) => {
      const ratio = e.scale / lastScale.value;
      lastScale.value = e.scale;
      runOnJS(zoom)(ratio);
    });
  const tapG = Gesture.Tap()
    .maxDistance(8)
    .onEnd((e, ok) => {
      if (ok) runOnJS(tapAt)(e.x, e.y);
    });
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd((_e, ok) => {
      if (ok) runOnJS(zoom)(1.8);
    });
  const gesture = Gesture.Race(Gesture.Simultaneous(panG, pinchG), Gesture.Exclusive(doubleTap, tapG));

  const R = r0 * view.k;
  const visible = prepared.filter((p) => geoDistance(center, p.c) < Math.PI / 2 + p.rad);
  const selected = prepared.find((p) => p.code === code);
  const pins = tinyJurisdictions.filter((t) => geoDistance(center, centroids[t]) < Math.PI / 2 - 0.02);
  const sel = countries.find((c) => c.code === code);
  const labelXY = centroids[code] && geoDistance(center, centroids[code]) < Math.PI / 2 - 0.05 ? projection(centroids[code]) : null;
  // Land we do not cover: evenly spaced dots (Stripe/GitHub globe), brighter towards the centre.
  const dotPaths = (() => {
    const l0 = view.lon * RAD;
    const s0 = Math.sin(view.lat * RAD);
    const c0 = Math.cos(view.lat * RAD);
    const cx = width / 2;
    const cy = height / 2;
    let front = '';
    let edge = '';
    for (let i = 0; i < dots.length; i += 2) {
      const lam = dots[i] - l0;
      const phi = dots[i + 1];
      const cphi = Math.cos(phi);
      const sphi = Math.sin(phi);
      const cl = Math.cos(lam);
      const cosc = s0 * sphi + c0 * cphi * cl;
      if (cosc <= 0.03) continue;
      const x = cx + R * cphi * Math.sin(lam);
      const y = cy - R * (c0 * sphi - s0 * cphi * cl);
      if (x < -3 || y < -3 || x > width + 3 || y > height + 3) continue;
      const seg = 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h0.01';
      if (cosc > 0.45) front += seg;
      else edge += seg;
    }
    return { front, edge, w: Math.max(1.3, Math.min(4.2, R * 1.2 * RAD * 0.4)) };
  })();
  const q = query.trim().toLowerCase();
  const results = q ? countries.filter((c) => c.code.toLowerCase() === q || tx(locale, c.name).toLowerCase().includes(q) || c.name.en.toLowerCase().includes(q)).slice(0, 6) : [];

  return (
    <View>
      <View style={{ width, height, overflow: 'hidden' }}>
        <GestureDetector gesture={gesture}>
          <View collapsable={false} style={{ width, height }}>
            <Svg width={width} height={height}>
              <Defs>
                <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
                  <Stop offset="0.68" stopColor="#F7931A" stopOpacity={0.3} />
                  <Stop offset="0.76" stopColor="#F7931A" stopOpacity={0.12} />
                  <Stop offset="0.88" stopColor="#F7781E" stopOpacity={0.035} />
                  <Stop offset="1" stopColor="#F7931A" stopOpacity={0} />
                </RadialGradient>
                <RadialGradient id="ocean" cx="32%" cy="27%" r="78%">
                  <Stop offset="0" stopColor="#1A1D26" />
                  <Stop offset="0.55" stopColor="#0A0C11" />
                  <Stop offset="1" stopColor="#020203" />
                </RadialGradient>
                <RadialGradient id="limb" cx="45%" cy="42%" r="55%">
                  <Stop offset="0.6" stopColor="#000000" stopOpacity={0} />
                  <Stop offset="0.85" stopColor="#000000" stopOpacity={0.15} />
                  <Stop offset="1" stopColor="#000000" stopOpacity={0.55} />
                </RadialGradient>
              </Defs>
              <Circle cx={width / 2} cy={height / 2} r={R * 1.32} fill="url(#halo)" />
              <Path d={path({ type: 'Sphere' }) ?? ''} fill="url(#ocean)" />
              <Path d={path(graticule) ?? ''} fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth={0.6} />
              {dotPaths.edge ? <Path d={dotPaths.edge} stroke="rgba(214,220,235,0.14)" strokeWidth={dotPaths.w} strokeLinecap="round" /> : null}
              {dotPaths.front ? <Path d={dotPaths.front} stroke="rgba(214,220,235,0.3)" strokeWidth={dotPaths.w} strokeLinecap="round" /> : null}
              {visible.map((p, i) => {
                const d = path(p.f);
                if (!d) return null;
                if (!p.code) return view.k > 2.4 ? <Path key={i} d={d} fill="rgba(255,255,255,0.04)" /> : null;
                return <Path key={i} d={d} fill={heat(scoreByCode[p.code].score)} fillOpacity={p.code === code ? 1 : 0.88} stroke="rgba(0,0,0,0.55)" strokeWidth={0.6} />;
              })}
              <Path d={path({ type: 'Sphere' }) ?? ''} fill="url(#limb)" stroke="rgba(255,196,130,0.22)" strokeWidth={1} />
              {selected ? <Path d={path(selected.f) ?? ''} fill="none" stroke="#FFFFFF" strokeWidth={1.8} /> : null}
              {pins.map((t) => {
                const xy = projection(centroids[t]);
                if (!xy) return null;
                const on = t === code;
                return (
                  <G key={t}>
                    <Circle cx={xy[0]} cy={xy[1]} r={on ? 7 : 5} fill={heat(scoreByCode[t].score)} stroke={on ? '#FFFFFF' : '#000000'} strokeWidth={on ? 2 : 1.5} />
                    {view.k > 3 ? <SvgText x={xy[0] + 9} y={xy[1] + 4} fontSize={11} fill="#D1D1D6" fontWeight="600">{t}</SvgText> : null}
                  </G>
                );
              })}
              {labelXY && sel ? (
                <G>
                  <SvgText x={labelXY[0]} y={labelXY[1] - 14} fontSize={13} fontWeight="700" fill="#050506" stroke="#050506" strokeWidth={3} textAnchor="middle">{tx(locale, sel.name) + ' · ' + scoreByCode[code].score + '%'}</SvgText>
                  <SvgText x={labelXY[0]} y={labelXY[1] - 14} fontSize={13} fontWeight="700" fill="#FFFFFF" textAnchor="middle">{tx(locale, sel.name) + ' · ' + scoreByCode[code].score + '%'}</SvgText>
                </G>
              ) : null}
            </Svg>
          </View>
        </GestureDetector>

        <View style={{ position: 'absolute', left: 10, top: 10, right: 64 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(28,28,30,0.82)', borderRadius: 999, paddingHorizontal: 14, height: 42 }}>
            <Text style={{ color: colors.dim, marginRight: 8 }}>⌕</Text>
            <TextInput value={query} onChangeText={setQuery} placeholder={tx(locale, ui.globeSearch)} placeholderTextColor={colors.dim} style={{ flex: 1, color: colors.ink, fontFamily: fonts.body, fontSize: 15 }} returnKeyType="search" onSubmitEditing={() => { if (results[0]) { onSelect(results[0].code); setQuery(''); } }} />
          </View>
          {results.length ? (
            <View style={{ marginTop: 6, backgroundColor: 'rgba(24,24,27,0.96)', borderRadius: 18, paddingVertical: 4 }}>
              {results.map((c) => (
                <Pressable key={c.code} onPress={() => { onSelect(c.code); setQuery(''); }} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 11 }}>
                  <Text style={{ color: colors.ink, fontFamily: fonts.body, fontSize: 15 }}>{tx(locale, c.name)}</Text>
                  <Text style={{ color: heat(scoreByCode[c.code].score), fontFamily: fonts.bodyBold, fontSize: 15 }}>{scoreByCode[c.code].score + '%'}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}
        </View>
        <View style={{ position: 'absolute', right: 10, top: 10, backgroundColor: 'rgba(28,28,30,0.82)', borderRadius: 16, overflow: 'hidden' }}>
          <Pressable onPress={() => flyTo({ ...viewRef.current, k: Math.min(K_MAX, viewRef.current.k * 1.6) }, 350)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }} accessibilityLabel={tx(locale, ui.zoomIn)}>
            <Text style={{ color: colors.ink, fontSize: 22 }}>+</Text>
          </Pressable>
          <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginHorizontal: 8 }} />
          <Pressable onPress={() => flyTo({ ...viewRef.current, k: Math.max(K_MIN, viewRef.current.k / 1.6) }, 350)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }} accessibilityLabel={tx(locale, ui.zoomOut)}>
            <Text style={{ color: colors.ink, fontSize: 22 }}>−</Text>
          </Pressable>
        </View>
        <View style={{ position: 'absolute', right: 10, bottom: 10, flexDirection: 'row', backgroundColor: 'rgba(28,28,30,0.82)', borderRadius: 999, padding: 3 }}>
          {[[ui.globeEurope, EUROPE], [ui.globeWorld, WORLD]].map(([label, v], i) => (
            <Pressable key={i} onPress={() => flyTo(v as View3)} style={{ paddingHorizontal: 14, height: 34, justifyContent: 'center' }}>
              <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 13 }}>{tx(locale, label as typeof ui.globeEurope)}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 10 }}>
        {quickJurisdictions.map((qc) => {
          const on = qc === code;
          return (
            <Pressable key={qc} onPress={() => onSelect(qc)} style={{ borderRadius: 999, backgroundColor: on ? colors.orange : 'rgba(255,255,255,0.08)', paddingHorizontal: 14, height: 36, justifyContent: 'center' }}>
              <Text style={{ color: on ? '#0A0603' : colors.ink, fontFamily: fonts.bodyBold, fontSize: 13 }}>{tx(locale, countries.find((c) => c.code === qc)!.name)}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
