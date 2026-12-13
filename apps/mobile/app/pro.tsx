import { useAppState } from '@/components/state';
import { Card, Muted, Screen, Title } from '@/components/ui';
import { guides, tx, ui } from '@cryptoclarity/content';
import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

export default function ProScreen() {
  const { locale } = useAppState();
  return (
    <Screen>
      <Title>{tx(locale, ui.proTitle)}</Title>
      <Muted>{tx(locale, ui.proHint)}</Muted>
      {guides.map((guide) => (
        <Pressable key={guide.slug} onPress={() => router.push(`/guide/${guide.slug}`)}>
          <Card><Text style={{ color: '#F6F1E8', fontFamily: 'Oswald_600SemiBold', fontSize: 26 }}>{tx(locale, guide.title)}</Text></Card>
        </Pressable>
      ))}
    </Screen>
  );
}
