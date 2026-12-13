import { useAppState } from '@/components/state';
import { Card, Disclaimer, Muted, Screen, Title, colors } from '@/components/ui';
import { timeline, tx, ui } from '@cryptoclarity/content';
import { Text } from 'react-native';

export default function NewsScreen() {
  const { locale } = useAppState();
  const ordered = [...timeline].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <Screen>
      <Title>{tx(locale, ui.newsTitle)}</Title>
      {ordered.map((event) => (
        <Card key={event.id}>
          <Text style={{ color: colors.orange, fontFamily: 'Unbounded_700Bold', fontSize: 15 }}>{event.date}</Text>
          <Text style={{ color: colors.ink, fontFamily: 'SpaceGrotesk_600SemiBold', fontSize: 18 }}>{tx(locale, event.title)}</Text>
          <Muted>{tx(locale, event.means)}</Muted>
        </Card>
      ))}
      <Disclaimer />
    </Screen>
  );
}
