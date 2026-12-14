import { useAppState } from '@/components/state';
import { Card, ConfidenceBadge, Disclaimer, Gauge, Kicker, Muted, Screen, SubBars, Title, colors, fonts, heat } from '@/components/ui';
import { countries, europeRanking, regionScores, scoreCopy, scoreExplain, scoreKeys, scoreLabels, scoreRanking, scoreWeights, tx, ui, worldRanking, worldRegion } from '@cryptoclarity/content';
import { Segmented } from '@/components/segmented';
import Animated, { FadeIn } from 'react-native-reanimated';
import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function ScoresScreen() {
  const { locale } = useAppState();
  const [open, setOpen] = useState<string | null>(null);
  const [tab, setTab] = useState<'europe' | 'world' | 'all'>('europe');
  const list = tab === 'europe' ? europeRanking : tab === 'world' ? worldRanking : scoreRanking;
  const regions = tab === 'europe' ? regionScores : tab === 'world' ? [worldRegion] : [...regionScores, worldRegion];
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, scoreCopy.title) }} />
      <Kicker>{`${tx(locale, scoreCopy.ranking)} · ${countries.length}`}</Kicker>
      <Title size={32}>{tx(locale, scoreCopy.title)}</Title>
      <Muted>{tx(locale, scoreCopy.tagline)}</Muted>
      <View style={{ borderLeftWidth: 2, borderLeftColor: colors.amber, paddingLeft: 12 }}>
        <Text style={{ color: '#FFD38A', fontFamily: fonts.body, fontSize: 13.5, lineHeight: 20 }}>{tx(locale, scoreCopy.note)}</Text>
      </View>
      <Segmented value={tab} onChange={setTab} items={[{ value: 'europe', label: tx(locale, ui.tabEurope) }, { value: 'world', label: tx(locale, ui.tabWorld) }, { value: 'all', label: tx(locale, ui.tabAll) }]} />
      {tab === 'world' ? <Muted>{tx(locale, ui.worldNote)}</Muted> : null}
      <Animated.View key={tab} entering={FadeIn.duration(260)} style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
        {regions.map((r) => (
          <View key={r.id} style={{ width: '48%', alignItems: 'center', paddingVertical: 8, gap: 6 }}>
            <Gauge value={r.score} size={96} />
            <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' }}>{tx(locale, r.label)}</Text>
            <ConfidenceBadge level={r.level} confidence={r.confidence} />
          </View>
        ))}
      </View>
      {list.map((s, i) => {
        const c = countries.find((x) => x.code === s.code)!;
        const isOpen = open === s.code;
        return (
          <Pressable key={s.code} onPress={() => setOpen(isOpen ? null : s.code)} style={{ borderTopWidth: 0.5, borderTopColor: 'rgba(255,255,255,0.14)', paddingVertical: 12, gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={{ fontFamily: fonts.body, color: colors.dim, width: 22 }}>{String(i + 1)}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 16 }}>{tx(locale, c.name)}</Text>
                <Text style={{ color: colors.dim, fontFamily: fonts.body, fontSize: 12 }}>{`${tx(locale, scoreCopy.confidence)} ${tx(locale, scoreCopy.levels[s.level]).toLowerCase()} · ${Math.round(s.confidence * 100)}%`}</Text>
              </View>
              <Text style={{ fontFamily: fonts.display, color: heat(s.score), fontSize: 26, letterSpacing: -1 }}>{s.score}%</Text>
            </View>
            {isOpen ? (
              <>
                <SubBars score={s} detail />
                <Pressable onPress={() => router.push(`/country/${s.code}`)}>
                  <Text style={{ color: colors.cyan, fontFamily: fonts.bodyBold, fontSize: 14 }}>{`${tx(locale, ui.openDetails)} →`}</Text>
                </Pressable>
              </>
            ) : null}
          </Pressable>
        );
      })}
      </Animated.View>
      <Title size={24}>{tx(locale, scoreCopy.method)}</Title>
      <Muted>{tx(locale, scoreCopy.methodBody)}</Muted>
      {scoreKeys.map((key) => (
        <Card key={key}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Text style={{ color: colors.ink, fontFamily: fonts.title, fontSize: 17, flex: 1 }}>{tx(locale, scoreLabels[key])}</Text>
            <Text style={{ color: colors.cyan, fontFamily: fonts.display, fontSize: 20 }}>{Math.round(scoreWeights[key] * 100)}%</Text>
          </View>
          <Muted>{tx(locale, scoreExplain[key])}</Muted>
        </Card>
      ))}
      <Disclaimer />
    </Screen>
  );
}
