import { satsPerEuro, scoreCopy, scoreKeys, scoreLabels, scoreWeights, tx, ui, type ConfidenceLevel, type CountryScore, type Locale } from '@cryptoclarity/content';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { useAppState } from './state';

export const colors = {
  bg: '#040303',
  panel: '#0d0b09',
  orange: '#F7931A',
  amber: '#FFD696',
  cyan: '#5EF2E6',
  ink: '#F6F1E8',
  muted: '#A9A297',
  dim: '#6F685F',
  line: 'rgba(247,147,26,0.28)',
  green: '#3FF3A0',
  red: '#FF6B6B',
};

export const fonts = {
  display: 'Unbounded_700Bold',
  displayHeavy: 'Unbounded_800ExtraBold',
  body: 'SpaceGrotesk_400Regular',
  bodyBold: 'SpaceGrotesk_600SemiBold',
  mono: 'JetBrainsMono_400Regular',
  monoBold: 'JetBrainsMono_700Bold',
};

/** Heat colour for a CryptoCompass score (same scale as the web map). */
export function heat(score: number): string {
  const t = Math.max(0, Math.min(1, (score - 42) / (78 - 42)));
  const stops = [
    [46, 22, 8],
    [128, 58, 10],
    [247, 147, 26],
    [255, 214, 150],
  ];
  const seg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
  const local = t * (stops.length - 1) - seg;
  const mix = (i: number) => Math.round(stops[seg][i] + (stops[seg + 1][i] - stops[seg][i]) * local);
  return `rgb(${mix(0)}, ${mix(1)}, ${mix(2)})`;
}

export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={['rgba(247,147,26,0.20)', 'rgba(247,147,26,0.03)', 'transparent']} locations={[0, 0.35, 0.7]} style={StyleSheet.absoluteFill} start={{ x: 0.9, y: 0 }} end={{ x: 0.2, y: 0.6 }} pointerEvents="none" />
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>{children}</ScrollView>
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

/** HUD card: glass gradient, holographic edge and corner brackets. */
export function Card({ children, glow = false, style }: { children: React.ReactNode; glow?: boolean; style?: ViewStyle }) {
  return (
    <Animated.View entering={FadeInDown.duration(500)} style={[styles.cardWrap, glow && styles.glow, style]}>
      <LinearGradient colors={['rgba(247,147,26,0.55)', 'rgba(94,242,230,0.35)', 'rgba(255,92,210,0.18)', 'rgba(247,147,26,0.35)']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cardEdge}>
        <LinearGradient colors={['#17110b', '#0a0807']} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }} style={styles.card}>
          {children}
        </LinearGradient>
      </LinearGradient>
      <View pointerEvents="none" style={[styles.corner, { top: 6, left: 6, borderTopWidth: 1.5, borderLeftWidth: 1.5 }]} />
      <View pointerEvents="none" style={[styles.corner, { top: 6, right: 6, borderTopWidth: 1.5, borderRightWidth: 1.5 }]} />
      <View pointerEvents="none" style={[styles.corner, { bottom: 6, left: 6, borderBottomWidth: 1.5, borderLeftWidth: 1.5 }]} />
      <View pointerEvents="none" style={[styles.corner, { bottom: 6, right: 6, borderBottomWidth: 1.5, borderRightWidth: 1.5 }]} />
    </Animated.View>
  );
}

export function Disclaimer() {
  const { locale } = useAppState();
  return <Text style={styles.disclaimer}>{tx(locale, ui.disclaimerShort)}</Text>;
}

export function DepthSwitch() {
  const { locale, depth, setDepth } = useAppState();
  return (
    <View style={[styles.row, styles.segment]}>
      {(['simple', 'pro'] as const).map((value) => (
        <Pressable key={value} onPress={() => void setDepth(value)} style={[styles.pill, depth === value && styles.pillOn]}>
          <Text style={[styles.pillText, depth === value && styles.pillTextOn]}>{tx(locale, value === 'simple' ? ui.depthSimple : ui.depthPro).toUpperCase()}</Text>
        </Pressable>
      ))}
    </View>
  );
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

async function fetchQuote(): Promise<Quote | null> {
  try {
    const res = await fetch('https://cryptocompass-eu.vercel.app/api/btc');
    const json = (await res.json()) as { ok?: boolean; eur?: number; change24h?: number | null; source?: string };
    if (json.ok && json.eur) return { eur: json.eur, change24h: json.change24h ?? null, source: json.source ?? 'market' };
  } catch {}
  try {
    const res = await fetch('https://api.exchange.coinbase.com/products/BTC-EUR/stats');
    const json = (await res.json()) as { open?: string; last?: string };
    const eur = Number(json.last);
    const open = Number(json.open);
    if (eur > 0) return { eur, change24h: open > 0 ? ((eur - open) / open) * 100 : null, source: 'Coinbase' };
  } catch {}
  try {
    const res = await fetch('https://api.kraken.com/0/public/Ticker?pair=XBTEUR');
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
        <View style={[styles.row, styles.segment, { borderColor: 'rgba(94,242,230,0.35)' }]}>
          {[false, true].map((v) => (
            <Pressable key={String(v)} onPress={() => setSats(v)} style={[styles.pill, { minHeight: 30, paddingHorizontal: 10 }, sats === v && { backgroundColor: colors.cyan }]} accessibilityLabel={tx(locale, v ? ui.tickerSats : ui.tickerBtc)}>
              <Text style={[styles.pillText, { fontSize: 11 }, sats === v && { color: '#000' }]}>{v ? 'sats' : '₿ €'}</Text>
            </Pressable>
          ))}
        </View>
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

export function Gauge({ value, size = 110 }: { value: number; size?: number }) {
  const stroke = Math.max(6, size * 0.075);
  const r = (size - stroke) / 2 - 4;
  const circ = 2 * Math.PI * r;
  const arc = 0.78;
  const rot = 90 + (360 * (1 - arc)) / 2;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: `${rot}deg` }] }}>
        <Defs>
          <SvgGradient id="gg" x1="0" y1="1" x2="1" y2="0">
            <Stop offset="0" stopColor="#8a3d07" />
            <Stop offset="0.6" stopColor="#f7931a" />
            <Stop offset="1" stopColor="#ffd696" />
          </SvgGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(247,147,26,0.14)" strokeWidth={stroke} strokeDasharray={`${circ * arc} ${circ}`} strokeLinecap="round" />
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#gg)" strokeWidth={stroke} strokeDasharray={`${circ * arc * (value / 100)} ${circ}`} strokeLinecap="round" />
      </Svg>
      <Text style={{ fontFamily: fonts.monoBold, color: '#FFF4E4', fontSize: size * 0.25 }}>
        {value}
        <Text style={{ color: colors.orange, fontSize: size * 0.12 }}>%</Text>
      </Text>
    </View>
  );
}

const levelColor: Record<ConfidenceLevel, string> = { high: colors.green, medium: colors.cyan, low: '#FF9B6B' };

export function ConfidenceBadge({ level, confidence }: { level: ConfidenceLevel; confidence: number }) {
  const { locale } = useAppState();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: levelColor[level] + '66', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' }}>
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: levelColor[level] }} />
      <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: levelColor[level], letterSpacing: 1 }}>
        {`${tx(locale, scoreCopy.confidence)} ${tx(locale, scoreCopy.levels[level])} · ${Math.round(confidence * 100)}%`.toUpperCase()}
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
              <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.ink }}>
                {tx(locale, scoreLabels[key]).toUpperCase()}
                <Text style={{ color: colors.dim }}>{` · ${Math.round(scoreWeights[key] * 100)}%`}</Text>
              </Text>
              <Text style={{ fontFamily: fonts.monoBold, fontSize: 12, color: part.value === null ? '#FF9B6B' : colors.ink }}>
                {part.value === null ? tx(locale, scoreCopy.certainty.unknown) : `${part.value}${part.certainty === 'partial' ? ' ±' : ''}`}
              </Text>
            </View>
            <View style={{ height: 6, borderRadius: 3, backgroundColor: 'rgba(247,147,26,0.1)', marginTop: 4, overflow: 'hidden' }}>
              {part.value === null ? (
                <View style={{ width: '50%', height: 6, backgroundColor: 'rgba(255,155,107,0.35)' }} />
              ) : (
                <LinearGradient colors={['#8a3d07', '#f7931a', '#ffd696']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: `${part.value}%`, height: 6, borderRadius: 3 }} />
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
          <Text style={{ fontFamily: fonts.display, color: colors.ink, fontSize: 20, textTransform: 'uppercase' }}>{title}</Text>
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
  content: { padding: 18, paddingBottom: 56, gap: 14 },
  kicker: { color: colors.cyan, fontFamily: fonts.mono, fontSize: 10.5, letterSpacing: 2.6 },
  title: { color: colors.ink, fontFamily: fonts.display, textTransform: 'uppercase', letterSpacing: -0.8 },
  muted: { color: colors.muted, fontFamily: fonts.body, fontSize: 15.5, lineHeight: 23 },
  cardWrap: { borderRadius: 20 },
  glow: { shadowColor: colors.orange, shadowOpacity: 0.35, shadowRadius: 22, shadowOffset: { width: 0, height: 0 }, elevation: 8 },
  cardEdge: { borderRadius: 20, padding: 1 },
  card: { borderRadius: 19, padding: 18, gap: 8 },
  corner: { position: 'absolute', width: 12, height: 12, borderColor: colors.orange },
  disclaimer: { color: colors.dim, fontFamily: fonts.mono, fontSize: 11.5, lineHeight: 17, marginTop: 6 },
  row: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' },
  segment: { borderWidth: 1, borderColor: colors.line, borderRadius: 999, padding: 3, alignSelf: 'flex-start' },
  pill: { borderRadius: 999, paddingHorizontal: 14, minHeight: 34, justifyContent: 'center' },
  pillOn: { backgroundColor: colors.orange, shadowColor: colors.orange, shadowOpacity: 0.6, shadowRadius: 10 },
  pillText: { color: colors.muted, fontFamily: fonts.monoBold, fontSize: 11, letterSpacing: 1 },
  pillTextOn: { color: '#0a0603' },
  lang: { color: colors.dim, fontFamily: fonts.monoBold, padding: 6, fontSize: 12 },
  langOn: { color: colors.cyan },
  price: { fontFamily: fonts.monoBold, color: '#FFF4E4', fontSize: 48, letterSpacing: -2, textShadowColor: 'rgba(247,147,26,0.6)', textShadowRadius: 18, marginVertical: 6 },
});
