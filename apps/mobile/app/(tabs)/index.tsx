import { EuropeMap } from '@/components/europe-map';
import { useAppState } from '@/components/state';
import { Card, ConfidenceBadge, DepthSwitch, Disclaimer, Gauge, Kicker, LanguageSwitch, Muted, ScoreCard, Screen, Ticker, Title, colors, fonts, heat } from '@/components/ui';
import { countries, dictionary, nextKeyDate, regionScores, scoreByCode, scoreCopy, scoreRanking, tx, ui } from '@cryptoclarity/content';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Circle, Line, Path } from 'react-native-svg';

function Sigil({ size }: { size: number }) {
  const ticks = Array.from({ length: 48 }, (_, i) => i);
  return (
    <Svg width={size} height={size} viewBox="0 0 400 400">
      <Circle cx={200} cy={200} r={182} fill="none" stroke={colors.orange} strokeOpacity={0.8} strokeWidth={1.5} />
      {ticks.map((i) => {
        const a = (i / 48) * Math.PI * 2;
        const major = i % 4 === 0;
        const r1 = major ? 160 : 170;
        return <Line key={i} x1={200 + Math.sin(a) * r1} y1={200 - Math.cos(a) * r1} x2={200 + Math.sin(a) * 180} y2={200 - Math.cos(a) * 180} stroke={major ? colors.orange : 'rgba(247,147,26,0.4)'} strokeWidth={major ? 2 : 1} />;
      })}
      <Circle cx={200} cy={200} r={146} fill="none" stroke={colors.cyan} strokeOpacity={0.5} strokeDasharray="2 10 30 10" />
      <Path d="M200 52 L222 200 L200 214 L178 200 Z" fill={colors.orange} />
      <Path d="M200 348 L222 200 L200 186 L178 200 Z" fill="#2a1a0c" stroke="rgba(94,242,230,0.55)" />
      <Circle cx={200} cy={200} r={13} fill="#040303" stroke={colors.orange} strokeWidth={2.5} />
    </Svg>
  );
}

export default function HomeScreen() {
  const { locale } = useAppState();
  const { width } = useWindowDimensions();
  const [code, setCode] = useState('BE');
  const country = countries.find((item) => item.code === code) ?? countries[0];
  const upcoming = nextKeyDate();
  const inner = Math.min(width, 720) - 36;
  return (
    <Screen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <DepthSwitch />
        <LanguageSwitch />
      </View>
      <View>
        <View pointerEvents="none" style={{ position: 'absolute', right: -60, top: -10, opacity: 0.35 }}>
          <Sigil size={260} />
        </View>
        <Animated.View entering={FadeInDown.duration(600)}>
          <Kicker>{tx(locale, ui.kickerHero)}</Kicker>
          <Text style={{ fontFamily: fonts.displayHeavy, fontSize: 38, lineHeight: 40, letterSpacing: -1.5, marginTop: 10, textTransform: 'uppercase', color: colors.ink }}>
            {tx(locale, ui.hero1)}
            {'\n'}
            <Text style={{ color: colors.cyan }}>{tx(locale, ui.hero2)}</Text>
            {'\n'}
            <Text style={{ color: colors.orange, textShadowColor: 'rgba(247,147,26,0.7)', textShadowRadius: 16 }}>{tx(locale, ui.hero3)}</Text>
          </Text>
        </Animated.View>
        <View style={{ marginTop: 12 }}>
          <Muted>{tx(locale, ui.heroSub)}</Muted>
        </View>
      </View>
      <Ticker />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {[
          [String(dictionary.length), ui.statTerms],
          [String(countries.length), ui.statJurisdictions],
        ].map(([v, label]) => (
          <View key={v as string} style={{ flexGrow: 1, flexBasis: '45%', borderRadius: 16, borderWidth: 1, borderColor: colors.line, padding: 14, backgroundColor: 'rgba(13,11,9,0.8)' }}>
            <Text style={{ fontFamily: fonts.monoBold, fontSize: 30, color: '#FFF4E4' }}>{v as string}</Text>
            <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.muted, letterSpacing: 1.5 }}>{tx(locale, label as typeof ui.statTerms).toUpperCase()}</Text>
          </View>
        ))}
      </View>
      {upcoming ? (
        <Card glow>
          <Kicker>{tx(locale, ui.countdownEyebrow)}</Kicker>
          <Text style={{ color: colors.orange, fontFamily: fonts.monoBold, fontSize: 30 }}>{upcoming.date}</Text>
          <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 16 }}>{tx(locale, upcoming.title)}</Text>
          <Muted>{tx(locale, upcoming.means)}</Muted>
        </Card>
      ) : null}
      <View style={{ marginTop: 8 }}>
        <Kicker>{`${tx(locale, scoreCopy.title)} · 0–100%`}</Kicker>
        <View style={{ marginTop: 6 }}>
          <Title size={28}>{tx(locale, ui.mapTitle)}</Title>
        </View>
        <View style={{ marginTop: 6 }}>
          <Muted>{tx(locale, ui.mapHint)}</Muted>
        </View>
      </View>
      <EuropeMap width={inner} code={code} onSelect={setCode} />
      <ScoreCard score={scoreByCode[country.code]} title={tx(locale, country.name)} />
      <Pressable onPress={() => router.push(`/country/${country.code}`)} style={{ borderRadius: 999, borderWidth: 1, borderColor: 'rgba(94,242,230,0.5)', paddingVertical: 14, alignItems: 'center' }}>
        <Text style={{ color: colors.ink, fontFamily: fonts.monoBold, letterSpacing: 1.5, fontSize: 12 }}>{tx(locale, ui.openCountry).toUpperCase()}</Text>
      </Pressable>
      <Card>
        <Kicker>{tx(locale, scoreCopy.regions)}</Kicker>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
          {regionScores.map((r) => (
            <View key={r.id} style={{ width: '48%', alignItems: 'center' }}>
              <Gauge value={r.score} size={92} />
              <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, textAlign: 'center' }}>{tx(locale, r.label)}</Text>
              <Text style={{ color: colors.dim, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1 }}>{`${tx(locale, scoreCopy.confidence)} ${tx(locale, scoreCopy.levels[r.level])}`.toUpperCase()}</Text>
            </View>
          ))}
        </View>
      </Card>
      <Kicker>{tx(locale, ui.mapList)}</Kicker>
      {scoreRanking.map((s, i) => {
        const c = countries.find((x) => x.code === s.code)!;
        return (
          <Pressable key={s.code} onPress={() => setCode(s.code)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, borderWidth: 1, borderColor: s.code === code ? colors.orange : 'rgba(247,147,26,0.16)', paddingHorizontal: 14, paddingVertical: 10, backgroundColor: 'rgba(13,11,9,0.7)' }}>
            <Text style={{ fontFamily: fonts.mono, color: colors.cyan, width: 22, fontSize: 12 }}>{String(i + 1).padStart(2, '0')}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold }}>{tx(locale, c.name)}</Text>
              <View style={{ height: 4, borderRadius: 2, backgroundColor: 'rgba(247,147,26,0.1)', marginTop: 6 }}>
                <LinearGradient colors={['#5a2a06', heat(s.score)]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: `${s.score}%`, height: 4, borderRadius: 2 }} />
              </View>
            </View>
            <Text style={{ fontFamily: fonts.monoBold, color: heat(s.score), fontSize: 18 }}>{s.score}%</Text>
          </Pressable>
        );
      })}
      <Pressable onPress={() => router.push('/scores')}>
        <Text style={{ color: colors.orange, fontFamily: fonts.monoBold, letterSpacing: 1.5, fontSize: 12 }}>{`${tx(locale, scoreCopy.method).toUpperCase()} →`}</Text>
      </Pressable>
      <Disclaimer />
    </Screen>
  );
}
