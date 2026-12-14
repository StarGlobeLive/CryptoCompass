import { countNew, loadChanges, markSeen, seenIds, type ChangesFeed } from '@/components/changes-data';
import { useAppState } from '@/components/state';
import { siteUrl } from '@/components/terms';
import { Card, Disclaimer, Muted, Screen, Title, colors, fonts } from '@/components/ui';
import { alertsCopy, changesCopy, extraNav, fill, kindCopy, tx } from '@cryptoclarity/content';
import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, Text, View } from 'react-native';

export default function ChangesScreen() {
  const { locale } = useAppState();
  const [data, setData] = useState<ChangesFeed | null | undefined>(undefined);
  const [seen, setSeen] = useState<Set<string> | null>(null);
  useEffect(() => {
    void (async () => {
      const [d, s] = await Promise.all([loadChanges(), seenIds()]);
      setSeen(s);
      setData(d);
      if (d) void markSeen(d.entries);
    })();
  }, []);
  const n = (v: number | undefined) => (v ?? 0).toLocaleString(locale);
  const fresh = data ? countNew(data.entries, seen) : 0;
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, extraNav.changes) }} />
      <Title>{tx(locale, changesCopy.title)}</Title>
      <Muted>{tx(locale, changesCopy.lede)}</Muted>
      {data === undefined ? <ActivityIndicator color={colors.orange} /> : null}
      {data === null ? <Muted>{tx(locale, alertsCopy.failed)}</Muted> : null}
      {data ? (
        <>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {[['CASPs', data.counts.casps], ['flagged', data.counts.nonCompliant], ['EMT/ART', data.counts.issuers], ['white papers', data.counts.whitePapers]].map(([k, v]) => (
              <View key={String(k)} style={{ backgroundColor: colors.panel, borderRadius: 14, padding: 12, minWidth: '47%', flexGrow: 1 }}>
                <Text style={{ color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1 }}>{String(k).toUpperCase()}</Text>
                <Text style={{ color: colors.ink, fontFamily: fonts.display, fontSize: 26, marginTop: 2 }}>{n(v as number)}</Text>
              </View>
            ))}
          </View>
          <Muted>{tx(locale, changesCopy.refreshed) + ' ' + data.checkedAt + (fresh ? ' · ' + fresh + ' new' : '')}</Muted>
          {data.entries.length === 0 ? <Card><Text style={{ color: colors.muted, fontFamily: fonts.body }}>{tx(locale, changesCopy.none)}</Text></Card> : null}
          {data.entries.slice(0, 150).map((e) => {
            const isNew = seen !== null && !seen.has(e.id);
            return (
              <View key={e.id} style={{ borderTopWidth: 0.5, borderTopColor: colors.line, paddingVertical: 10 }}>
                <Text style={{ color: colors.dim, fontFamily: fonts.body, fontSize: 12 }}>{e.date} · {tx(locale, kindCopy[e.kind])}{isNew ? '  ' : ''}{isNew ? <Text style={{ color: colors.orange, fontFamily: fonts.bodyBold }}>NEW</Text> : null}</Text>
                <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 16, marginTop: 2 }} onPress={e.url ? () => void Linking.openURL(e.url!) : undefined}>{e.name}{e.home ? ' · ' + e.home : ''}{e.detail ? ' · ' + e.detail : ''}</Text>
              </View>
            );
          })}
          <Text style={{ color: colors.muted, fontFamily: fonts.body }}>{fill(locale, changesCopy.baseline, { date: data.baseline.date, casps: n(data.baseline.counts.casps), ncasp: n(data.baseline.counts.nonCompliant), issuers: n(data.baseline.counts.issuers), wp: n(data.baseline.counts.whitePapers) })}</Text>
        </>
      ) : null}
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Pressable onPress={() => void Linking.openURL(siteUrl + '/feed.xml?lang=' + locale)} style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 }}>
          <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold }}>{tx(locale, alertsCopy.rss)}</Text>
        </Pressable>
        <Pressable onPress={() => void Linking.openURL(siteUrl + '/calendar.ics?lang=' + locale)} style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 }}>
          <Text style={{ color: colors.ink, fontFamily: fonts.bodyBold }}>{tx(locale, alertsCopy.calendar)}</Text>
        </Pressable>
      </View>
      <Muted>{tx(locale, changesCopy.note)}</Muted>
      <Disclaimer />
    </Screen>
  );
}
