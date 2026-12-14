import { Globe } from '@/components/globe';
import { Segmented } from '@/components/segmented';
import { BottomSheet } from '@/components/sheet';
import { useAppState } from '@/components/state';
import { Card, ConfidenceBadge, DepthSwitch, Disclaimer, Gauge, Kicker, LanguageSwitch, Muted, ScorePill, Screen, SubBars, Ticker, Title, colors, fonts } from '@/components/ui';
import { countryByCode, daysUntil, deadlinesFor, fill, myCopy, countries, dictionary, europeRanking, nextKeyDate, regionScores, scoreByCode, scoreCopy, tx, ui, worldRanking, worldRegion } from '@cryptoclarity/content';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function HomeScreen() {
  const { locale, home } = useAppState();
  const { width } = useWindowDimensions();
  const [code, setCode] = useState('BE');
  const [sheet, setSheet] = useState(false);
  const [uncovered, setUncovered] = useState<string | null>(null);
  const [area, setArea] = useState<'europe' | 'world'>('europe');
  const country = countries.find((item) => item.code === code) ?? countries[0];
  const s = scoreByCode[country.code];
  const upcoming = nextKeyDate();
  const inner = Math.min(width, 720);
  const world = country.area === 'world';
  const onSelect = useCallback((id: string) => {
    setCode(id);
    setUncovered(null);
    setSheet(true);
  }, []);
  const onUncovered = useCallback((name: string) => {
    setUncovered(name);
    setSheet(true);
  }, []);
  const ranking = area === 'europe' ? europeRanking : worldRanking;

  return (
    <Screen safeTop>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontFamily: fonts.display, fontSize: 17, letterSpacing: -0.4, color: colors.ink }}>
          Crypto<Text style={{ color: colors.orange }}>Compass</Text>
        </Text>
        <LanguageSwitch />
      </View>
      <MyCard locale={locale} home={home} />
      <Animated.View entering={FadeInDown.duration(600)} style={{ marginTop: 8 }}>
        <Kicker>{tx(locale, ui.kickerHero)}</Kicker>
        <Text style={{ fontFamily: fonts.display, fontSize: 40, lineHeight: 42, letterSpacing: -1.8, marginTop: 14, color: colors.ink }}>
          {tx(locale, ui.hero1)}
          {'\n'}
          <Text style={{ color: '#A1A1AA' }}>{tx(locale, ui.hero2)}</Text>
          {'\n'}
          <Text style={{ color: colors.orange }}>{tx(locale, ui.hero3)}</Text>
        </Text>
        <View style={{ marginTop: 14 }}>
          <Muted>{tx(locale, ui.heroSub)}</Muted>
        </View>
      </Animated.View>
      <View style={{ marginHorizontal: -20, marginTop: 4 }}>
        <Globe width={inner} code={code} onSelect={onSelect} onUncovered={onUncovered} />
      </View>
      <Pressable onPress={() => setSheet(true)} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#1C1C1E', borderRadius: 22, paddingHorizontal: 14, paddingVertical: 12, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
        {uncovered ? null : <Gauge value={s.score} size={52} />}
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 17 }}>{uncovered ?? tx(locale, country.name)}</Text>
          <Text numberOfLines={1} style={{ color: '#8E8E93', fontFamily: fonts.body, fontSize: 13 }}>{uncovered ? tx(locale, ui.notCovered) : country.regulatorName}</Text>
        </View>
        <View style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 }}>
          <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 13 }}>{tx(locale, ui.keyFacts)}</Text>
        </View>
      </Pressable>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 2 }}>
        <DepthSwitch />
      </View>
      <Ticker />
      <View style={{ flexDirection: 'row', gap: 24, borderTopWidth: 0.5, borderTopColor: 'rgba(255,255,255,0.16)', paddingTop: 16 }}>
        {[
          [String(dictionary.length), ui.statTerms],
          [String(countries.length), ui.statJurisdictions],
        ].map(([v, label]) => (
          <View key={v as string} style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts.display, fontSize: 34, letterSpacing: -1.2, color: colors.ink }}>{v as string}</Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.muted }}>{tx(locale, label as typeof ui.statTerms)}</Text>
          </View>
        ))}
      </View>


      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 28 }}>
        <Title size={28}>{tx(locale, scoreCopy.ranking)}</Title>
        <Segmented small value={area} onChange={setArea} items={[{ value: 'europe', label: tx(locale, ui.tabEurope) }, { value: 'world', label: tx(locale, ui.tabWorld) }]} />
      </View>
      <Animated.View key={area} entering={FadeIn.duration(260)}>
        {ranking.map((r, i) => {
          const c = countries.find((x) => x.code === r.code)!;
          return (
            <Pressable key={r.code} onPress={() => onSelect(r.code)} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 0.5, borderTopColor: 'rgba(255,255,255,0.12)', paddingVertical: 12, opacity: pressed ? 0.6 : 1 })}>
              <Text style={{ fontFamily: fonts.body, color: colors.dim, width: 20, fontSize: 13, fontVariant: ['tabular-nums'] }}>{String(i + 1)}</Text>
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={{ color: r.code === code ? colors.orange : colors.ink, fontFamily: fonts.bodyBold, fontSize: 17, letterSpacing: -0.2 }}>{tx(locale, c.name)}</Text>
                <Text numberOfLines={1} style={{ color: '#8E8E93', fontFamily: fonts.body, fontSize: 13, marginTop: 1 }}>{c.regulatorName}</Text>
              </View>
              <ScorePill value={r.score} />
            </Pressable>
          );
        })}
      </Animated.View>
      <Pressable onPress={() => router.push('/scores')} style={{ paddingVertical: 6 }}>
        <Text style={{ color: colors.cyan, fontFamily: fonts.bodyBold, fontSize: 15 }}>{tx(locale, scoreCopy.method) + ' →'}</Text>
      </Pressable>

      {upcoming ? (
        <Card>
          <Kicker color={colors.amber}>{tx(locale, ui.countdownEyebrow)}</Kicker>
          <Text style={{ color: colors.ink, fontFamily: fonts.display, fontSize: 32, letterSpacing: -1 }}>{upcoming.date}</Text>
          <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 16 }}>{tx(locale, upcoming.title)}</Text>
          <Muted>{tx(locale, upcoming.means)}</Muted>
        </Card>
      ) : null}

      <Card>
        <Kicker color={colors.cyan}>{tx(locale, scoreCopy.regions)}</Kicker>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 14 }}>
          {[...regionScores, worldRegion].map((r) => (
            <View key={r.id} style={{ width: '48%', alignItems: 'center' }}>
              <Gauge value={r.score} size={88} />
              <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, textAlign: 'center' }}>{tx(locale, r.label)}</Text>
              <Text style={{ color: colors.dim, fontFamily: fonts.body, fontSize: 11 }}>{tx(locale, scoreCopy.confidence) + ' ' + tx(locale, scoreCopy.levels[r.level]).toLowerCase()}</Text>
            </View>
          ))}
        </View>
      </Card>

      <Disclaimer />

      <BottomSheet open={sheet} onClose={() => setSheet(false)}>
        {uncovered ? (
          <>
            <Kicker color={colors.amber}>{tx(locale, ui.notCovered)}</Kicker>
            <Title size={28}>{uncovered}</Title>
            <Muted>{tx(locale, ui.notCoveredHint)}</Muted>
          </>
        ) : (
          <>
            <Kicker color={colors.cyan}>{world ? tx(locale, ui.regionWorld) : country.region === 'eu' ? tx(locale, ui.regionEu) : country.region === 'eea' ? tx(locale, ui.regionEea) : tx(locale, ui.regionOther)}</Kicker>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Gauge value={s.score} size={92} />
              <View style={{ flex: 1, gap: 6 }}>
                <Title size={26}>{tx(locale, country.name)}</Title>
                <Text style={{ color: colors.muted, fontFamily: fonts.body, fontSize: 13 }}>{country.regulatorName}</Text>
                <ConfidenceBadge level={s.level} confidence={s.confidence} />
              </View>
            </View>
            <SubBars score={s} />
            <Text style={{ color: colors.cyan, fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 1.2, marginTop: 6 }}>{tx(locale, world ? ui.cardRegime : ui.cardMica).toUpperCase()}</Text>
            <Text numberOfLines={6} style={{ color: '#D1D1D6', fontFamily: fonts.body, fontSize: 15, lineHeight: 22 }}>{tx(locale, country.mica)}</Text>
            <Text style={{ color: colors.cyan, fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 1.2, marginTop: 6 }}>{tx(locale, ui.cardTax).toUpperCase()}</Text>
            <Text numberOfLines={6} style={{ color: '#D1D1D6', fontFamily: fonts.body, fontSize: 15, lineHeight: 22 }}>{tx(locale, country.taxSummary)}</Text>
            <Pressable onPress={() => { setSheet(false); router.push('/country/' + country.code); }} style={{ marginTop: 8, borderRadius: 999, backgroundColor: colors.orange, paddingVertical: 14, alignItems: 'center' }}>
              <Text style={{ color: '#0A0603', fontFamily: fonts.bodyBold, fontSize: 15 }}>{tx(locale, ui.openDetails) + ' →'}</Text>
            </Pressable>
            <Text style={{ color: colors.dim, fontFamily: fonts.body, fontSize: 12, lineHeight: 17 }}>{tx(locale, scoreCopy.note)}</Text>
          </>
        )}
      </BottomSheet>
    </Screen>
  );
}

function MyCard({ locale, home }: { locale: import('@cryptoclarity/content').Locale; home: string }) {
  const c = home ? countryByCode[home] : undefined;
  const s = c ? scoreByCode[c.code] : undefined;
  const next = c ? deadlinesFor(c)[0] : undefined;
  return (
    <Pressable onPress={() => router.push('/my')} style={({ pressed }) => ({ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.panel, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9, alignSelf: 'flex-start', opacity: pressed ? 0.6 : 1 })}>
      <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 14 }}>{c ? tx(locale, c.name) : '📍 ' + tx(locale, myCopy.pick)}</Text>
      {s ? <Text style={{ color: colors.muted, fontFamily: fonts.body, fontSize: 13 }}>{String(s.score)}</Text> : null}
      {next ? <Text style={{ color: colors.muted, fontFamily: fonts.body, fontSize: 13 }}>{tx(locale, myCopy.next) + ' ' + fill(locale, myCopy.inDays, { n: Math.max(0, daysUntil(next.date)) })}</Text> : null}
      <Text style={{ color: colors.orange }}>›</Text>
    </Pressable>
  );
}
