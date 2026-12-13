import { useAppState } from '@/components/state';
import { ShareX, LinkedText, useTermSheet } from '@/components/terms';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { dictCategories, termBySlug, tx, ui } from '@cryptoclarity/content';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, Text, View } from 'react-native';

export default function TermScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { locale, depth } = useAppState();
  const [sheet, openTerm] = useTermSheet();
  const entry = termBySlug(String(slug));
  if (!entry) return <Screen><Title>{tx(locale, ui.notFound)}</Title></Screen>;
  const used = new Set<string>();
  const order = depth === 'pro' ? (['pro', 'simple'] as const) : (['simple', 'pro'] as const);
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, ui.dictTitle) }} />
      <Text style={{ color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold' }}>{tx(locale, dictCategories.find((c) => c.id === entry.category)!.label)}</Text>
      <Title>{tx(locale, entry.term)}</Title>
      {order.map((layer) => (
        <Card key={layer}>
          <Text style={{ color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold', marginBottom: 4 }}>{tx(locale, layer === 'pro' ? ui.depthPro : ui.depthSimple)}</Text>
          <LinkedText text={tx(locale, entry[layer])} used={used} skip={entry.slug} onTerm={openTerm} />
        </Card>
      ))}
      {entry.related.length ? (
        <>
          <Text style={{ color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold', marginTop: 10 }}>{tx(locale, ui.dictRelated)}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {entry.related.map((r) => {
              const rel = termBySlug(r);
              return rel ? (
                <Pressable key={r} onPress={() => router.push({ pathname: '/term/[slug]', params: { slug: r } })} style={{ borderColor: colors.line, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
                  <Text style={{ color: colors.ink }}>{tx(locale, rel.term)}</Text>
                </Pressable>
              ) : null;
            })}
          </View>
        </>
      ) : null}
      <Text style={{ color: colors.orange, fontFamily: 'SpaceGrotesk_600SemiBold', marginTop: 16 }}>{tx(locale, ui.cardSources)}</Text>
      {entry.sources.length ? (
        entry.sources.map((s) => (
          <Pressable key={s.url} onPress={() => void Linking.openURL(s.url)}>
            <Text style={{ color: colors.ink, textDecorationLine: 'underline', marginTop: 6 }}>{s.label}</Text>
          </Pressable>
        ))
      ) : (
        <Muted>{tx(locale, ui.dictNoSource)}</Muted>
      )}
      <ShareX text={tx(locale, entry.term)} path={`/${locale}/dictionary/${entry.slug}`} />
      <Disclaimer />
      {sheet}
    </Screen>
  );
}
