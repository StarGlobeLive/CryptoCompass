import { countries, europeMap, scoreByCode, scoreCopy, tx, ui } from '@cryptoclarity/content';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, G, Path, Text as SvgText } from 'react-native-svg';
import { useAppState } from './state';
import { colors, fonts, heat } from './ui';

type Box = { x: number; y: number; w: number; h: number };
const SMALL = ['LU', 'MT', 'CY', 'MC', 'LI'];
const FRAME: Record<string, Box> = {
  FR: { x: 516, y: 350, w: 52, h: 52 },
  NL: { x: 540, y: 336, w: 15, h: 14 },
  NO: { x: 535, y: 200, w: 105, h: 105 },
  ES: { x: 500, y: 398, w: 46, h: 40 },
  PT: { x: 496, y: 404, w: 16, h: 32 },
};
const HOME = { x: 392, y: 182, w: 282, h: 306 };

function bboxOf(d: string): Box {
  const nums = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (let i = 0; i + 1 < nums.length; i += 2) {
    x0 = Math.min(x0, nums[i]);
    x1 = Math.max(x1, nums[i]);
    y0 = Math.min(y0, nums[i + 1]);
    y1 = Math.max(y1, nums[i + 1]);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Pinch-zoom / pan map. Gestures transform the view; on release the transform is committed into the SVG viewBox so it stays crisp. */
export function EuropeMap({ width, code, onSelect }: { width: number; code: string; onSelect: (code: string) => void }) {
  const { locale } = useAppState();
  const height = Math.round(width * 1.2);
  const aspect = width / height;
  const fit = useCallback(
    (b: Box): Box => {
      const w = Math.max(b.w, b.h * aspect);
      const h = w / aspect;
      return { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w, h };
    },
    [aspect],
  );
  const [view, setView] = useState<Box>(() => fit(HOME));
  const viewRef = useRef(view);
  viewRef.current = view;
  const boxes = useMemo(() => {
    const out: Record<string, Box> = {};
    for (const [id, d] of Object.entries(europeMap.focus)) out[id] = FRAME[id] ?? bboxOf(d);
    for (const m of europeMap.markers) if (SMALL.includes(m.id)) out[m.id] = { x: m.x - 3, y: m.y - 3, w: 6, h: 6 };
    return out;
  }, []);

  const s = useSharedValue(1);
  const tx0 = useSharedValue(0);
  const ty0 = useSharedValue(0);
  const start = useSharedValue({ s: 1, x: 0, y: 0 });

  const commit = useCallback(
    (scale: number, tX: number, tY: number) => {
      setView((v) => {
        const k = width / v.w;
        const cx = width / 2;
        const cy = height / 2;
        // screen (0,0) → untransformed pixel → map units
        const px = cx + (0 - cx - tX) / scale;
        const py = cy + (0 - cy - tY) / scale;
        const w = Math.max(10, Math.min(1000, v.w / scale));
        return { x: v.x + px / k, y: v.y + py / k, w, h: w / aspect };
      });
      s.value = 1;
      tx0.value = 0;
      ty0.value = 0;
    },
    [aspect, height, s, tx0, ty0, width],
  );

  const pinch = Gesture.Pinch()
    .onStart(() => {
      start.value = { s: s.value, x: tx0.value, y: ty0.value };
    })
    .onUpdate((e) => {
      const ns = Math.max(0.4, Math.min(16, start.value.s * e.scale));
      const fx = e.focalX - width / 2;
      const fy = e.focalY - height / 2;
      tx0.value = fx - (ns / start.value.s) * (fx - start.value.x);
      ty0.value = fy - (ns / start.value.s) * (fy - start.value.y);
      s.value = ns;
    })
    .onEnd(() => {
      runOnJS(commit)(s.value, tx0.value, ty0.value);
    });

  const pan = Gesture.Pan()
    .minDistance(8)
    .averageTouches(true)
    .onStart(() => {
      start.value = { s: s.value, x: tx0.value, y: ty0.value };
    })
    .onUpdate((e) => {
      tx0.value = start.value.x + e.translationX;
      ty0.value = start.value.y + e.translationY;
    })
    .onEnd(() => {
      runOnJS(commit)(s.value, tx0.value, ty0.value);
    });

  const gesture = Gesture.Simultaneous(pinch, pan);
  const animated = useAnimatedStyle(() => ({ transform: [{ translateX: tx0.value }, { translateY: ty0.value }, { scale: s.value }] }));

  const animateTo = useCallback(
    (target: Box) => {
      const goal = fit(target);
      {
        const v = viewRef.current;
        const k = width / v.w;
        const scale = v.w / goal.w;
        // centre of goal in current untransformed pixels
        const gx = (goal.x + goal.w / 2 - v.x) * k;
        const gy = (goal.y + goal.h / 2 - v.y) * k;
        const tX = -scale * (gx - width / 2);
        const tY = -scale * (gy - height / 2);
        s.value = withTiming(scale, { duration: 520 });
        tx0.value = withTiming(tX, { duration: 520 });
        ty0.value = withTiming(tY, { duration: 520 }, (done) => {
          if (done) runOnJS(commit)(scale, tX, tY);
        });
      }
    },
    [commit, fit, height, s, tx0, ty0, width],
  );

  const zoomBy = (f: number) => animateTo({ x: view.x + view.w / 2 - view.w / f / 2, y: view.y + view.h / 2 - view.h / f / 2, w: view.w / f, h: view.h / f });

  const focus = useCallback(
    (id: string) => {
      const b = boxes[id];
      if (!b) return;
      const span = Math.max(b.w * 4, b.h * 4 * aspect, SMALL.includes(id) ? 40 : 60);
      animateTo({ x: b.x + b.w / 2 - span / 2, y: b.y + b.h / 2 - span / aspect / 2, w: span, h: span / aspect });
    },
    [animateTo, aspect, boxes],
  );

  const [pending, setPending] = useState<string | null>(null);
  useEffect(() => {
    if (pending) {
      focus(pending);
      setPending(null);
    }
  }, [focus, pending]);

  const select = (id: string) => {
    onSelect(id);
    setPending(id);
  };

  const unit = view.w / width;
  const zoom = HOME.w / view.w;
  const ordered = Object.entries(europeMap.focus).sort(([a], [b]) => Number(SMALL.includes(a)) - Number(SMALL.includes(b)));

  return (
    <View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        {['BE', 'NL', 'LU', 'MT', 'CY', 'MC', 'LI', 'CH'].map((id) => (
          <Pressable key={id} onPress={() => select(id)} style={{ borderRadius: 999, borderWidth: 1, borderColor: id === code ? colors.orange : colors.line, backgroundColor: id === code ? colors.orange : 'rgba(10,8,6,0.6)', paddingHorizontal: 11, paddingVertical: 7 }} accessibilityLabel={tx(locale, countries.find((c) => c.code === id)!.name)}>
            <Text style={{ fontFamily: fonts.monoBold, fontSize: 11, color: id === code ? '#0a0603' : colors.ink }}>{id}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ width, height, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(247,147,26,0.3)', backgroundColor: '#070505' }}>
        <GestureDetector gesture={gesture}>
          <Animated.View style={[{ width, height }, animated]}>
            <Svg width={width} height={height} viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}>
              {europeMap.context.map((shape) => (
                <Path key={shape.id} d={shape.d} fill="#0e0c0a" stroke="rgba(255,255,255,0.06)" strokeWidth={0.5 * unit} />
              ))}
              {ordered.map(([id, d]) => {
                const sc = scoreByCode[id];
                if (!sc) return null;
                const on = id === code;
                return <Path key={id} d={d} fill={heat(sc.score)} opacity={sc.level === 'low' ? 0.78 : 1} stroke={on ? '#ffffff' : '#0a0603'} strokeWidth={(on ? 2 : 0.8) * unit} onPress={() => select(id)} />;
              })}
              {zoom > 1.8
                ? Object.entries(boxes)
                    .filter(([id, b]) => !SMALL.includes(id) && b.w / unit > 40 && scoreByCode[id])
                    .map(([id, b]) => (
                      <SvgText key={`l${id}`} x={b.x + b.w / 2} y={b.y + b.h / 2} fill="#0a0603" fontSize={10 * unit} fontWeight="bold" textAnchor="middle">
                        {`${id} ${scoreByCode[id].score}`}
                      </SvgText>
                    ))
                : null}
              {europeMap.markers
                .filter((m) => SMALL.includes(m.id))
                .map((m) => {
                  const on = m.id === code;
                  return (
                    <G key={m.id} onPress={() => select(m.id)}>
                      <Circle cx={m.x} cy={m.y} r={16 * unit} fill="rgba(0,0,0,0.01)" />
                      <Circle cx={m.x} cy={m.y} r={10 * unit} fill="none" stroke={colors.cyan} strokeOpacity={0.6} strokeWidth={1 * unit} />
                      <Circle cx={m.x} cy={m.y} r={6 * unit} fill={on ? '#fff' : heat(scoreByCode[m.id].score)} stroke={on ? colors.orange : '#0a0603'} strokeWidth={2 * unit} />
                      <SvgText x={m.x + 11 * unit} y={m.y + 4 * unit} fill={on ? '#fff' : colors.cyan} fontSize={11 * unit} fontWeight="bold">
                        {m.id}
                      </SvgText>
                    </G>
                  );
                })}
            </Svg>
          </Animated.View>
        </GestureDetector>
        <View style={{ position: 'absolute', right: 10, top: 10, gap: 6 }}>
          {[
            ['+', () => zoomBy(1.8), ui.mapZoomIn],
            ['−', () => zoomBy(1 / 1.8), ui.mapZoomOut],
            ['◎', () => animateTo(HOME), ui.mapReset],
          ].map(([g, fn, label]) => (
            <Pressable key={g as string} onPress={fn as () => void} accessibilityLabel={tx(locale, label as typeof ui.mapReset)} style={{ width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(4,3,3,0.8)', borderWidth: 1, borderColor: 'rgba(94,242,230,0.4)' }}>
              <Text style={{ color: colors.cyan, fontSize: 20, fontFamily: fonts.monoBold }}>{g as string}</Text>
            </Pressable>
          ))}
        </View>
        <View pointerEvents="none" style={{ position: 'absolute', left: 10, bottom: 10, backgroundColor: 'rgba(4,3,3,0.8)', borderRadius: 10, padding: 8, borderWidth: 1, borderColor: colors.line }}>
          <Text style={{ fontFamily: fonts.mono, fontSize: 9, color: colors.cyan, letterSpacing: 1.5 }}>{tx(locale, scoreCopy.title).toUpperCase()}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <Text style={{ fontFamily: fonts.mono, fontSize: 9, color: colors.muted }}>{tx(locale, scoreCopy.legendLow)}</Text>
            {[42, 52, 62, 70, 78].map((v) => (
              <View key={v} style={{ width: 16, height: 6, backgroundColor: heat(v) }} />
            ))}
            <Text style={{ fontFamily: fonts.mono, fontSize: 9, color: colors.muted }}>{tx(locale, scoreCopy.legendHigh)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
