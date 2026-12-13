import { tx, type Guide } from '@cryptoclarity/content';
import { Stack } from 'expo-router';
import { Linking, Pressable, Text } from 'react-native';
import { useAppState } from './state';
import { LinkedText, ShareX, useTermSheet } from './terms';
import { Card, Disclaimer, Screen, Title, colors } from './ui';

export function GuideScreen({ guide, path }: { guide: Guide; path: string }) {
  const { locale } = useAppState();
  const [sheet, openTerm] = useTermSheet();
  return (
    <Screen>
      <Stack.Screen options={{ title: tx(locale, guide.title) }} />
      <Title>{tx(locale, guide.title)}</Title>
      <LinkedText text={tx(locale, guide.lede)} onTerm={openTerm} style={{ color: colors.ink, fontSize: 18, lineHeight: 27 }} />
      {guide.sections.map((section) => (
        <Card key={section.heading.en}>
          <Text style={{ color: colors.orange, fontFamily: 'Oswald_600SemiBold', fontSize: 22, marginBottom: 6 }}>{tx(locale, section.heading)}</Text>
          <LinkedText text={tx(locale, section.body)} onTerm={openTerm} />
        </Card>
      ))}
      {guide.sources.map((s) => (
        <Pressable key={s.url} onPress={() => void Linking.openURL(s.url)}>
          <Text style={{ color: colors.muted, textDecorationLine: 'underline', marginTop: 6 }}>{s.label}</Text>
        </Pressable>
      ))}
      <ShareX text={tx(locale, guide.title)} path={`/${locale}${path}`} />
      <Disclaimer />
      {sheet}
    </Screen>
  );
}
