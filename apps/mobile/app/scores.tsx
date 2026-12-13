import { useAppState } from '@/components/state';
import { Card, ConfidenceBadge, Disclaimer, Gauge, Kicker, Muted, Screen, SubBars, Title, colors, fonts, heat } from '@/components/ui';
import { countries, regionScores, scoreCopy, scoreExplain, scoreKeys, scoreLabels, scoreRanking, scoreWeights, tx } from '@cryptoclarity/content';
import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function ScoresScreen() {
  const { locale } = useAppState();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, scoreCopy.title) }} />
      <Kicker>{`${tx(locale, scoreCopy.ranking)} · 32`}</Kicker>
      <Title size={32}>{tx(locale, scoreCopy.title)}</Title>
      <Muted>{tx(locale, scoreCopy.tagline)}</Muted>
      <View style={{ borderWidth: 1, borderColor: 'rgba(255,155,107,0.5)', borderRadius: 12, padding: 12, backgroundColor: 'rgba(255,155,107,0.08)' }}>
        <Text style={{ color: '#FFC7A8', fontFamily: fonts.mono, fontSize: 11.5, lineHeight: 17 }}>{`⚠ ${tx(locale, scoreCopy.note)}`}</Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
        {regionScores.map((r) => (
          <View key={r.id} style={{ width: '48%', alignItems: 'center', borderRadius: 18, borderWidth: 1, borderColor: colors.line, paddingVertical: 14, backgroundColor: 'rgba(13,11,9,0.8)', gap: 6 }}>
            <Gauge value={r.score} size={96} />
            <Text style={{ color: colors.ink, fontFamily: fonts.display, fontSize: 12, textTransform: 'uppercase', textAlign: 'center' }}>{tx(locale, r.label)}</Text>
            <ConfidenceBadge level={r.level} confidence={r.confidence} />
          </View>
        ))}
      </View>
      {scoreRanking.map((s, i) => {
        const c = countries.find((x) => x.code === s.code)!;
        const isOpen = open === s.code;
        return (
          <Pressable key={s.code} onPress={() => setOpen(isOpen ? null : s.code)} style={{ borderRadius: 16, borderWidth: 1, borderColor: isOpen ? colors.orange : 'rgba(247,147,26,0.16)', padding: 14, backgroundColor: 'rgba(13,11,9,0.75)', gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={{ fontFamily: fonts.mono, color: colors.cyan, width: 22 }}>{String(i + 1).padStart(2, '0')}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 16 }}>{tx(locale, c.name)}</Text>
                <Text style={{ color: colors.dim, fontFamily: fonts.mono, fontSize: 10 }}>{`${tx(locale, scoreCopy.confidence)} ${tx(locale, scoreCopy.levels[s.level])} · ${Math.round(s.confidence * 100)}%`.toUpperCase()}</Text>
              </View>
              <Text style={{ fontFamily: fonts.monoBold, color: heat(s.score), fontSize: 24 }}>{s.score}%</Text>
            </View>
            {isOpen ? (
              <>
                <SubBars score={s} detail />
                <Pressable onPress={() => router.push(`/country/${s.code}`)}>
                  <Text style={{ color: colors.orange, fontFamily: fonts.monoBold, fontSize: 12, letterSpacing: 1 }}>{`${tx(locale, c.name).toUpperCase()} →`}</Text>
                </Pressable>
              </>
            ) : null}
          </Pressable>
        );
      })}
      <Title size={24}>{tx(locale, scoreCopy.method)}</Title>
      <Muted>{tx(locale, scoreCopy.methodBody)}</Muted>
      {scoreKeys.map((key) => (
        <Card key={key}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Text style={{ color: colors.ink, fontFamily: fonts.display, fontSize: 14, textTransform: 'uppercase', flex: 1 }}>{tx(locale, scoreLabels[key])}</Text>
            <Text style={{ color: colors.orange, fontFamily: fonts.monoBold, fontSize: 20 }}>{Math.round(scoreWeights[key] * 100)}%</Text>
          </View>
          <Muted>{tx(locale, scoreExplain[key])}</Muted>
        </Card>
      ))}
      <Disclaimer />
    </Screen>
  );
}
