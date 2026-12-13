import { satsPerEuro, tx, ui, type Locale } from '@cryptoclarity/content';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppState } from './state';

export const colors = {
  bg: '#070605',
  panel: '#141210',
  orange: '#F7931A',
  ink: '#F6F1E8',
  muted: '#B7B0A4',
  line: 'rgba(247,147,26,0.35)',
};

export function Screen({ children }: { children: React.ReactNode }) {
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>{children}</ScrollView>;
}

export function Title({ children }: { children: string }) {
  return <Text style={styles.title}>{children}</Text>;
}

export function Muted({ children }: { children: string }) {
  return <Text style={styles.muted}>{children}</Text>;
}

export function Card({ children }: { children: React.ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

export function Disclaimer() {
  const { locale } = useAppState();
  return <Text style={styles.disclaimer}>{tx(locale, ui.disclaimerShort)}</Text>;
}

export function DepthSwitch() {
  const { locale, depth, setDepth } = useAppState();
  return (
    <View style={styles.row}>
      {(['simple', 'pro'] as const).map((value) => (
        <Pressable key={value} onPress={() => void setDepth(value)} style={[styles.pill, depth === value && styles.pillOn]}>
          <Text style={[styles.pillText, depth === value && styles.pillTextOn]}>{tx(locale, value === 'simple' ? ui.depthSimple : ui.depthPro)}</Text>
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
        <Pressable key={code} onPress={() => void setLocale(code)}>
          <Text style={[styles.lang, code === locale && styles.langOn]}>{code.toUpperCase()}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Ticker() {
  const { locale } = useAppState();
  const [eur, setEur] = useState<number | null>(null);
  const [sats, setSats] = useState(false);
  useEffect(() => {
    let stop = false;
    const load = async () => {
      try {
        const res = await fetch('https://api.kraken.com/0/public/Ticker?pair=XBTEUR');
        const json = (await res.json()) as { result?: Record<string, { c?: string[] }> };
        const row = json.result?.XXBTZEUR || Object.values(json.result || {})[0];
        const price = Number(row?.c?.[0]);
        if (!stop && Number.isFinite(price)) setEur(price);
      } catch {
        if (!stop) setEur(null);
      }
    };
    void load();
    return () => {
      stop = true;
    };
  }, []);
  const count = eur ? satsPerEuro(eur) : null;
  const label = !eur ? tx(locale, ui.tickerUnavailable) : sats && count ? `1 € = ${Math.round(count).toLocaleString(locale)} sats` : `BTC €${Math.round(eur).toLocaleString(locale)}`;
  return (
    <Pressable onPress={() => setSats((v) => !v)} style={styles.ticker}>
      <Text style={styles.tickerText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, paddingBottom: 48, gap: 12 },
  title: { color: colors.ink, fontFamily: 'Oswald_600SemiBold', fontSize: 42, lineHeight: 44, textTransform: 'uppercase' },
  muted: { color: colors.muted, fontFamily: 'Manrope_400Regular', fontSize: 15, lineHeight: 22 },
  card: { backgroundColor: colors.panel, borderColor: colors.line, borderWidth: 1, borderRadius: 18, padding: 16, gap: 6 },
  disclaimer: { color: colors.muted, fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 18, marginTop: 8 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  pill: { borderColor: colors.line, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, minHeight: 40, justifyContent: 'center' },
  pillOn: { backgroundColor: colors.orange, borderColor: colors.orange },
  pillText: { color: colors.ink, fontFamily: 'Manrope_600SemiBold' },
  pillTextOn: { color: '#111' },
  lang: { color: colors.muted, fontFamily: 'Manrope_600SemiBold', padding: 6 },
  langOn: { color: colors.orange },
  ticker: { borderColor: colors.line, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, minHeight: 36, justifyContent: 'center' },
  tickerText: { color: colors.orange, fontFamily: 'Manrope_600SemiBold' },
});
