import { satsPerEuro, scoreCopy, scoreKeys, scoreLabels, scoreWeights, tx, ui, type ConfidenceLevel, type CountryScore, type Locale } from '@cryptoclarity/content';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from './state';

import { colors, fonts, heat, NOT_COVERED } from './ui-tokens';
import { Segmented } from './segmented';

export { colors, fonts, heat, NOT_COVERED };

/** Black canvas, content scrolls under the translucent tab bar (iOS). */
export function Screen({ children, safeTop = false }: { children: React.ReactNode; safeTop?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={['rgba(247,147,26,0.07)', 'transparent']} locations={[0, 0.5]} style={[StyleSheet.absoluteFill, { height: 420 }]} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} pointerEvents="none" />
      <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: safeTop ? insets.top + 6 : 18, paddingBottom: insets.bottom + 96 }]} scrollIndicatorInsets={{ bottom: insets.bottom + 50 }}>{children}</ScrollView>
    </View>
  );
}

export function Kicker({ children, color = colors.cyan }: { children: string; color?: string }) {
  return <Text style={[styles.kicker, { color }]}>{children.toUpperCase()}</Text>;
}

export function Title({ children, size = 30 }: { children: string; size?: number }) {
  return <Text style={[styles.title, { fontSize: size, lineHeight: size * 1.08 }]}>{children}</Text>;
}

export function Muted({ children }: { children: string }) {
  return <Text style={styles.muted}>{children}</Text>;
}

/** Section without a box: a hairline on top, whitespace, content. */
export function Card({ children, style }: { children: React.ReactNode; glow?: boolean; style?: ViewStyle }) {
  return (
    <Animated.View entering={FadeInDown.duration(450)} style={[styles.card, style]}>
      {children}
    </Animated.View>
  );
}

export function Disclaimer() {
  const { locale } = useAppState();
  return <Text style={styles.disclaimer}>{tx(locale, ui.disclaimerShort)}</Text>;
}

export function DepthSwitch() {
  const { locale, depth, setDepth } = useAppState();
  return <Segmented small value={depth} onChange={(v) => void setDepth(v)} items={[{ value: 'simple', label: tx(locale, ui.depthSimple) }, { value: 'pro', label: tx(locale, ui.depthPro) }]} />;
}

export function LanguageSwitch() {
  const { locale, setLocale } = useAppState();
  return (
    <View style={styles.row}>
      {(['en', 'nl', 'fr', 'de'] as Locale[]).map((code) => (
        <Pressable key={code} onPress={() => void setLocale(code)} hitSlop={6}>
          <Text style={[styles.lang, code === locale && styles.langOn]}>{code.toUpperCase()}</Text>
        </Pressable>
      ))}
    </View>
  );
}

type Quote = { eur: number; change24h: number | null; source: string };

/** fetch with a hard timeout so one slow exchange never blocks the fallbacks */
function fetchT(url: string, ms = 4000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(t));
}

async function fetchQuote(): Promise<Quote | null> {
  try {
    const res = await fetchT('https://cryptocompass-eu.vercel.app/api/btc');
    const json = (await res.json()) as { ok?: boolean; eur?: number; change24h?: number | null; source?: string };
    if (json.ok && json.eur) return { eur: json.eur, change24h: json.change24h ?? null, source: json.source ?? 'market' };
  } catch {}
  try {
    const res = await fetchT('https://api.exchange.coinbase.com/products/BTC-EUR/stats');
    const json = (await res.json()) as { open?: string; last?: string };
    const eur = Number(json.last);
    const open = Number(json.open);
    if (eur > 0) return { eur, change24h: open > 0 ? ((eur - open) / open) * 100 : null, source: 'Coinbase' };
  } catch {}
  try {
    const res = await fetchT('https://api.kraken.com/0/public/Ticker?pair=XBTEUR');
    const json = (await res.json()) as { result?: Record<string, { c?: string[] }> };
    const row = json.result?.XXBTZEUR || Object.values(json.result || {})[0];
    const eur = Number(row?.c?.[0]);
    if (eur > 0) return { eur, change24h: null, source: 'Kraken' };
  } catch {}
  return null;
}

function LiveDot() {
  const o = useSharedValue(1);
  useEffect(() => {
    o.value = withRepeat(withSequence(withTiming(0.25, { duration: 900 }), withTiming(1, { duration: 900 })), -1);
  }, [o]);
  const style = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View style={[{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green, shadowColor: colors.green, shadowOpacity: 0.9, shadowRadius: 6 }, style]} />;
}

/** Hero BTC ticker: big mono price, 24h change, sats toggle. */
export function Ticker() {
  const { locale } = useAppState();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [failed, setFailed] = useState(false);
  const [sats, setSats] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    let stop = false;
    const load = async () => {
      const q = await fetchQuote();
      if (stop) return;
      if (q) {
        setQuote(q);
        setFailed(false);
      } else setFailed(true);
    };
    void load();
    timer.current = setInterval(load, 60_000);
    return () => {
      stop = true;
      if (timer.current) clearInterval(timer.current);
    };
  }, []);
  const spe = quote ? satsPerEuro(quote.eur) : null;
  const per = spe ? Math.round(spe) : null;
  const up = (quote?.change24h ?? 0) >= 0;
  return (
    <Card glow>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <LiveDot />
          <Text style={styles.kicker}>{`${tx(locale, ui.tickerLive)} · ${sats ? 'SATS / EUR' : 'BTC / EUR'}`.toUpperCase()}</Text>
        </View>
        <Segmented small value={sats ? 'sats' : 'btc'} onChange={(v) => setSats(v === 'sats')} items={[{ value: 'btc', label: '₿ €' }, { value: 'sats', label: 'sats' }]} />
      </View>
      <Text adjustsFontSizeToFit numberOfLines={1} style={styles.price}>
        {failed && !quote ? tx(locale, ui.tickerUnavailable) : !quote ? '€ ——,———' : sats ? `${per!.toLocaleString(locale)}` : `€${Math.round(quote.eur).toLocaleString(locale)}`}
        {quote && sats ? <Text style={{ fontSize: 16, color: colors.orange }}> sats/€</Text> : null}
      </Text>
      {quote ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
          {quote.change24h !== null ? (
            <Text style={{ fontFamily: fonts.monoBold, color: up ? colors.green : colors.red }}>{`${tx(locale, ui.ticker24h)} ${up ? '▲' : '▼'} ${Math.abs(quote.change24h).toFixed(2)}%`}</Text>
          ) : null}
          <Text style={{ fontFamily: fonts.mono, color: colors.muted }}>{sats ? `1 BTC = €${Math.round(quote.eur).toLocaleString(locale)}` : `1 € = ${per!.toLocaleString(locale)} sats`}</Text>
          <Text style={{ fontFamily: fonts.mono, color: colors.dim, fontSize: 11 }}>{`${tx(locale, ui.tickerSource)}: ${quote.source}`}</Text>
        </View>
      ) : null}
    </Card>
  );
}

/** Apple Fitness-style ring: full circle, round cap, value in the middle. */
export function Gauge({ value, size = 110 }: { value: number; size?: number }) {
  const stroke = Math.max(4, size * 0.08);
  const r = (size - stroke) / 2 - 2;
  const circ = 2 * Math.PI * r;
  const c = heat(value);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeOpacity={0.16} strokeWidth={stroke} />
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c} strokeWidth={stroke} strokeDasharray={`${circ * (value / 100)} ${circ}`} strokeLinecap="round" />
      </Svg>
      <Text style={{ fontFamily: fonts.display, color: colors.ink, fontSize: size * 0.27, letterSpacing: -size * 0.012 }}>
        {value}
        <Text style={{ color: '#8E8E93', fontSize: size * 0.13, fontFamily: fonts.bodyBold }}>%</Text>
      </Text>
    </View>
  );
}

/** iOS Stocks-style value pill. */
export function ScorePill({ value }: { value: number }) {
  const c = heat(value);
  return (
    <View style={{ minWidth: 66, alignItems: 'center', borderRadius: 8, paddingVertical: 6, paddingHorizontal: 9, backgroundColor: c.replace('rgb(', 'rgba(').replace(')', ', 0.17)') }}>
      <Text style={{ color: c, fontFamily: fonts.bodyBold, fontSize: 15, fontVariant: ['tabular-nums'] }}>{value + '%'}</Text>
    </View>
  );
}

const levelColor: Record<ConfidenceLevel, string> = { high: '#34D399', medium: '#5B8DEF', low: '#F5B041' };

export function ConfidenceBadge({ level, confidence }: { level: ConfidenceLevel; confidence: number }) {
  const { locale } = useAppState();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: levelColor[level] + '22', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' }}>
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: levelColor[level] }} />
      <Text style={{ fontFamily: fonts.bodyBold, fontSize: 12, color: levelColor[level] }}>
        {`${tx(locale, scoreCopy.confidence)} ${tx(locale, scoreCopy.levels[level]).toLowerCase()} · ${Math.round(confidence * 100)}%`}
      </Text>
    </View>
  );
}

export function SubBars({ score, detail = false }: { score: CountryScore; detail?: boolean }) {
  const { locale } = useAppState();
  return (
    <View style={{ gap: 10 }}>
      {scoreKeys.map((key) => {
        const part = score.parts.find((p) => p.key === key)!;
        return (
          <View key={key}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink }}>
                {tx(locale, scoreLabels[key])}
                <Text style={{ color: colors.dim }}>{` · ${Math.round(scoreWeights[key] * 100)}%`}</Text>
              </Text>
              <Text style={{ fontFamily: fonts.monoBold, fontSize: 12, color: part.value === null ? colors.amber : part.certainty === 'partial' ? colors.cyan : colors.ink }}>
                {part.value === null ? tx(locale, scoreCopy.certainty.unknown) : `${part.value}${part.certainty === 'partial' ? ' ±' : ''}`}
              </Text>
            </View>
            <View style={{ height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.08)', marginTop: 6, overflow: 'hidden' }}>
              {part.value === null ? (
                <View style={{ width: '50%', height: 3, backgroundColor: 'rgba(245,176,65,0.45)' }} />
              ) : (
                <View style={{ width: `${part.value}%`, height: 3, borderRadius: 2, backgroundColor: heat(part.value) }} />
              )}
            </View>
            {detail ? <Text style={{ fontFamily: fonts.body, color: colors.dim, fontSize: 12, marginTop: 3 }}>{tx(locale, part.why)}</Text> : null}
          </View>
        );
      })}
    </View>
  );
}

export function ScoreCard({ score, title, detail = false }: { score: CountryScore; title: string; detail?: boolean }) {
  const { locale } = useAppState();
  return (
    <Card>
      <Kicker>{tx(locale, scoreCopy.title)}</Kicker>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginVertical: 6 }}>
        <Gauge value={score.score} size={104} />
        <View style={{ flex: 1, gap: 8 }}>
          <Text style={{ fontFamily: fonts.display, color: colors.ink, fontSize: 24, letterSpacing: -0.8 }}>{title}</Text>
          <ConfidenceBadge level={score.level} confidence={score.confidence} />
        </View>
      </View>
      <SubBars score={score} detail={detail} />
      <Text style={[styles.disclaimer, { fontSize: 11 }]}>{tx(locale, scoreCopy.note)}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 14 },
  kicker: { color: colors.orange, fontFamily: fonts.bodyBold, fontSize: 11.5, letterSpacing: 1.6 },
  title: { color: colors.ink, fontFamily: fonts.display, letterSpacing: -0.9 },
  muted: { color: colors.muted, fontFamily: fonts.body, fontSize: 15.5, lineHeight: 24 },
  card: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(255,255,255,0.16)', paddingTop: 20, paddingBottom: 8, marginTop: 10, gap: 8 },
  disclaimer: { color: colors.dim, fontFamily: fonts.mono, fontSize: 11.5, lineHeight: 17, marginTop: 6 },
  row: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' },
  segment: { borderWidth: 1, borderColor: colors.line, borderRadius: 999, padding: 3, alignSelf: 'flex-start' },
  pill: { borderRadius: 999, paddingHorizontal: 14, minHeight: 34, justifyContent: 'center' },
  pillOn: { backgroundColor: colors.orange, shadowColor: colors.orange, shadowOpacity: 0.6, shadowRadius: 10 },
  pillText: { color: colors.muted, fontFamily: fonts.monoBold, fontSize: 11, letterSpacing: 1 },
  pillTextOn: { color: '#0a0603' },
  lang: { color: colors.dim, fontFamily: fonts.monoBold, padding: 6, fontSize: 12 },
  langOn: { color: colors.cyan },
  price: { fontFamily: fonts.display, color: colors.ink, fontSize: 56, letterSpacing: -2.4, marginVertical: 4, fontVariant: ['tabular-nums'] },
});
